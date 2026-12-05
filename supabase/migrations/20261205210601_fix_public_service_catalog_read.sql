SET LOCAL lock_timeout = '5s';

ALTER POLICY service_offerings_read_active ON public.service_offerings
  USING (is_active);

CREATE POLICY service_offerings_staff_read ON public.service_offerings
  FOR SELECT TO authenticated USING ((SELECT private.is_staff()));
