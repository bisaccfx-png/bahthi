-- Sync service_offerings starting price and remove practical/theoretical wording;
-- standardize pricing_packages labels, page counts, and distinct descriptions.

UPDATE public.pricing_packages
SET
  pages = 20,
  price_iqd = 40000,
  label_ar = '20 صفحة',
  subtitle_ar = 'بحث مختصر · 4 مباحث ومصادر موثّقة',
  is_popular = true
WHERE id = 'pkg_20';

UPDATE public.pricing_packages
SET
  pages = 30,
  price_iqd = 50000,
  label_ar = '30 صفحة',
  subtitle_ar = 'بحث متكامل · الأنسب لأغلب الكليات',
  is_popular = false
WHERE id = 'pkg_30';

UPDATE public.pricing_packages
SET
  pages = 35,
  price_iqd = 55000,
  label_ar = '35 صفحة',
  subtitle_ar = 'بحث موسّع · تفصيل ومصادر أكثر',
  is_popular = false
WHERE id = 'pkg_35';

UPDATE public.service_offerings
SET
  price_label_ar = 'تبدي من 40,000 د.ع',
  highlights = '["معاينة كاملة لبحثك قبل دفع أي دينار", "بحث أكاديمي متكامل بمباحث مرتّبة ومصادر موثّقة", "تسليم Word قابل للتعديل + PDF جاهز للطباعة", "تعديلات مجانية مستمرة لحد موافقة المشرف"]'::jsonb,
  updated_at = now()
WHERE id = 'full_research';
