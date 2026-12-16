ALTER TABLE public.dogs ADD COLUMN sterilized boolean, ADD COLUMN vaccinated boolean, ADD COLUMN dewormed boolean, ADD COLUMN microchipped boolean, ADD COLUMN age_months numeric GENERATED ALWAYS AS (CASE WHEN lower(age) ~ '^[[:space:]]*[0-9]+([.,][0-9]+)?[[:space:]]*(mes|año|ano)' THEN replace(substring(age from '([0-9]+[.,]?[0-9]*)'), ',', '.')::numeric * CASE WHEN lower(age) ~ '(año|ano)' THEN 12 ELSE 1 END ELSE NULL END) STORED;
COMMENT ON COLUMN public.dogs.sterilized IS 'Staff-confirmed status; NULL means unconfirmed.';
COMMENT ON COLUMN public.dogs.vaccinated IS 'Staff-confirmed up-to-date vaccines; NULL means unconfirmed.';
COMMENT ON COLUMN public.dogs.dewormed IS 'Staff-confirmed deworming; NULL means unconfirmed.';
COMMENT ON COLUMN public.dogs.microchipped IS 'Staff-confirmed microchip; NULL means unconfirmed.';
CREATE INDEX dogs_available_browse_idx ON public.dogs (status, created_at DESC, id);
CREATE INDEX dogs_age_months_idx ON public.dogs (age_months);
CREATE INDEX dogs_size_gender_idx ON public.dogs (size, gender);