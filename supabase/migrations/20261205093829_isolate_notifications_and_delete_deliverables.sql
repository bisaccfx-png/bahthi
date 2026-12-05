SET LOCAL lock_timeout = '3s';

CREATE FUNCTION private.can_access_notification(recipient uuid, related_order uuid, notification_kind text)
RETURNS boolean
LANGUAGE sql
STABLE
SET search_path = ''
AS $$
  SELECT recipient = (SELECT auth.uid()) AND CASE
    WHEN notification_kind IN ('new_order', 'receipt_uploaded', 'free_revision', 'payout_requested')
      THEN (SELECT private.is_staff())
    WHEN notification_kind IN ('order_ready', 'payment_confirmed', 'receipt_rejected')
      THEN EXISTS (
        SELECT 1 FROM public.research_orders
        WHERE id = related_order AND student_id = recipient
      )
    WHEN notification_kind = 'commission_earned'
      THEN EXISTS (
        SELECT 1 FROM public.referral_commissions
        WHERE order_id = related_order AND referrer_id = recipient
      )
    WHEN notification_kind = 'payout_paid' THEN related_order IS NULL
    ELSE false
  END;
$$;
REVOKE EXECUTE ON FUNCTION private.can_access_notification(uuid, uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION private.can_access_notification(uuid, uuid, text) TO authenticated;

ALTER POLICY notifications_select_own ON public.notifications TO authenticated
  USING (private.can_access_notification(user_id, order_id, kind));

ALTER POLICY notifications_update_own ON public.notifications TO authenticated
  USING (private.can_access_notification(user_id, order_id, kind))
  WITH CHECK (private.can_access_notification(user_id, order_id, kind));

CREATE POLICY prev_staff_delete ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'previews' AND (SELECT private.is_staff()));

CREATE FUNCTION public.unlink_order_deliverable(
  p_order_id uuid,
  p_format text,
  p_file_path text,
  p_preview_path text
)
RETURNS jsonb
LANGUAGE plpgsql
SET search_path = ''
AS $$
DECLARE
  updated_order public.research_orders%ROWTYPE;
BEGIN
  IF NOT private.is_staff() THEN
    RAISE EXCEPTION 'Only researchers can remove deliverables' USING ERRCODE = 'insufficient_privilege';
  END IF;
  IF p_format IS NULL OR p_format NOT IN ('pdf', 'word') OR p_file_path IS NULL THEN
    RAISE EXCEPTION 'A valid format and file are required' USING ERRCODE = 'invalid_parameter_value';
  END IF;

  -- Compare both paths so a simultaneous replacement survives.
  UPDATE public.research_orders
  SET word_file_path = CASE WHEN p_format = 'word' THEN NULL ELSE word_file_path END,
      word_file_name = CASE WHEN p_format = 'word' THEN NULL ELSE word_file_name END,
      word_file_size = CASE WHEN p_format = 'word' THEN NULL ELSE word_file_size END,
      word_preview_pdf_path = CASE WHEN p_format = 'word' THEN NULL ELSE word_preview_pdf_path END,
      pdf_file_path = CASE WHEN p_format = 'pdf' THEN NULL ELSE pdf_file_path END,
      pdf_file_name = CASE WHEN p_format = 'pdf' THEN NULL ELSE pdf_file_name END,
      pdf_file_size = CASE WHEN p_format = 'pdf' THEN NULL ELSE pdf_file_size END,
      preview_pdf_path = CASE WHEN p_format = 'pdf' THEN NULL ELSE preview_pdf_path END,
      status = CASE WHEN status = 'ready_preview' AND NOT download_unlocked AND payment_status <> 'confirmed'
        THEN 'in_progress' ELSE status END
  WHERE id = p_order_id
    AND (CASE WHEN p_format = 'pdf' THEN pdf_file_path ELSE word_file_path END) = p_file_path
    AND (CASE WHEN p_format = 'pdf' THEN preview_pdf_path ELSE word_preview_pdf_path END) IS NOT DISTINCT FROM p_preview_path
  RETURNING * INTO updated_order;

  IF NOT FOUND THEN
    RETURN NULL;
  END IF;
  RETURN to_jsonb(updated_order);
END;
$$;
REVOKE EXECUTE ON FUNCTION public.unlink_order_deliverable(uuid, text, text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.unlink_order_deliverable(uuid, text, text, text) TO authenticated;
