
ALTER TABLE public."Diagnosticos"
  ADD COLUMN nome_clinica text,
  ADD COLUMN especialidade text,
  ADD COLUMN unidades integer,
  ADD COLUMN estado text,
  ADD COLUMN cidade text,
  ADD COLUMN consultas_mensais integer,
  ADD COLUMN no_show_rate double precision,
  ADD COLUMN canais_agendamento text,
  ADD COLUMN staff_agendamento integer;

ALTER TABLE public."Diagnosticos" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous inserts"
  ON public."Diagnosticos"
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow anonymous select"
  ON public."Diagnosticos"
  FOR SELECT
  TO anon
  USING (true);
