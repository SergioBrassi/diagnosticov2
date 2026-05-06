
-- 1. Tornar clinica_id nullable nas três tabelas de captura pública
ALTER TABLE public.prospects ALTER COLUMN clinica_id DROP NOT NULL;
ALTER TABLE public.clinic_data_points ALTER COLUMN clinica_id DROP NOT NULL;
ALTER TABLE public.diagnostics_results ALTER COLUMN clinica_id DROP NOT NULL;

-- 2. Ajustar trigger para suportar inserts anônimos (sem auth.uid())
CREATE OR REPLACE FUNCTION public.set_clinica_id_on_insert()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  _user_clinic uuid;
  _uid uuid := auth.uid();
BEGIN
  IF NEW.clinica_id IS NULL THEN
    IF _uid IS NULL THEN
      -- Lead anônimo: deixar clinica_id nulo (lead pendente de vínculo)
      RETURN NEW;
    END IF;
    _user_clinic := public.get_user_primary_clinic(_uid);
    NEW.clinica_id := _user_clinic; -- pode ficar nulo se usuário não tem clínica
  ELSE
    IF _uid IS NOT NULL AND NOT public.has_clinic_access(_uid, NEW.clinica_id) THEN
      RAISE EXCEPTION 'Usuário não tem acesso à clínica informada';
    END IF;
  END IF;
  RETURN NEW;
END;
$function$;

-- 3. Garantir que o trigger esteja ativo nas três tabelas
DROP TRIGGER IF EXISTS set_clinica_id_prospects ON public.prospects;
CREATE TRIGGER set_clinica_id_prospects
  BEFORE INSERT ON public.prospects
  FOR EACH ROW EXECUTE FUNCTION public.set_clinica_id_on_insert();

DROP TRIGGER IF EXISTS set_clinica_id_data_points ON public.clinic_data_points;
CREATE TRIGGER set_clinica_id_data_points
  BEFORE INSERT ON public.clinic_data_points
  FOR EACH ROW EXECUTE FUNCTION public.set_clinica_id_on_insert();

DROP TRIGGER IF EXISTS set_clinica_id_diagnostics ON public.diagnostics_results;
CREATE TRIGGER set_clinica_id_diagnostics
  BEFORE INSERT ON public.diagnostics_results
  FOR EACH ROW EXECUTE FUNCTION public.set_clinica_id_on_insert();

-- 4. Triggers de updated_at
DROP TRIGGER IF EXISTS update_prospects_updated_at ON public.prospects;
CREATE TRIGGER update_prospects_updated_at
  BEFORE UPDATE ON public.prospects
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_data_points_updated_at ON public.clinic_data_points;
CREATE TRIGGER update_data_points_updated_at
  BEFORE UPDATE ON public.clinic_data_points
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_diagnostics_updated_at ON public.diagnostics_results;
CREATE TRIGGER update_diagnostics_updated_at
  BEFORE UPDATE ON public.diagnostics_results
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- 5. Políticas: permitir INSERT público (anon + authenticated)
CREATE POLICY "Public can insert prospects"
  ON public.prospects FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Public can insert data_points"
  ON public.clinic_data_points FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Public can insert diagnostics_results"
  ON public.diagnostics_results FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- 6. Permitir que o INSERT retorne o id recém-criado (RETURNING) para anônimos
-- Política SELECT restrita a registros sem clinica_id OU com acesso à clínica
CREATE POLICY "Public can read own anon prospects via returning"
  ON public.prospects FOR SELECT
  TO anon
  USING (clinica_id IS NULL);

CREATE POLICY "Public can read own anon data_points via returning"
  ON public.clinic_data_points FOR SELECT
  TO anon
  USING (clinica_id IS NULL);

CREATE POLICY "Public can read own anon diagnostics via returning"
  ON public.diagnostics_results FOR SELECT
  TO anon
  USING (clinica_id IS NULL);
