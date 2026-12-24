CREATE TABLE public.appointment_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id text NOT NULL,
  barber_id text NOT NULL,
  appointment_date date NOT NULL,
  appointment_time time NOT NULL,
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  notes text,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT appointment_requests_name_len CHECK (char_length(customer_name) BETWEEN 2 AND 80),
  CONSTRAINT appointment_requests_email_len CHECK (char_length(customer_email) <= 255),
  CONSTRAINT appointment_requests_phone_len CHECK (char_length(customer_phone) <= 30),
  CONSTRAINT appointment_requests_notes_len CHECK (notes IS NULL OR char_length(notes) <= 500)
);

CREATE UNIQUE INDEX appointment_requests_slot_unique
  ON public.appointment_requests (barber_id, appointment_date, appointment_time)
  WHERE status <> 'cancelled';

GRANT ALL ON public.appointment_requests TO service_role;

ALTER TABLE public.appointment_requests ENABLE ROW LEVEL SECURITY;