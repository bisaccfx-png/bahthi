SET LOCAL lock_timeout = '3s';

-- ============================================================================
-- 1. Register Report Studio service in public.service_offerings
-- ============================================================================
INSERT INTO public.service_offerings (
  id, title_ar, subtitle_ar, badge_ar, cta_label_ar, price_label_ar, highlights, target_screen, is_featured, is_active, sort_order
) VALUES (
  'report_studio',
  'سوّي تقريرك بغلاف جامعي جاهز',
  'الصق التقرير اللي جبته من Gemini أو ChatGPT، اكتب اسمك وجامعتك والمشرف، ونزّله مرتّب وجاهز للطباعة بصيغة PDF أو Word.',
  'غلاف وترتيب فوري · مجاناً',
  'يلا سوّي تقريرك',
  '0 د.ع',
  '["غلاف جامعي رسمي باللون الأسود الصافي", "شعار الجامعة بألوانه الأصلية مع خيار التبديل", "ربط مباشر مع تقارير Gemini وChatGPT", "تصدير فوري PDF قابل للتعديل وWord (.docx)"]'::jsonb,
  'report-studio',
  false,
  true,
  3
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

-- ============================================================================
-- 2. Report Studio global settings (managed exclusively by researchers/staff)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.report_studio_settings (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  is_enabled boolean NOT NULL DEFAULT true,
  default_ministry text NOT NULL DEFAULT 'وزارة التعليم العالي والبحث العلمي',
  default_university_college text NOT NULL DEFAULT 'جامعة تكريت كلية ادارة واقتصاد',
  default_department text NOT NULL DEFAULT 'قسم ادارة اعمال',
  fixed_academic_year text NOT NULL DEFAULT '2026-2027',
  default_logo_url text NOT NULL DEFAULT './assets/tikrit-logo.webp',
  university_presets jsonb NOT NULL DEFAULT '[
    {"label":"تكريت","uniCol":"جامعة تكريت كلية ادارة واقتصاد","dept":"قسم ادارة اعمال"},
    {"label":"بغداد","uniCol":"جامعة بغداد — كلية الإدارة والاقتصاد","dept":"قسم إدارة الأعمال"},
    {"label":"الموصل","uniCol":"جامعة الموصل — كلية الإدارة والاقتصاد","dept":"قسم إدارة الأعمال"},
    {"label":"البصرة","uniCol":"جامعة البصرة — كلية الإدارة والاقتصاد","dept":"قسم إدارة الأعمال"},
    {"label":"المستنصرية","uniCol":"الجامعة المستنصرية — كلية الإدارة والاقتصاد","dept":"قسم إدارة الأعمال"},
    {"label":"الكوفة","uniCol":"جامعة الكوفة — كلية الإدارة والاقتصاد","dept":"قسم إدارة الأعمال"}
  ]'::jsonb,
  prompt_template text NOT NULL DEFAULT E'اكتب لي تقريراً جامعياً منظماً باللغة العربية الفصحى{department} حول:\n«{topic}»\n\nشروط التنسيق:\n1. ابدأ مباشرة بعنوان التقرير بصيغة (# العنوان) بدون أي مقدمات ترحيبية أو خاتمة محادثة.\n2. قسّم التقرير إلى: المقدمة، المحاور الأساسية، الخاتمة، والمصادر.\n3. استخدم فقرات واضحة ونقاطاً منظمة بدون رموز تعبيرية.\n4. أضف 3 إلى 5 مصادر علمية في النهاية.',
  updated_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO public.report_studio_settings (id)
VALUES (1)
ON CONFLICT (id) DO NOTHING;

ALTER TABLE public.report_studio_settings ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.report_studio_settings TO anon, authenticated;
GRANT INSERT, UPDATE ON public.report_studio_settings TO authenticated;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'report_studio_settings' AND policyname = 'report_studio_settings_public_read'
  ) THEN
    CREATE POLICY report_studio_settings_public_read
      ON public.report_studio_settings
      FOR SELECT
      TO anon, authenticated
      USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'report_studio_settings' AND policyname = 'report_studio_settings_staff_insert'
  ) THEN
    CREATE POLICY report_studio_settings_staff_insert
      ON public.report_studio_settings
      FOR INSERT
      TO authenticated
      WITH CHECK ((SELECT private.is_staff()));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'report_studio_settings' AND policyname = 'report_studio_settings_staff_update'
  ) THEN
    CREATE POLICY report_studio_settings_staff_update
      ON public.report_studio_settings
      FOR UPDATE
      TO authenticated
      USING ((SELECT private.is_staff()))
      WITH CHECK ((SELECT private.is_staff()));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger
    WHERE tgname = 'trg_report_studio_settings_updated_at'
      AND tgrelid = 'public.report_studio_settings'::regclass
  ) THEN
    CREATE TRIGGER trg_report_studio_settings_updated_at
      BEFORE UPDATE ON public.report_studio_settings
      FOR EACH ROW
      EXECUTE FUNCTION public.set_updated_at();
  END IF;
