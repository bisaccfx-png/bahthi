SET LOCAL lock_timeout = '3s';

-- Keep aliases and new codes consistent with concurrent signups and order submissions.
LOCK TABLE auth.users, public.research_orders, public.profiles IN SHARE ROW EXCLUSIVE MODE;

CREATE SEQUENCE private.referral_number_seq AS bigint;
REVOKE ALL ON SEQUENCE private.referral_number_seq FROM PUBLIC, anon, authenticated;

CREATE TABLE private.referral_code_aliases (
  code text PRIMARY KEY,
  profile_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE
);
CREATE INDEX referral_code_aliases_profile_idx ON private.referral_code_aliases (profile_id);
REVOKE ALL ON TABLE private.referral_code_aliases FROM PUBLIC, anon, authenticated;

CREATE FUNCTION private.format_referral_code(digits text)
RETURNS text
LANGUAGE sql
IMMUTABLE
STRICT
SET search_path = ''
AS $$
  SELECT 'B-' || lpad(digits, greatest(3, length(digits)), '0');
$$;
REVOKE EXECUTE ON FUNCTION private.format_referral_code(text) FROM PUBLIC, anon, authenticated;

CREATE FUNCTION private.resolve_referral_code(input_code text)
RETURNS TABLE (referrer_id uuid, canonical_code text)
LANGUAGE sql
STABLE
STRICT
SET search_path = ''
AS $$
  WITH normalized AS (
    SELECT upper(btrim(translate(input_code, '٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹', '01234567890123456789'))) AS code
  ), parsed AS (
    SELECT code,
      CASE WHEN code ~ '^(B[ -]?)?[0-9]{1,19}$'
        THEN private.format_referral_code(ltrim(regexp_replace(code, '^B[ -]?', ''), '0'))
      END AS canonical
    FROM normalized
    WHERE code <> ''
  )
  SELECT p.id, p.referral_code
  FROM parsed
  JOIN public.profiles p ON p.referral_code = parsed.canonical
  UNION ALL
  SELECT p.id, p.referral_code
  FROM parsed
  JOIN private.referral_code_aliases a ON a.code = parsed.code
  JOIN public.profiles p ON p.id = a.profile_id
  WHERE parsed.canonical IS NULL;
$$;
REVOKE EXECUTE ON FUNCTION private.resolve_referral_code(text) FROM PUBLIC, anon, authenticated;

CREATE FUNCTION private.prevent_referral_code_changes()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  RAISE EXCEPTION 'Referral codes are assigned by the platform' USING ERRCODE = 'check_violation';
END;
$$;
REVOKE EXECUTE ON FUNCTION private.prevent_referral_code_changes() FROM PUBLIC, anon, authenticated;

INSERT INTO private.referral_code_aliases (code, profile_id)
SELECT upper(btrim(referral_code)), id
FROM public.profiles;

WITH numbered AS (
  SELECT id, row_number() OVER (ORDER BY created_at, id) AS invite_number
  FROM public.profiles
)
UPDATE public.profiles p
SET referral_code = private.format_referral_code(numbered.invite_number::text)
FROM numbered
WHERE p.id = numbered.id;

SELECT setval('private.referral_number_seq', greatest(count(*), 1), count(*) > 0)
FROM public.profiles;

ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_referral_code_format CHECK (referral_code ~ '^B-[0-9]{3,19}$');

CREATE TRIGGER trg_profiles_keep_referral_code
BEFORE UPDATE OF referral_code ON public.profiles
FOR EACH ROW WHEN (OLD.referral_code IS DISTINCT FROM NEW.referral_code)
EXECUTE FUNCTION private.prevent_referral_code_changes();

CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_code TEXT;
  v_ref_code TEXT;
  v_ref_user UUID;
  v_name TEXT;
BEGIN
  v_code := private.format_referral_code(nextval('private.referral_number_seq')::text);

  SELECT referrer_id, canonical_code INTO v_ref_user, v_ref_code
  FROM private.resolve_referral_code(NEW.raw_user_meta_data->>'referred_by_code');

  IF v_ref_user = NEW.id THEN
    v_ref_user := NULL;
  END IF;

  v_name := COALESCE(NULLIF(trim(NEW.raw_user_meta_data->>'full_name'), ''), split_part(COALESCE(NEW.email, 'طالب'), '@', 1));

  INSERT INTO public.profiles (
    id, full_name, email, phone, university, role,
    referral_code, referred_by_code, referred_by_user_id
  ) VALUES (
    NEW.id,
    v_name,
    COALESCE(NEW.email, ''),
    NULLIF(trim(COALESCE(NEW.raw_user_meta_data->>'phone', '')), ''),
    NULLIF(trim(COALESCE(NEW.raw_user_meta_data->>'university', '')), ''),
    'student',
    v_code,
    CASE WHEN v_ref_user IS NOT NULL THEN v_ref_code ELSE NULL END,
    v_ref_user
  )
  ON CONFLICT (id) DO NOTHING;

  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.on_order_before_insert()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_pkg_price INT;
  v_ref_id UUID;
  v_code TEXT;
BEGIN
  SELECT price_iqd INTO v_pkg_price
  FROM public.pricing_packages
  WHERE pages = NEW.pages_count
  LIMIT 1;

  IF v_pkg_price IS NOT NULL THEN
    NEW.price_iqd := v_pkg_price;
  ELSIF NEW.price_iqd IS NULL OR NEW.price_iqd < 20000 THEN
    NEW.price_iqd := 55000;
  END IF;

  SELECT referrer_id, canonical_code INTO v_ref_id, v_code
  FROM private.resolve_referral_code(NEW.referral_code_used);

  IF v_ref_id IS NULL THEN
    SELECT referrer.id, referrer.referral_code INTO v_ref_id, v_code
    FROM public.profiles student
    JOIN public.profiles referrer ON referrer.id = student.referred_by_user_id
    WHERE student.id = NEW.student_id;
  END IF;

  IF v_ref_id IS NOT NULL AND v_ref_id <> NEW.student_id THEN
    NEW.referrer_id := v_ref_id;
    NEW.referral_code_used := v_code;
  ELSE
    NEW.referrer_id := NULL;
    NEW.referral_code_used := NULL;
  END IF;

  RETURN NEW;
END;
$function$;
