SET LOCAL lock_timeout = '3s';

ALTER TABLE public.research_orders
  DROP CONSTRAINT IF EXISTS research_orders_submission_mode_check,
  ADD CONSTRAINT research_orders_submission_mode_check CHECK (submission_mode IN ('full', 'quick', 'free_6pages')),
  ADD COLUMN IF NOT EXISTS quran_verse text,
  ADD COLUMN IF NOT EXISTS dedication_text text,
  ADD COLUMN IF NOT EXISTS acknowledgement_text text,
  ADD CONSTRAINT research_orders_free_six_page_rules CHECK (
    submission_mode <> 'free_6pages' OR (
      pages_count = 6 AND price_iqd = 0 AND payment_status = 'unpaid'
      AND status NOT IN ('paid_unlocked', 'awaiting_payment')
      AND referrer_id IS NULL AND referral_code_used IS NULL
      AND length(btrim(title)) > 0
      AND length(btrim(coalesce(whatsapp_phone, ''))) > 0
    )
  );

CREATE UNIQUE INDEX research_orders_one_free_per_student
  ON public.research_orders (student_id)
  WHERE submission_mode = 'free_6pages';

CREATE FUNCTION private.keep_free_order_identity()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  RAISE EXCEPTION 'نوع الطلب المجاني وحسابه ما يتغيّران بعد الإرسال' USING ERRCODE = 'check_violation';
END;
$$;

REVOKE EXECUTE ON FUNCTION private.keep_free_order_identity() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER trg_keep_free_order_identity
BEFORE UPDATE OF submission_mode, student_id ON public.research_orders
FOR EACH ROW WHEN (
  (OLD.submission_mode = 'free_6pages' OR NEW.submission_mode = 'free_6pages')
  AND (OLD.submission_mode IS DISTINCT FROM NEW.submission_mode OR OLD.student_id IS DISTINCT FROM NEW.student_id)
)
EXECUTE FUNCTION private.keep_free_order_identity();

ALTER POLICY orders_student_update_attachment ON public.research_orders
  USING (
    student_id = (SELECT auth.uid()) AND submission_mode <> 'free_6pages'
    AND status IN ('new', 'in_progress')
  )
  WITH CHECK (
    student_id = (SELECT auth.uid()) AND submission_mode <> 'free_6pages'
    AND NOT download_unlocked AND payment_status = 'unpaid'
  );

ALTER POLICY receipts_insert_own ON public.payment_receipts
  WITH CHECK (
    student_id = (SELECT auth.uid()) AND status = 'pending'
    AND EXISTS (
      SELECT 1 FROM public.research_orders o
      WHERE o.id = payment_receipts.order_id AND o.student_id = (SELECT auth.uid())
        AND o.submission_mode <> 'free_6pages'
    )
  );

ALTER POLICY deliv_read_staff_or_unlocked_student ON storage.objects
  USING (
    bucket_id = 'deliverables' AND (
      (SELECT private.is_staff()) OR EXISTS (
        SELECT 1 FROM public.research_orders o
        WHERE o.id::text = (storage.foldername(objects.name))[1]
          AND o.student_id = (SELECT auth.uid()) AND o.download_unlocked
          AND (
            (o.submission_mode <> 'free_6pages' AND o.payment_status = 'confirmed')
            OR (o.submission_mode = 'free_6pages' AND objects.name IN (o.word_file_path, o.pdf_file_path))
          )
      )
    )
  );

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
    NEW.referrer_id := v_ref_id;
    NEW.referral_code_used := v_code;
  ELSE
    NEW.referrer_id := NULL;
    NEW.referral_code_used := NULL;
  END IF;

  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.on_order_after_insert()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_rate NUMERIC(4,2);
  v_comm INT;
  v_staff RECORD;
