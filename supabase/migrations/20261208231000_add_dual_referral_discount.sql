-- Dual-sided referral reward: friend gets instant IQD discount + inviter earns 20% commission.

ALTER TABLE public.payment_settings
  ADD COLUMN IF NOT EXISTS referral_discount_iqd INT NOT NULL DEFAULT 5000
  CHECK (referral_discount_iqd >= 0 AND referral_discount_iqd <= 25000);

ALTER TABLE public.research_orders
  ADD COLUMN IF NOT EXISTS referral_discount_iqd INT NOT NULL DEFAULT 0
  CHECK (referral_discount_iqd >= 0);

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
  v_discount_setting INT := 0;
  v_discount INT := 0;
BEGIN
  IF NEW.submission_mode = 'free_6pages' THEN
    IF NEW.student_id = (SELECT auth.uid()) AND EXISTS (
      SELECT 1 FROM public.research_orders
      WHERE student_id = NEW.student_id AND submission_mode = 'free_6pages'
    ) THEN
      RAISE EXCEPTION 'عندك طلب مجاني مسبقاً. تكدر تتابعه من بحوثي.'
        USING ERRCODE = 'unique_violation',
          CONSTRAINT = 'research_orders_one_free_per_student',
          DETAIL = 'research_orders_one_free_per_student';
    END IF;

    NEW.pages_count := 6;
    NEW.price_iqd := 0;
    NEW.referral_discount_iqd := 0;
    NEW.referrer_id := NULL;
    NEW.referral_code_used := NULL;
    NEW.word_file_path := NULL;
    NEW.word_file_name := NULL;
    NEW.word_file_size := NULL;
    NEW.pdf_file_path := NULL;
    NEW.pdf_file_name := NULL;
    NEW.pdf_file_size := NULL;
    NEW.preview_pdf_path := NULL;
    NEW.word_preview_pdf_path := NULL;
    NEW.student_notified_at := NULL;
    RETURN NEW;
  END IF;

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
    SELECT COALESCE(referral_discount_iqd, 5000) INTO v_discount_setting
    FROM public.payment_settings
    WHERE id = 1;

    v_discount := LEAST(GREATEST(COALESCE(v_discount_setting, 0), 0), GREATEST(NEW.price_iqd - 15000, 0));
    NEW.referrer_id := v_ref_id;
    NEW.referral_code_used := v_code;
    NEW.referral_discount_iqd := v_discount;
    NEW.price_iqd := NEW.price_iqd - v_discount;
  ELSE
    NEW.referrer_id := NULL;
    NEW.referral_code_used := NULL;
    NEW.referral_discount_iqd := 0;
  END IF;

  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.validate_referral_code(p_code text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_uid UUID := (SELECT auth.uid());
  v_ref_id UUID;
  v_code TEXT;
  v_discount INT := 5000;
BEGIN
  IF v_uid IS NULL THEN
    RETURN jsonb_build_object('valid', false, 'reason', 'auth_required');
  END IF;

  IF p_code IS NULL OR btrim(p_code) = '' THEN
    RETURN jsonb_build_object('valid', false, 'reason', 'empty');
  END IF;

  SELECT referrer_id, canonical_code INTO v_ref_id, v_code
  FROM private.resolve_referral_code(p_code);

  IF v_ref_id IS NULL THEN
    RETURN jsonb_build_object('valid', false, 'reason', 'not_found');
  END IF;

  IF v_ref_id = v_uid THEN
    RETURN jsonb_build_object('valid', false, 'reason', 'self');
  END IF;

  SELECT COALESCE(referral_discount_iqd, 5000) INTO v_discount
  FROM public.payment_settings
  WHERE id = 1;

  RETURN jsonb_build_object(
    'valid', true,
    'canonical_code', v_code,
    'discount_iqd', GREATEST(COALESCE(v_discount, 0), 0)
  );
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.validate_referral_code(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.validate_referral_code(text) TO authenticated;
