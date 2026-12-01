-- 1. Remover políticas anônimas das tabelas de captura de leads
DROP POLICY IF EXISTS "Public can insert prospects" ON public.prospects;
DROP POLICY IF EXISTS "Public can insert anon prospects" ON public.prospects;
DROP POLICY IF EXISTS "Public can read own anon prospects via returning" ON public.prospects;

DROP POLICY IF EXISTS "Public can insert data_points" ON public.clinic_data_points;
DROP POLICY IF EXISTS "Public can insert anon data_points" ON public.clinic_data_points;
DROP POLICY IF EXISTS "Public can read own anon data_points via returning" ON public.clinic_data_points;

DROP POLICY IF EXISTS "Public can insert diagnostics_results" ON public.diagnostics_results;
DROP POLICY IF EXISTS "Public can insert anon diagnostics_results" ON public.diagnostics_results;
DROP POLICY IF EXISTS "Public can read own anon diagnostics via returning" ON public.diagnostics_results;

-- 2. Remover eventuais políticas anônimas legadas da tabela "Diagnosticos"
DROP POLICY IF EXISTS "Allow anonymous select" ON public."Diagnosticos";
DROP POLICY IF EXISTS "Allow anonymous inserts" ON public."Diagnosticos";

-- 3. Revogar permissões do papel anon nas quatro tabelas
REVOKE SELECT, INSERT, UPDATE, DELETE ON public.prospects FROM anon;
REVOKE SELECT, INSERT, UPDATE, DELETE ON public.clinic_data_points FROM anon;
REVOKE SELECT, INSERT, UPDATE, DELETE ON public.diagnostics_results FROM anon;
REVOKE SELECT, INSERT, UPDATE, DELETE ON public."Diagnosticos" FROM anon;

-- 4. Garantir permissões adequadas para service_role (usado pela Edge Function)
GRANT ALL ON public.prospects TO service_role;
GRANT ALL ON public.clinic_data_points TO service_role;
GRANT ALL ON public.diagnostics_results TO service_role;