BEGIN
  SELECT COALESCE(commission_rate, 0.20) INTO v_rate FROM public.payment_settings WHERE id = 1;
  v_comm := round(NEW.price_iqd * v_rate)::INT;

  IF NEW.referrer_id IS NOT NULL AND NEW.price_iqd > 0 THEN
    INSERT INTO public.referral_commissions (
      referrer_id, referred_student_id, order_id, order_amount_iqd, commission_rate, commission_iqd, status
    ) VALUES (
      NEW.referrer_id, NEW.student_id, NEW.id, NEW.price_iqd, v_rate, v_comm, 'pending'
    )
    ON CONFLICT (order_id) DO NOTHING;
  END IF;

  IF NEW.submission_mode = 'quick' THEN
    INSERT INTO public.followups_and_revisions (
      order_id, student_id, category, title, details, status
    ) VALUES (
      NEW.id,
      NEW.student_id,
      'quick_titles',
      'طلب تقديم سريع (بدون عنوان) — بانتظار اقتراح 3 عناوين',
      COALESCE(NEW.title, 'اقترحوا لي كل شيء') || ' • واتساب: ' || COALESCE(NEW.whatsapp_phone, 'غير محدد'),
      'open'
    );
  END IF;

  FOR v_staff IN SELECT id FROM public.profiles WHERE role IN ('researcher', 'admin') LOOP
    INSERT INTO public.notifications (user_id, order_id, kind, title, body)
    VALUES (
      v_staff.id,
      NEW.id,
      'new_order',
      (CASE WHEN NEW.submission_mode = 'free_6pages' THEN 'طلب 6 صفحات مجانية: ' ELSE 'طلب بحث جديد: ' END) || NEW.order_code,
      NEW.student_names || ' (' || NEW.university || ') — ' || NEW.title
    );
  END LOOP;

  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.notify_order_ready(p_order_id uuid, p_preview_summary jsonb DEFAULT NULL::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_order public.research_orders%ROWTYPE;
  v_next_status TEXT;
  v_free BOOLEAN;
BEGIN
  IF NOT private.is_staff() THEN
    RAISE EXCEPTION 'غير مصرح — خاص بفريق الباحثين';
  END IF;

  SELECT * INTO v_order FROM public.research_orders WHERE id = p_order_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'الطلب غير موجود';
  END IF;

  IF v_order.word_file_path IS NULL OR v_order.pdf_file_path IS NULL THEN
    RAISE EXCEPTION 'يرجى رفع صيغتي Word (.docx) و PDF (.pdf) قبل إعلام الزبون';
  END IF;

  v_free := v_order.submission_mode = 'free_6pages';
  v_next_status := CASE
    WHEN v_free THEN 'completed'
    WHEN v_order.download_unlocked THEN 'paid_unlocked'
    ELSE 'ready_preview'
  END;

  UPDATE public.research_orders
  SET status = v_next_status,
      download_unlocked = v_free OR download_unlocked,
      student_notified_at = now(),
      preview_summary = COALESCE(p_preview_summary, preview_summary),
      updated_at = now()
  WHERE id = p_order_id;

  UPDATE public.followups_and_revisions
  SET status = 'resolved', resolved_at = now()
  WHERE order_id = p_order_id AND category IN ('free_revision', 'quick_titles') AND status <> 'resolved';

  INSERT INTO public.notifications (user_id, order_id, kind, title, body)
  VALUES (
    v_order.student_id,
    v_order.id,
    'order_ready',
    CASE WHEN v_free THEN 'صفحات بحثك المجانية جاهزة للتنزيل — ' || v_order.order_code
      ELSE 'اكتمل بحثك ' || v_order.order_code || ' — جاهز للمعاينة!' END,
    CASE
      WHEN v_free THEN 'الباحث سلّم طلبك. نزّل الصفحات الست بصيغتي Word وPDF من «بحوثي» مجاناً.'
      WHEN v_order.download_unlocked THEN 'تم تحديث صيغتي Word و PDF بعد التعديل المجاني ويمكنك تحميلهما الآن.'
      ELSE 'يمكنك الآن معاينة كامل بحثك داخل «بحوثي» ثم الدفع بالباركود لفتح تنزيل Word و PDF.'
    END
  );

  RETURN jsonb_build_object('ok', true, 'status', v_next_status, 'order_code', v_order.order_code);
END;
$function$;

CREATE OR REPLACE FUNCTION public.review_payment_receipt(p_receipt_id uuid, p_decision text, p_reason text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_receipt public.payment_receipts%ROWTYPE;
  v_order public.research_orders%ROWTYPE;
  v_rate NUMERIC(4,2);
  v_comm INT := 0;
BEGIN
  IF NOT private.is_staff() THEN
    RAISE EXCEPTION 'غير مصرح — خاص بفريق الباحثين';
  END IF;

  IF p_decision NOT IN ('confirmed', 'rejected') THEN
    RAISE EXCEPTION 'قرار غير صالح';
  END IF;

  SELECT * INTO v_receipt FROM public.payment_receipts WHERE id = p_receipt_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'الوصل غير موجود';
  END IF;

  SELECT * INTO v_order FROM public.research_orders WHERE id = v_receipt.order_id;
  IF v_order.submission_mode = 'free_6pages' THEN
    RAISE EXCEPTION 'هذا الطلب مجاني وما يحتاج وصل دفع' USING ERRCODE = 'check_violation';
  END IF;

  UPDATE public.payment_receipts
  SET status = p_decision,
      rejection_reason = CASE WHEN p_decision = 'rejected' THEN COALESCE(NULLIF(trim(p_reason), ''), 'صورة وصل الدفع غير واضحة — يرجى إعادة الرفع') ELSE NULL END,
      reviewed_by = (SELECT auth.uid()),
      reviewed_at = now()
  WHERE id = p_receipt_id;

  IF p_decision = 'confirmed' THEN
    UPDATE public.research_orders
    SET payment_status = 'confirmed',
        download_unlocked = true,
        status = 'paid_unlocked',
        updated_at = now()
    WHERE id = v_order.id;

    IF v_order.referrer_id IS NOT NULL AND v_order.price_iqd > 0 THEN
      SELECT COALESCE(commission_rate, 0.20) INTO v_rate FROM public.payment_settings WHERE id = 1;
      v_comm := round(v_order.price_iqd * v_rate)::INT;

      INSERT INTO public.referral_commissions (
        referrer_id, referred_student_id, order_id, order_amount_iqd, commission_rate, commission_iqd, status, earned_at
      ) VALUES (
        v_order.referrer_id, v_order.student_id, v_order.id, v_order.price_iqd, v_rate, v_comm, 'earned', now()
      )
      ON CONFLICT (order_id) DO UPDATE
      SET status = CASE WHEN public.referral_commissions.status = 'paid_out' THEN 'paid_out' ELSE 'earned' END,
          commission_iqd = EXCLUDED.commission_iqd,
          earned_at = COALESCE(public.referral_commissions.earned_at, now());

      INSERT INTO public.notifications (user_id, order_id, kind, title, body)
      VALUES (
        v_order.referrer_id,
        v_order.id,
        'commission_earned',
        'عمولة جديدة +' || v_comm::text || ' د.ع!',
        'تم تأكيد دفع طلب ' || v_order.order_code || ' المسجّل عبر كودك، وأُضيفت عمولة 20% إلى رصيدك المتاح للسحب.'
      );
    END IF;

    INSERT INTO public.notifications (user_id, order_id, kind, title, body)
    VALUES (
      v_order.student_id,
      v_order.id,
      'payment_confirmed',
      'تم تأكيد الدفع وفتح تنزيل بحثك!',
      'يمكنك الآن تحميل ملفي Word (.docx) و PDF (.pdf) لطلبك ' || v_order.order_code || ' مع التعديل المجاني المستمر.'
    );
  ELSE
    UPDATE public.research_orders
    SET payment_status = 'rejected',
        status = 'ready_preview',
        updated_at = now()
    WHERE id = v_order.id;

    INSERT INTO public.followups_and_revisions (
      order_id, student_id, category, title, details, status
    ) VALUES (
      v_order.id,
      v_order.student_id,
      'receipt_reupload',
      'صورة وصل الدفع غير واضحة',
      COALESCE(NULLIF(trim(p_reason), ''), 'المبلغ أو رقم العملية غير واضح — تم إشعار الزبون بإعادة رفع الوصل.'),
      'open'
    );

    INSERT INTO public.notifications (user_id, order_id, kind, title, body)
    VALUES (
      v_order.student_id,
      v_order.id,
      'receipt_rejected',
      'يرجى إعادة رفع وصل الدفع (' || v_order.order_code || ')',
      COALESCE(NULLIF(trim(p_reason), ''), 'صورة الوصل غير واضحة. يرجى رفع صورة واضحة توضح المبلغ ورقم العملية.')
    );
  END IF;

  RETURN jsonb_build_object('ok', true, 'decision', p_decision, 'commission_iqd', v_comm);
END;
$function$;
