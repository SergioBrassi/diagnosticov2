import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3";

const VALID_UFS = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO",
  "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI",
  "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
] as const;

const VALID_CHANNELS = [
  "Telefone",
  "WhatsApp",
  "Site",
  "App",
  "Recepção presencial",
] as const;

const NO_SHOW_MIDPOINTS = [0.05, 0.15, 0.25, 0.40] as const;
const MIN_FORM_TIME_MS = 1500;

const PayloadSchema = z.object({
  lead: z.object({
    nome: z.string().trim().min(3, "Informe seu nome completo.").max(120),
    email: z.string().trim().email("Informe um e-mail corporativo válido.").max(255),
    whatsapp: z
      .string()
      .trim()
      .min(10, "Informe um WhatsApp válido com DDD.")
      .max(20)
      .refine((val) => {
        const digits = val.replace(/\D/g, "");
        return digits.length >= 10 && digits.length <= 11;
      }, "Informe um WhatsApp válido com DDD."),
  }),
  clinic: z.object({
    nomeClinica: z.string().trim().min(1, "Informe o nome da clínica.").max(150),
    especialidade: z.string().trim().min(1, "Selecione a especialidade.").max(100),
    unidades: z.number().int().min(1).max(20),
    estado: z.enum(VALID_UFS),
    cidade: z.string().trim().min(1, "Informe a cidade.").max(120),
    consultasMensais: z.number().int().min(1).max(1_000_000),
    noShowIndex: z.number().int().min(0).max(3),
    canais: z.array(z.enum(VALID_CHANNELS)).min(1, "Selecione ao menos um canal de agendamento."),
    staffAgendamento: z.number().int().min(0).max(50),
  }),
  financial: z.object({
    numMedicos: z.number().int().min(1).max(20),
    ticketMedio: z.number().min(100).max(2000),
    agendamentosDia: z.number().int().min(3).max(30),
    investimentoMarketing: z.number().min(0).max(50000),
  }),
  governance: z.object({
    predictsNoShow: z.boolean(),
    respondsIn30s: z.boolean(),
    autoFillsCancellations: z.boolean(),
  }),
  antiBot: z.object({
    honeypot: z.string().max(200).optional().default(""),
    elapsedMs: z.number().int().min(0).max(86_400_000),
  }),
});

