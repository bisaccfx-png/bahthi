SET LOCAL lock_timeout = '5s';

-- Keep earned and paid-out referral credits after their order is removed.
ALTER TABLE public.referral_commissions
  ALTER COLUMN order_id DROP NOT NULL,
  DROP CONSTRAINT referral_commissions_order_id_fkey,
  ADD CONSTRAINT referral_commissions_order_id_fkey
    FOREIGN KEY (order_id) REFERENCES public.research_orders(id) ON DELETE SET NULL;

-- Queue file removal in the same transaction as deleting its database record.
-- The researcher workspace drains this queue using the Storage API.
CREATE TABLE public.researcher_file_deletions (
  bucket_id text NOT NULL CHECK (bucket_id IN ('payment-receipts', 'student-attachments', 'deliverables', 'previews')),
  object_path text NOT NULL CHECK (object_path <> ''),
  PRIMARY KEY (bucket_id, object_path)
);

ALTER TABLE public.researcher_file_deletions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.researcher_file_deletions FROM PUBLIC, anon, authenticated;
GRANT SELECT, DELETE ON public.researcher_file_deletions TO authenticated;

CREATE POLICY researcher_file_deletions_staff_read ON public.researcher_file_deletions
  FOR SELECT TO authenticated USING ((SELECT private.is_staff()));
CREATE POLICY researcher_file_deletions_staff_delete ON public.researcher_file_deletions
  FOR DELETE TO authenticated USING ((SELECT private.is_staff()));

CREATE POLICY researcher_delete_queued_student_files ON storage.objects
  FOR DELETE TO authenticated USING (
    bucket_id IN ('payment-receipts', 'student-attachments')
    AND (SELECT private.is_staff())
    AND EXISTS (
      SELECT 1 FROM public.researcher_file_deletions q
      WHERE q.bucket_id = objects.bucket_id AND q.object_path = objects.name
    )
  );

CREATE FUNCTION private.delete_researcher_receipt(p_receipt_id uuid)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_receipt public.payment_receipts%ROWTYPE;
  v_order public.research_orders%ROWTYPE;
BEGIN
  IF NOT private.is_staff() THEN
    RAISE EXCEPTION 'غير مصرح' USING ERRCODE = '42501';
  END IF;

  SELECT o.* INTO v_order
  FROM public.research_orders o
  JOIN public.payment_receipts r ON r.order_id = o.id
  WHERE r.id = p_receipt_id
  FOR UPDATE OF o;
  IF NOT FOUND THEN RETURN false; END IF;

  DELETE FROM public.payment_receipts WHERE id = p_receipt_id RETURNING * INTO v_receipt;
  IF NOT FOUND THEN RETURN false; END IF;

  INSERT INTO public.researcher_file_deletions (bucket_id, object_path)
  SELECT 'payment-receipts', v_receipt.receipt_path
  WHERE split_part(v_receipt.receipt_path, '/', 1) = v_receipt.student_id::text
    AND NOT EXISTS (SELECT 1 FROM public.payment_receipts WHERE receipt_path = v_receipt.receipt_path)
  ON CONFLICT DO NOTHING;

  -- Removing the last pending receipt lets the student upload another.
  IF v_receipt.status = 'pending' AND v_order.payment_status = 'receipt_uploaded'
     AND NOT EXISTS (
       SELECT 1 FROM public.payment_receipts WHERE order_id = v_order.id AND status = 'pending'
     ) THEN
    UPDATE public.research_orders
    SET payment_status = CASE WHEN download_unlocked THEN 'confirmed' ELSE 'unpaid' END,
        status = CASE
          WHEN status <> 'awaiting_payment' THEN status
          WHEN download_unlocked THEN 'paid_unlocked'
          WHEN student_notified_at IS NOT NULL OR (word_file_path IS NOT NULL AND pdf_file_path IS NOT NULL) THEN 'ready_preview'
          WHEN word_file_path IS NOT NULL OR pdf_file_path IS NOT NULL THEN 'in_progress'
          ELSE 'new'
        END
    WHERE id = v_order.id;
  END IF;

  RETURN true;
END;
$$;

CREATE FUNCTION private.purge_researcher_order(p_order_id uuid)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_order public.research_orders%ROWTYPE;
BEGIN
  IF NOT private.is_staff() THEN
    RAISE EXCEPTION 'غير مصرح' USING ERRCODE = '42501';
  END IF;

  SELECT * INTO v_order FROM public.research_orders WHERE id = p_order_id FOR UPDATE;
  IF NOT FOUND THEN RETURN false; END IF;
  PERFORM 1 FROM public.researcher_order_trash
    WHERE order_id = p_order_id AND in_trash FOR UPDATE;
  IF NOT FOUND THEN RETURN false; END IF;

  INSERT INTO public.researcher_file_deletions (bucket_id, object_path)
  SELECT files.bucket_id, files.object_path
  FROM (VALUES
    ('student-attachments', v_order.attachment_path, v_order.student_id::text),
    ('deliverables', v_order.word_file_path, p_order_id::text),
    ('deliverables', v_order.pdf_file_path, p_order_id::text),
    ('previews', v_order.preview_pdf_path, p_order_id::text),
    ('previews', v_order.word_preview_pdf_path, p_order_id::text)
  ) AS files(bucket_id, object_path, owner_folder)
  WHERE split_part(files.object_path, '/', 1) = files.owner_folder
    AND (files.bucket_id <> 'student-attachments' OR NOT EXISTS (
      SELECT 1 FROM public.research_orders o WHERE o.id <> p_order_id AND o.attachment_path = files.object_path
    ))
  UNION ALL
  SELECT 'payment-receipts', r.receipt_path
  FROM public.payment_receipts r
  WHERE r.order_id = p_order_id
    AND split_part(r.receipt_path, '/', 1) = r.student_id::text
    AND NOT EXISTS (
      SELECT 1 FROM public.payment_receipts other
      WHERE other.order_id <> p_order_id AND other.receipt_path = r.receipt_path
    )
  ON CONFLICT DO NOTHING;

  DELETE FROM public.referral_commissions WHERE order_id = p_order_id AND status = 'pending';
  DELETE FROM public.research_orders WHERE id = p_order_id;
  RETURN true;
END;
$$;

CREATE FUNCTION public.delete_researcher_receipt(p_receipt_id uuid)
RETURNS boolean LANGUAGE sql SECURITY INVOKER SET search_path = '' AS $$
  SELECT private.delete_researcher_receipt(p_receipt_id);
$$;
CREATE FUNCTION public.purge_researcher_order(p_order_id uuid)
RETURNS boolean LANGUAGE sql SECURITY INVOKER SET search_path = '' AS $$
  SELECT private.purge_researcher_order(p_order_id);
$$;

REVOKE ALL ON FUNCTION private.delete_researcher_receipt(uuid), private.purge_researcher_order(uuid),
  public.delete_researcher_receipt(uuid), public.purge_researcher_order(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION private.delete_researcher_receipt(uuid), private.purge_researcher_order(uuid),
  public.delete_researcher_receipt(uuid), public.purge_researcher_order(uuid) TO authenticated;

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

  -- Serialize receipt review with receipt and order deletion.
  SELECT * INTO v_order FROM public.research_orders WHERE id = v_receipt.order_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'الطلب غير موجود';
  END IF;

  SELECT * INTO v_receipt FROM public.payment_receipts WHERE id = p_receipt_id FOR UPDATE;
  IF NOT FOUND OR v_receipt.status <> 'pending' THEN
    RAISE EXCEPTION 'الوصل غير موجود أو تمت مراجعته';
  END IF;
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
