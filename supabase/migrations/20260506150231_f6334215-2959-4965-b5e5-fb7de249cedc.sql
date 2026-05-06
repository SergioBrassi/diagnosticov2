
-- =====================================================
-- PROSPECTS
-- =====================================================
CREATE TABLE public.prospects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clinica_id uuid NOT NULL,
  nome text NOT NULL,
  email text NOT NULL,
  telefone text,
  nome_clinica text,
  especialidade text,
  estado text,
  cidade text,
  unidades integer DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_prospects_clinica ON public.prospects(clinica_id);
CREATE INDEX idx_prospects_email ON public.prospects(email);

ALTER TABLE public.prospects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Staff full access prospects"
  ON public.prospects
  FOR ALL
  TO authenticated
  USING (public.has_clinic_access(auth.uid(), clinica_id))
  WITH CHECK (public.has_clinic_access(auth.uid(), clinica_id));

CREATE TRIGGER prospects_set_clinica_id
  BEFORE INSERT ON public.prospects
  FOR EACH ROW EXECUTE FUNCTION public.set_clinica_id_on_insert();

CREATE TRIGGER prospects_updated_at
  BEFORE UPDATE ON public.prospects
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- =====================================================
-- CLINIC DATA POINTS
-- =====================================================
CREATE TABLE public.clinic_data_points (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clinica_id uuid NOT NULL,
  prospect_id uuid REFERENCES public.prospects(id) ON DELETE CASCADE,

  -- Step 1: financial
  medicos integer NOT NULL DEFAULT 1,
  ticket_medio numeric NOT NULL DEFAULT 0,
  agendamentos_dia integer NOT NULL DEFAULT 0,
  investimento_marketing numeric DEFAULT 0,

  -- Step 2: operational
  consultas_mensais integer DEFAULT 0,
  no_show_rate numeric DEFAULT 0,
  canais_agendamento text[],
  staff_agendamento integer DEFAULT 0,

  -- Governance quiz
  predicts_no_show boolean DEFAULT false,
  responds_in_30s boolean DEFAULT false,
  auto_fills_cancellations boolean DEFAULT false,

  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_data_points_clinica ON public.clinic_data_points(clinica_id);
CREATE INDEX idx_data_points_prospect ON public.clinic_data_points(prospect_id);

ALTER TABLE public.clinic_data_points ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Staff full access data_points"
  ON public.clinic_data_points
  FOR ALL
  TO authenticated
  USING (public.has_clinic_access(auth.uid(), clinica_id))
  WITH CHECK (public.has_clinic_access(auth.uid(), clinica_id));

CREATE TRIGGER data_points_set_clinica_id
  BEFORE INSERT ON public.clinic_data_points
  FOR EACH ROW EXECUTE FUNCTION public.set_clinica_id_on_insert();

CREATE TRIGGER data_points_updated_at
  BEFORE UPDATE ON public.clinic_data_points
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- =====================================================
-- DIAGNOSTICS RESULTS
-- =====================================================
CREATE TABLE public.diagnostics_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clinica_id uuid NOT NULL,
  prospect_id uuid REFERENCES public.prospects(id) ON DELETE CASCADE,
  data_point_id uuid REFERENCES public.clinic_data_points(id) ON DELETE CASCADE,

  hemorragia_diaria numeric DEFAULT 0,
  hemorragia_mensal numeric DEFAULT 0,
  hemorragia_anual numeric DEFAULT 0,
  recuperavel numeric DEFAULT 0,

  faturamento_atual numeric DEFAULT 0,
  faturamento_potencial numeric DEFAULT 0,

  desperdicio_marketing numeric DEFAULT 0,
  hemorragia_ltv numeric DEFAULT 0,
  horas_ociosas_mes numeric DEFAULT 0,
  governance_score integer DEFAULT 0,

  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_results_clinica ON public.diagnostics_results(clinica_id);
CREATE INDEX idx_results_prospect ON public.diagnostics_results(prospect_id);

ALTER TABLE public.diagnostics_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Staff full access diagnostics_results"
  ON public.diagnostics_results
  FOR ALL
  TO authenticated
  USING (public.has_clinic_access(auth.uid(), clinica_id))
  WITH CHECK (public.has_clinic_access(auth.uid(), clinica_id));

CREATE TRIGGER results_set_clinica_id
  BEFORE INSERT ON public.diagnostics_results
  FOR EACH ROW EXECUTE FUNCTION public.set_clinica_id_on_insert();

CREATE TRIGGER results_updated_at
  BEFORE UPDATE ON public.diagnostics_results
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
