SET LOCAL lock_timeout = '5s';

DELETE FROM public.pricing_packages
WHERE id = 'pkg_45' OR pages = 45;

ALTER TABLE public.pricing_packages
  ADD CONSTRAINT pricing_packages_no_45_pages CHECK (pages <> 45);

UPDATE public.service_offerings
SET subtitle_ar = replace(subtitle_ar, '20 إلى 45 صفحة', '20 إلى 35 صفحة')
WHERE id = 'full_research';

-- Block new orders from stale clients without changing historical orders.
CREATE FUNCTION private.reject_new_45_page_order()
RETURNS trigger LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN
  RAISE EXCEPTION 'باقة 45 صفحة لم تعد متاحة. اختار 20 أو 30 أو 35 صفحة.'
    USING ERRCODE = 'check_violation', CONSTRAINT = 'research_orders_no_new_45_pages';
END;
$$;

REVOKE ALL ON FUNCTION private.reject_new_45_page_order() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER trg_reject_new_45_page_order
BEFORE INSERT ON public.research_orders
FOR EACH ROW WHEN (NEW.pages_count = 45)
EXECUTE FUNCTION private.reject_new_45_page_order();
