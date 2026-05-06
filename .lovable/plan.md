

# Plan: Update Supabase Table and Add Save Logic

## What Changes

### 1. Database Migration — Add missing columns to `Diagnosticos`

Add these columns (all nullable) to the existing table:

- `nome_clinica` (text) — clinic name
- `especialidade` (text) — specialty
- `unidades` (integer) — number of units
- `estado` (text) — state
- `cidade` (text) — city
- `consultas_mensais` (integer) — monthly consultations
- `no_show_rate` (double precision) — no-show midpoint used
- `canais_agendamento` (text) — comma-joined scheduling channels
- `staff_agendamento` (integer) — scheduling staff count

Also add an RLS policy allowing anonymous inserts (since there's no auth), so the frontend can write to the table.

### 2. Code — Save all form data to Supabase on submit

In `src/pages/Index.tsx`, when the user submits the lead form (transitioning to "processing" step):

- Import the Supabase client
- Call `supabase.from("Diagnosticos").insert(...)` with all fields from all 3 steps:
  - Step 1: `medicos`, `ticket_medio`, `agendamentos_dia`
  - Step 2: `nome_clinica`, `especialidade`, `unidades`, `estado`, `cidade`, `consultas_mensais`, `no_show_rate` (converted midpoint), `canais_agendamento`, `staff_agendamento`
  - Step 3: `nome`, `email`, `whatsapp`
  - Calculated: `hemorragia_ estimada` (the annual hemorrhage total)
- Fire-and-forget insert (no blocking the UX), with a console error log on failure

### 3. Regenerate Supabase types

After migration, the types file will be updated automatically to reflect the new columns.

## Technical Details

- The table name is `Diagnosticos` (capital D) — must match exactly in queries
- The column `hemorragia_ estimada` has a space in it (existing) — will use it as-is
- No authentication is needed; an `INSERT` policy for `anon` role will be created
- The insert happens right when `onSubmit` fires in the lead capture step, before showing the processing animation

## Files Modified
- **Migration SQL** — adds 9 columns + RLS insert policy
- `src/pages/Index.tsx` — add Supabase insert logic on lead submit
- `src/integrations/supabase/types.ts` — auto-regenerated

