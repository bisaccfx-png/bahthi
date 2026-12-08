SET LOCAL lock_timeout = '3s';

-- Require authenticated student login to submit/save student reports
REVOKE INSERT ON public.student_reports FROM anon;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'student_reports' AND policyname = 'student_reports_anon_insert'
  ) THEN
    ALTER POLICY student_reports_anon_insert
      ON public.student_reports
      WITH CHECK (false);
  END IF;
END $$;
