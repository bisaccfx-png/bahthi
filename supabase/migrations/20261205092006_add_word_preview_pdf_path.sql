SET LOCAL lock_timeout = '3s';

ALTER TABLE public.research_orders
  ADD COLUMN word_preview_pdf_path text;
