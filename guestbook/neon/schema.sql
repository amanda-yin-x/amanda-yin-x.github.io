-- Use this in the dedicated Happiness project. Nothing in the browser has SQL access.
CREATE TABLE IF NOT EXISTS public.happiness_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  note text NOT NULL CHECK (char_length(note) BETWEEN 1 AND 280),
  name text NOT NULL DEFAULT '' CHECK (char_length(name) <= 40),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS happiness_recent ON public.happiness_notes (created_at DESC);
REVOKE ALL ON public.happiness_notes FROM PUBLIC;