const jsonResponse = (body: Record<string, unknown>, status: number) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ ok: false, error: "Método não permitido." }, 405);
  }

  try {
    const rawBody = await req.json().catch(() => null);
    if (!rawBody || typeof rawBody !== "object") {
      return jsonResponse({ ok: false, error: "Dados de envio inválidos." }, 400);
    }

    const parsed = PayloadSchema.safeParse(rawBody);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? "Verifique os campos preenchidos e tente novamente.";
      return jsonResponse({ ok: false, error: firstIssue }, 400);
    }

    const { lead, clinic, financial, governance, antiBot } = parsed.data;

    if (antiBot.honeypot.trim().length > 0) {
      return jsonResponse({ ok: false, error: "Envio rejeitado pela verificação de segurança." }, 400);
    }

    if (antiBot.elapsedMs < MIN_FORM_TIME_MS) {
      return jsonResponse({ ok: false, error: "Aguarde alguns segundos antes de enviar o formulário." }, 400);
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !serviceRoleKey) {
      console.error("Configuração de ambiente ausente na função submit-diagnostic.");
      return jsonResponse(
        { ok: false, error: "Serviço temporariamente indisponível. Tente novamente em instantes." },
        500,
      );
    }

    const adminClient = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    // Fórmula original preservada integralmente
    const noShowMidpoint = NO_SHOW_MIDPOINTS[clinic.noShowIndex];
    const U = clinic.unidades;
    const N = clinic.consultasMensais;
    const L = financial.agendamentosDia * financial.numMedicos;

    const perdaNoShowAnual = N * 12 * noShowMidpoint * financial.ticketMedio * U;
    const perdaChamadasAnual = L * 22 * 12 * 0.30 * 0.50 * financial.ticketMedio * U;

    const hemorragiaAnual = perdaNoShowAnual + perdaChamadasAnual;
    const hemorragiaMensal = hemorragiaAnual / 12;
    const hemorragiaDiaria = hemorragiaMensal / 22;
    const recuperavel = hemorragiaAnual * 0.6;

    const faturamentoAtual = N * financial.ticketMedio * U;
    const faturamentoPotencial = faturamentoAtual + hemorragiaMensal * 0.6;

    const desperdicioMarketing = financial.investimentoMarketing * 0.30;
    const hemorragiaLTV = hemorragiaAnual * 3;
    const faltasMes = (financial.agendamentosDia * 0.20) * financial.numMedicos * 22;
    const horasOciosasMes = faltasMes * 0.5;

    const governanceScore = [
      governance.predictsNoShow,
      governance.respondsIn30s,
      governance.autoFillsCancellations,
    ].filter(Boolean).length;

    const { data: prospect, error: prospectError } = await adminClient
      .from("prospects")
      .insert({
        clinica_id: null,
        nome: lead.nome,
        email: lead.email,
        telefone: lead.whatsapp,
        nome_clinica: clinic.nomeClinica,
        especialidade: clinic.especialidade,
        estado: clinic.estado,
        cidade: clinic.cidade,
        unidades: clinic.unidades,
      })
      .select("id")
      .single();

    if (prospectError || !prospect?.id) {
      console.error("Erro ao inserir prospect:", prospectError?.message);
      return jsonResponse(
        { ok: false, error: "Não foi possível salvar seus dados agora. Tente novamente." },
        500,
      );
    }

    const { data: dataPoint, error: dataPointError } = await adminClient
      .from("clinic_data_points")
      .insert({
        clinica_id: null,
        prospect_id: prospect.id,
        medicos: financial.numMedicos,
        ticket_medio: financial.ticketMedio,
        agendamentos_dia: financial.agendamentosDia,
        investimento_marketing: financial.investimentoMarketing,
        consultas_mensais: clinic.consultasMensais,
        no_show_rate: noShowMidpoint,
        canais_agendamento: clinic.canais,
        staff_agendamento: clinic.staffAgendamento,
        predicts_no_show: governance.predictsNoShow,
        responds_in_30s: governance.respondsIn30s,
        auto_fills_cancellations: governance.autoFillsCancellations,
      })
      .select("id")
      .single();

    if (dataPointError || !dataPoint?.id) {
      console.error("Erro ao inserir clinic_data_points:", dataPointError?.message);
      await adminClient.from("prospects").delete().eq("id", prospect.id);
      return jsonResponse(
        { ok: false, error: "Não foi possível salvar os dados operacionais. Tente novamente." },
        500,
      );
    }

    const { error: resultError } = await adminClient
      .from("diagnostics_results")
      .insert({
        clinica_id: null,
        prospect_id: prospect.id,
        data_point_id: dataPoint.id,
        hemorragia_diaria: hemorragiaDiaria,
        hemorragia_mensal: hemorragiaMensal,
        hemorragia_anual: hemorragiaAnual,
        recuperavel,
        faturamento_atual: faturamentoAtual,
        faturamento_potencial: faturamentoPotencial,
        desperdicio_marketing: desperdicioMarketing,
        hemorragia_ltv: hemorragiaLTV,
        horas_ociosas_mes: horasOciosasMes,
        governance_score: governanceScore,
      });

    if (resultError) {
      console.error("Erro ao inserir diagnostics_results:", resultError.message);
      await adminClient.from("prospects").delete().eq("id", prospect.id);
      return jsonResponse(
        { ok: false, error: "Não foi possível salvar o resultado do diagnóstico. Tente novamente." },
        500,
      );
    }

    return jsonResponse({ ok: true }, 200);
  } catch (err) {
    console.error("Erro inesperado em submit-diagnostic:", err);
    return jsonResponse(
      { ok: false, error: "Ocorreu um erro inesperado ao salvar seu diagnóstico. Tente novamente." },
      500,
    );
  }
});