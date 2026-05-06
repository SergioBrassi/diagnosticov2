import { useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { motion, AnimatePresence } from "framer-motion";
import InputSlider from "@/components/InputSlider";
import ProcessingAnimation from "@/components/ProcessingAnimation";
import DiagnosisPanel from "@/components/DiagnosisPanel";
import DataCollectionForm, { type CollectionData } from "@/components/DataCollectionForm";
import LeadCaptureForm, { type LeadData } from "@/components/LeadCaptureForm";
import GovernanceQuiz, { type GovernanceAnswers } from "@/components/GovernanceQuiz";
import { NO_SHOW_RANGES } from "@/data/brazilianStates";

type Step = "input" | "collect" | "lead" | "processing" | "diagnosis";

const Index = () => {
  const [step, setStep] = useState<Step>("input");
  const [numMedicos, setNumMedicos] = useState(3);
  const [ticketMedio, setTicketMedio] = useState(400);
  const [agendamentosDia, setAgendamentosDia] = useState(10);
  const [investimentoMarketing, setInvestimentoMarketing] = useState(3000);

  const [governance, setGovernance] = useState<GovernanceAnswers>({
    predictsNoShow: false,
    respondsIn30s: false,
    autoFillsCancellations: false,
  });

  const [collectionData, setCollectionData] = useState<CollectionData>({
    nomeClinica: "",
    especialidade: "",
    unidades: 1,
    estado: "",
    cidade: "",
    consultasMensais: 0,
    noShowIndex: 1,
    canais: [],
    staffAgendamento: 2,
  });

  const [leadData, setLeadData] = useState<LeadData>({
    nome: "",
    email: "",
    whatsapp: "",
  });

  const calculate = useCallback(() => {
    const noShowMidpoint = NO_SHOW_RANGES[collectionData.noShowIndex].midpoint;
    const U = collectionData.unidades;
    const N = collectionData.consultasMensais;
    const L = agendamentosDia * numMedicos;

    const perdaNoShowAnual = N * 12 * noShowMidpoint * ticketMedio * U;
    const perdaChamadasAnual = L * 22 * 12 * 0.30 * 0.50 * ticketMedio * U;

    const hemorragiaAnual = perdaNoShowAnual + perdaChamadasAnual;
    const hemorragiaMensal = hemorragiaAnual / 12;
    const hemorragiaDiaria = hemorragiaMensal / 22;
    const recuperavel = hemorragiaAnual * 0.6;

    const faturamentoAtual = N * ticketMedio * U;
    const faturamentoPotencial = faturamentoAtual + hemorragiaMensal * 0.6;

    const desperdicioMarketing = investimentoMarketing * 0.30;
    const hemorragiaLTV = hemorragiaAnual * 3;
    const faltasMes = (agendamentosDia * 0.20) * numMedicos * 22;
    const horasOciosasMes = faltasMes * 0.5; // ~30min per slot

    const governanceScore = [governance.predictsNoShow, governance.respondsIn30s, governance.autoFillsCancellations].filter(Boolean).length;

    return {
      perdaLead: perdaChamadasAnual / 12 / 22,
      perdaNoShow: perdaNoShowAnual / 12 / 22,
      hemorragiaDiaria,
      hemorragiaMensal,
      hemorragiaAnual,
      recuperavel,
      faturamentoAtual,
      faturamentoPotencial,
      numMedicos,
      ticketMedio,
      agendamentosDia,
      unidades: U,
      consultasMensais: N,
      noShowRate: noShowMidpoint,
      desperdicioMarketing,
      investimentoMarketing,
      hemorragiaLTV,
      horasOciosasMes,
      governanceScore,
    };
  }, [numMedicos, ticketMedio, agendamentosDia, collectionData, investimentoMarketing, governance]);

  const handleProcessingComplete = useCallback(() => setStep("diagnosis"), []);

  const handleLeadSubmit = useCallback(() => {
    const results = calculate();
    (async () => {
      const { data: prospect, error: pErr } = await supabase
        .from("prospects")
        .insert({
          nome: leadData.nome,
          email: leadData.email,
          telefone: leadData.whatsapp,
          nome_clinica: collectionData.nomeClinica,
          especialidade: collectionData.especialidade,
          estado: collectionData.estado,
          cidade: collectionData.cidade,
          unidades: collectionData.unidades,
        } as never)
        .select()
        .single();
      if (pErr || !prospect) {
        console.error("Erro ao salvar prospect:", pErr);
        return;
      }
      const prospectId = (prospect as { id: string }).id;

      const { data: dp, error: dErr } = await supabase
        .from("clinic_data_points")
        .insert({
          prospect_id: prospectId,
          medicos: numMedicos,
          ticket_medio: ticketMedio,
          agendamentos_dia: agendamentosDia,
          investimento_marketing: investimentoMarketing,
          consultas_mensais: collectionData.consultasMensais,
          no_show_rate: results.noShowRate,
          canais_agendamento: collectionData.canais,
          staff_agendamento: collectionData.staffAgendamento,
          predicts_no_show: governance.predictsNoShow,
          responds_in_30s: governance.respondsIn30s,
          auto_fills_cancellations: governance.autoFillsCancellations,
        } as never)
        .select()
        .single();
      if (dErr || !dp) {
        console.error("Erro ao salvar data points:", dErr);
        return;
      }
      const dataPointId = (dp as { id: string }).id;

      const { error: rErr } = await supabase
        .from("diagnostics_results")
        .insert({
          prospect_id: prospectId,
          data_point_id: dataPointId,
          hemorragia_diaria: results.hemorragiaDiaria,
          hemorragia_mensal: results.hemorragiaMensal,
          hemorragia_anual: results.hemorragiaAnual,
          recuperavel: results.recuperavel,
          faturamento_atual: results.faturamentoAtual,
          faturamento_potencial: results.faturamentoPotencial,
          desperdicio_marketing: results.desperdicioMarketing,
          hemorragia_ltv: results.hemorragiaLTV,
          horas_ociosas_mes: results.horasOciosasMes,
          governance_score: results.governanceScore,
        } as never);
      if (rErr) console.error("Erro ao salvar resultado:", rErr);
    })();
    setStep("processing");
  }, [leadData, numMedicos, ticketMedio, agendamentosDia, investimentoMarketing, collectionData, governance, calculate]);

  const previewMensal = agendamentosDia * 0.5 * ticketMedio * numMedicos * 22;

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div className="fixed inset-0 cyber-scanline pointer-events-none z-10" />
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(174, 62%, 55%) 1px, transparent 1px), linear-gradient(90deg, hsl(174, 62%, 55%) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-20 max-w-2xl mx-auto px-3 sm:px-4 py-8 sm:py-12 md:py-20">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-glow-neon mb-5">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
              Stress Test Financeiro
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-foreground leading-tight mb-4">
            Diagnóstico de{" "}
            <span className="text-blood-bright text-glow-blood">Receita Invisível</span>
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm md:text-base leading-relaxed">
            Descubra quanto sua recepção manual está fazendo seu império sangrar por ano.
          </p>
        </motion.header>

        {/* Steps */}
        <AnimatePresence mode="wait">
          {step === "input" && (
            <motion.div
              key="input"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-5"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-center mb-2"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-glow-neon mb-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                    Etapa 1 de 3 · Dados Financeiros
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-lg mx-auto">
                  Preencha com dados reais da sua rede ou de uma unidade representativa.
                  Em menos de 30 segundos, você vai ver quanto de receita evapora todos os meses
                  em ligações perdidas e no-show sem reposição.
                </p>
              </motion.div>

              {/* Governance Quiz */}
              <GovernanceQuiz answers={governance} onChange={setGovernance} />

              <InputSlider
                label="Médicos / Cadeiras"
                sublabel="Profissionais atendendo simultaneamente na sua rede"
                value={numMedicos}
                min={1}
                max={20}
                step={1}
                onChange={setNumMedicos}
              />
              <InputSlider
                label="Ticket Médio"
                sublabel="Valor médio por consulta ou procedimento (R$)"
                value={ticketMedio}
                min={100}
                max={2000}
                step={50}
                prefix="R$ "
                onChange={setTicketMedio}
              />
              <InputSlider
                label="Agendamentos / Dia"
                sublabel="Média de atendimentos agendados por dia, por médico"
                value={agendamentosDia}
                min={3}
                max={30}
                step={1}
                suffix="/dia"
                onChange={setAgendamentosDia}
              />
              <InputSlider
                label="Investimento Mensal em Marketing"
                sublabel="Quanto você investe em Google/Meta Ads por mês (R$)"
                value={investimentoMarketing}
                min={0}
                max={50000}
                step={500}
                prefix="R$ "
                onChange={setInvestimentoMarketing}
              />

              {/* Preview */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="gradient-card rounded-lg p-5 border border-blood/30 text-center space-y-2"
              >
                <p className="text-xs font-mono uppercase tracking-[0.25em] text-muted-foreground">
                  Prévia da Hemorragia Mensal Estimada
                </p>
                <p className="font-mono text-2xl sm:text-3xl font-bold text-blood-bright text-glow-blood">
                  {previewMensal.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed max-w-md mx-auto">
                  Este é apenas um aperitivo. No próximo passo, você vê o diagnóstico completo
                  da hemorragia anual e quanto é possível recuperar com IA agora.
                </p>
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setStep("collect")}
                className="w-full py-4 rounded-lg font-bold text-lg bg-primary text-primary-foreground glow-neon uppercase tracking-wider transition-all"
              >
                Continuar →
              </motion.button>
            </motion.div>
          )}

          {step === "collect" && (
            <motion.div
              key="collect"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <DataCollectionForm
                data={collectionData}
                onChange={setCollectionData}
                onNext={() => setStep("lead")}
                onBack={() => setStep("input")}
              />
            </motion.div>
          )}

          {step === "lead" && (
            <motion.div
              key="lead"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LeadCaptureForm
                data={leadData}
                onChange={setLeadData}
                onSubmit={handleLeadSubmit}
                onBack={() => setStep("collect")}
              />
            </motion.div>
          )}

          {step === "processing" && (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ProcessingAnimation onComplete={handleProcessingComplete} />
            </motion.div>
          )}

          {step === "diagnosis" && (
            <motion.div
              key="diagnosis"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <DiagnosisPanel
                data={calculate()}
                lead={{ nome: leadData.nome, email: leadData.email, nomeClinica: collectionData.nomeClinica }}
                onReset={() => setStep("input")}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-16 pb-8 space-y-1"
        >
          <p className="text-xs text-muted-foreground/60 font-mono">
            MedIAgent © {new Date().getFullYear()} · Dados estimativos para fins de diagnóstico.
          </p>
          <p className="text-[10px] text-muted-foreground/40 font-mono max-w-md mx-auto">
            Baseado no livro "A Hemorragia Invisível" e em estudos de mercado sobre clínicas privadas,
            no-show e perdas operacionais na saúde suplementar no Brasil.
          </p>
        </motion.footer>
      </div>
    </div>
  );
};

export default Index;
