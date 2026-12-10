SET LOCAL lock_timeout = '5s';

UPDATE public.pricing_packages
SET price_iqd = 60000, label_ar = 'بحث كامل', is_popular = true
WHERE id = 'pkg_20';

UPDATE public.pricing_packages
SET price_iqd = 70000, label_ar = 'بحث كامل', is_popular = false
WHERE id = 'pkg_30';

DELETE FROM public.pricing_packages
WHERE id = 'pkg_35' OR pages = 35;

ALTER TABLE public.pricing_packages
  ADD CONSTRAINT pricing_packages_no_35_page_package CHECK (id <> 'pkg_35' AND pages <> 35);

UPDATE public.service_offerings
SET subtitle_ar = 'فريق أكاديمي مختص يجهّز بحث تخرّجك من الصفر بمصادر علمية موثّقة. تشوفه كلّه قبل لا تدفع.',
    price_label_ar = 'تبدي من 60,000 د.ع',
    updated_at = now()
WHERE id = 'full_research';

-- Reject retired packages from older clients while retaining existing orders.
CREATE FUNCTION private.reject_retired_research_package()
RETURNS trigger LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN
  RAISE EXCEPTION 'هذا الخيار لم يعد متاحاً. حدّث الصفحة واختار من الأسعار الحالية.'
    USING ERRCODE = 'check_violation', CONSTRAINT = 'research_orders_no_retired_package';
END;
$$;

REVOKE ALL ON FUNCTION private.reject_retired_research_package() FROM PUBLIC, anon, authenticated;

DROP TRIGGER trg_reject_new_45_page_order ON public.research_orders;
CREATE TRIGGER trg_reject_retired_research_package
BEFORE INSERT ON public.research_orders
FOR EACH ROW WHEN (NEW.pages_count IN (35, 45))
EXECUTE FUNCTION private.reject_retired_research_package();

DROP FUNCTION private.reject_new_45_page_order();