END $$;

-- ============================================================================
-- 3. Student Reports table (stores generated/exported reports for researcher review)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.student_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  report_code text NOT NULL UNIQUE DEFAULT ('RPT-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  student_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  ministry text NOT NULL DEFAULT 'وزارة التعليم العالي والبحث العلمي',
  university_college text NOT NULL DEFAULT '',
  department text NOT NULL DEFAULT '',
  title_ar text NOT NULL,
  title_en text NOT NULL DEFAULT '',
  student_name text NOT NULL DEFAULT '',
  supervisor_name text NOT NULL DEFAULT '',
  academic_year text NOT NULL DEFAULT '2026-2027',
  report_markdown text NOT NULL DEFAULT '',
  word_count integer NOT NULL DEFAULT 0 CHECK (word_count >= 0),
  pages_count integer NOT NULL DEFAULT 1 CHECK (pages_count >= 1),
  export_format text NOT NULL DEFAULT 'pdf' CHECK (export_format IN ('draft', 'pdf', 'docx')),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'reviewed', 'archived')),
  researcher_notes text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_student_reports_created_at
  ON public.student_reports (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_student_reports_status_created_at
  ON public.student_reports (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_student_reports_student_id
  ON public.student_reports (student_id)
  WHERE student_id IS NOT NULL;

ALTER TABLE public.student_reports ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON public.student_reports TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.student_reports TO authenticated;

DO $$
BEGIN
  -- Staff or report owner can read
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'student_reports' AND policyname = 'student_reports_read_own_or_staff'
  ) THEN
    CREATE POLICY student_reports_read_own_or_staff
      ON public.student_reports
      FOR SELECT
      TO authenticated
      USING ((SELECT auth.uid()) = student_id OR (SELECT private.is_staff()));
  END IF;

  -- Guest student can submit a generated report (student_id must be NULL, status must be 'new', notes empty)
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'student_reports' AND policyname = 'student_reports_anon_insert'
  ) THEN
    CREATE POLICY student_reports_anon_insert
      ON public.student_reports
      FOR INSERT
      TO anon
      WITH CHECK (
        student_id IS NULL
        AND status = 'new'
        AND researcher_notes = ''
        AND length(trim(title_ar)) > 0
      );
  END IF;

  -- Authenticated student can insert own report, staff can insert any
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'student_reports' AND policyname = 'student_reports_auth_insert'
  ) THEN
    CREATE POLICY student_reports_auth_insert
      ON public.student_reports
      FOR INSERT
      TO authenticated
      WITH CHECK (
        (SELECT private.is_staff())
        OR (
          student_id = (SELECT auth.uid())
          AND status = 'new'
          AND researcher_notes = ''
          AND length(trim(title_ar)) > 0
        )
      );
  END IF;

  -- Staff can update any report (status, notes, etc.)
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'student_reports' AND policyname = 'student_reports_staff_update'
  ) THEN
    CREATE POLICY student_reports_staff_update
      ON public.student_reports
      FOR UPDATE
      TO authenticated
      USING ((SELECT private.is_staff()))
      WITH CHECK ((SELECT private.is_staff()));
  END IF;

  -- Staff can delete any report
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'student_reports' AND policyname = 'student_reports_staff_delete'
  ) THEN
    CREATE POLICY student_reports_staff_delete
      ON public.student_reports
      FOR DELETE
      TO authenticated
      USING ((SELECT private.is_staff()));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger
    WHERE tgname = 'trg_student_reports_updated_at'
      AND tgrelid = 'public.student_reports'::regclass
  ) THEN
    CREATE TRIGGER trg_student_reports_updated_at
      BEFORE UPDATE ON public.student_reports
      FOR EACH ROW
      EXECUTE FUNCTION public.set_updated_at();
  END IF;
END $$;

-- ============================================================================
-- 4. Enable Realtime on new tables
-- ============================================================================
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_publication WHERE pubname = 'supabase_realtime') THEN
    IF NOT EXISTS (
      SELECT 1 FROM pg_publication_tables
      WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'report_studio_settings'
    ) THEN
      ALTER PUBLICATION supabase_realtime ADD TABLE public.report_studio_settings;
    END IF;
    IF NOT EXISTS (
      SELECT 1 FROM pg_publication_tables
      WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'student_reports'
    ) THEN
      ALTER PUBLICATION supabase_realtime ADD TABLE public.student_reports;
    END IF;
  END IF;
END $$;
