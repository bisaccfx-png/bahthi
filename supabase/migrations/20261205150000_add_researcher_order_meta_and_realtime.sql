SET LOCAL lock_timeout = '5s';

CREATE TABLE IF NOT EXISTS public.researcher_order_meta (
  order_id uuid PRIMARY KEY REFERENCES public.research_orders(id) ON DELETE CASCADE,
  priority text NOT NULL DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
  internal_notes text NOT NULL DEFAULT '',
  qa_checklist jsonb NOT NULL DEFAULT '{"cover":false,"methodology":false,"sources":false,"formatting":false,"plagiarism_free":false}'::jsonb,
  updated_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.researcher_order_meta IS
  'Private researcher-only workspace metadata per order (priority, QA checklist, internal notes). Strictly inaccessible to students.';

ALTER TABLE public.researcher_order_meta ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS idx_researcher_order_meta_high_priority
  ON public.researcher_order_meta (priority)
  WHERE priority IN ('high', 'urgent');

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'researcher_order_meta' AND policyname = 'researcher_order_meta_staff_select'
  ) THEN
    CREATE POLICY researcher_order_meta_staff_select
      ON public.researcher_order_meta
      FOR SELECT
      TO authenticated
      USING ((SELECT private.is_staff()));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'researcher_order_meta' AND policyname = 'researcher_order_meta_staff_insert'
  ) THEN
    CREATE POLICY researcher_order_meta_staff_insert
      ON public.researcher_order_meta
      FOR INSERT
      TO authenticated
      WITH CHECK ((SELECT private.is_staff()));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'researcher_order_meta' AND policyname = 'researcher_order_meta_staff_update'
  ) THEN
    CREATE POLICY researcher_order_meta_staff_update
      ON public.researcher_order_meta
      FOR UPDATE
      TO authenticated
      USING ((SELECT private.is_staff()))
      WITH CHECK ((SELECT private.is_staff()));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'researcher_order_meta' AND policyname = 'researcher_order_meta_staff_delete'
  ) THEN
    CREATE POLICY researcher_order_meta_staff_delete
      ON public.researcher_order_meta
      FOR DELETE
      TO authenticated
      USING ((SELECT private.is_staff()));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger
    WHERE tgname = 'trg_researcher_order_meta_updated_at'
      AND tgrelid = 'public.researcher_order_meta'::regclass
  ) THEN
    CREATE TRIGGER trg_researcher_order_meta_updated_at
      BEFORE UPDATE ON public.researcher_order_meta
      FOR EACH ROW
      EXECUTE FUNCTION public.set_updated_at();
  END IF;
END $$;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_publication WHERE pubname = 'supabase_realtime') THEN
    IF NOT EXISTS (
      SELECT 1 FROM pg_publication_tables
      WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'researcher_order_meta'
    ) THEN
      ALTER PUBLICATION supabase_realtime ADD TABLE public.researcher_order_meta;
    END IF;

    IF NOT EXISTS (
      SELECT 1 FROM pg_publication_tables
      WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'pricing_packages'
    ) THEN
      ALTER PUBLICATION supabase_realtime ADD TABLE public.pricing_packages;
    END IF;
  END IF;
END $$;
