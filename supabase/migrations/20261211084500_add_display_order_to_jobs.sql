ALTER TABLE public.jobs
ADD COLUMN display_order bigint NOT NULL DEFAULT 9999;

UPDATE public.jobs
SET display_order = id;
