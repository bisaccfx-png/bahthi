SET LOCAL lock_timeout = '3s';

CREATE TABLE IF NOT EXISTS public.service_offerings (
  id text PRIMARY KEY,
  title_ar text NOT NULL,
  subtitle_ar text NOT NULL,
  badge_ar text NOT NULL DEFAULT '',
  cta_label_ar text NOT NULL,
  price_label_ar text NOT NULL DEFAULT '',
  highlights jsonb NOT NULL DEFAULT '[]'::jsonb,
  target_screen text NOT NULL,
  is_featured boolean NOT NULL DEFAULT true,
  is_active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.service_offerings ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'service_offerings' AND policyname = 'service_offerings_read_active'
  ) THEN
    CREATE POLICY service_offerings_read_active
      ON public.service_offerings
      FOR SELECT
      TO anon, authenticated
      USING (is_active = true OR (SELECT private.is_staff()));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'service_offerings' AND policyname = 'service_offerings_staff_insert'
  ) THEN
    CREATE POLICY service_offerings_staff_insert
      ON public.service_offerings
      FOR INSERT
      TO authenticated
      WITH CHECK ((SELECT private.is_staff()));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'service_offerings' AND policyname = 'service_offerings_staff_update'
  ) THEN
    CREATE POLICY service_offerings_staff_update
      ON public.service_offerings
      FOR UPDATE
      TO authenticated
      USING ((SELECT private.is_staff()))
      WITH CHECK ((SELECT private.is_staff()));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'service_offerings' AND policyname = 'service_offerings_staff_delete'
  ) THEN
    CREATE POLICY service_offerings_staff_delete
      ON public.service_offerings
      FOR DELETE
      TO authenticated
      USING ((SELECT private.is_staff()));
  END IF;
END $$;

INSERT INTO public.service_offerings (
  id, title_ar, subtitle_ar, badge_ar, cta_label_ar, price_label_ar, highlights, target_screen, is_featured, is_active, sort_order
) VALUES
(
  'free_6pages',
  'سوي 6 صفحات من بحثك مجاناً',
  'جرّب شغلنا قبل لا تدفع. الباحث يجهّز لك الغلاف الجامعي، الآية القرآنية، الإهداء، الشكر والعرفان، المقدمة حسب عنوانك وفهرس مقترح.',
  'مجاناً · مرة واحدة لكل حساب',
  'سوي 6 صفحات مجاناً',
  '0 د.ع',
  '["الغلاف الجامعي المنسّق حسب قسمك", "الآية القرآنية والإهداء والشكر والعرفان", "مقدمة أكاديمية وفهرس مقترح لعنوانك", "تسليم مباشر بصيغتي Word وPDF مجاناً"]'::jsonb,
  'free-6pages',
  true,
  true,
  1
),
(
  'full_research',
  'إعداد بحث كامل',
  'فريق أكاديمي مختص يجهّز بحث تخرّجك من الصفر (20 إلى 45 صفحة) بمصادر علمية موثّقة. تشوفه كلّه قبل لا تدفع.',
  'الدفع بعد المعاينة · تعديل مجاني',
  'اطلب إعداد بحث كامل',
  'تبدي من 35,000 د.ع',
  '["معاينة كاملة لبحثك قبل دفع أي دينار", "بحث عملي أو نظري بـ 4 مباحث ومصادر موثّقة", "تسليم Word قابل للتعديل + PDF جاهز للطباعة", "تعديلات مجانية مستمرة لحد موافقة المشرف"]'::jsonb,
  'wizard-1',
  true,
  true,
  2
)
ON CONFLICT (id) DO UPDATE SET
  title_ar = EXCLUDED.title_ar,
  subtitle_ar = EXCLUDED.subtitle_ar,
  badge_ar = EXCLUDED.badge_ar,
  cta_label_ar = EXCLUDED.cta_label_ar,
  price_label_ar = EXCLUDED.price_label_ar,
  highlights = EXCLUDED.highlights,
  target_screen = EXCLUDED.target_screen,
  is_featured = EXCLUDED.is_featured,
  is_active = EXCLUDED.is_active,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger
    WHERE tgname = 'trg_service_offerings_updated_at'
      AND tgrelid = 'public.service_offerings'::regclass
  ) THEN
    CREATE TRIGGER trg_service_offerings_updated_at
      BEFORE UPDATE ON public.service_offerings
      FOR EACH ROW
      EXECUTE FUNCTION public.set_updated_at();
  END IF;
END $$;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_publication WHERE pubname = 'supabase_realtime')
     AND NOT EXISTS (
       SELECT 1 FROM pg_publication_tables
       WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'service_offerings'
     ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.service_offerings;
  END IF;
END $$;
