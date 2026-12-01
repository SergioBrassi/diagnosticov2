import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { TrendingDown, PhoneOff, UserX, AlertTriangle, Megaphone, Clock, ShieldAlert, Repeat } from "lucide-react";
import AISimulator from "@/components/AISimulator";

interface DiagnosisResult {
  perdaLead: number;
  perdaNoShow: number;
  hemorragiaDiaria: number;
  hemorragiaMensal: number;
  hemorragiaAnual: number;
  recuperavel: number;
  faturamentoAtual: number;
  faturamentoPotencial: number;
  desperdicioMarketing: number;
  investimentoMarketing: number;
  hemorragiaLTV: number;
  horasOciosasMes: number;
  governanceScore: number;
  noShowRate: number;
}

interface LeadInfo {
  nome: string;
  email: string;
  nomeClinica: string;
}

interface DiagnosisPanelProps {
  data: DiagnosisResult;
  lead: LeadInfo;
  onReset: () => void;
}

const fmt = (val: number) =>
  val.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const governanceLevels = [
  { label: "Nível Analógico", sublabel: "Risco Alto de Colapso Operacional", color: "text-[hsl(0,84%,60%)]", border: "border-destructive/40" },
  { label: "Nível Básico", sublabel: "Risco Moderado-Alto de Ineficiência", color: "text-[hsl(30,90%,55%)]", border: "border-[hsl(30,90%,50%)]/40" },
  { label: "Nível Intermediário", sublabel: "Risco Moderado — Margem para Otimização", color: "text-[hsl(45,90%,55%)]", border: "border-[hsl(45,90%,50%)]/40" },
  { label: "Nível Avançado", sublabel: "Governança Sólida — Otimize com IA", color: "text-primary", border: "border-primary/40" },
];

const DiagnosisPanel = ({ data, lead, onReset }: DiagnosisPanelProps) => {
  const perdaChamadasMensal = data.perdaLead * 22;
  const perdaNoShowMensal = data.perdaNoShow * 22;
  const perdaOperacionalMensal = data.hemorragiaMensal - perdaChamadasMensal - perdaNoShowMensal;

  const ralos = [
    {
      icon: PhoneOff,
      label: "Hemorragia de Agendamento",
      sublabel: "Ligações perdidas, não atendidas ou abandonadas",
      mensal: perdaChamadasMensal,
      anual: perdaChamadasMensal * 12,
      pct: data.hemorragiaAnual > 0 ? (perdaChamadasMensal * 12 / data.hemorragiaAnual) * 100 : 0,
      color: "bg-destructive",
      fonte: "Fonte: Estudos Sellflux e Labraro - Impacto do tempo de resposta na conversão via WhatsApp.",
    },
    {
      icon: UserX,
      label: "Hemorragia de No-Show",
      sublabel: "Pacientes que não comparecem e não são repostos",
      mensal: perdaNoShowMensal,
      anual: perdaNoShowMensal * 12,
      pct: data.hemorragiaAnual > 0 ? (perdaNoShowMensal * 12 / data.hemorragiaAnual) * 100 : 0,
      color: "bg-[hsl(30,90%,50%)]",
      fonte: "Fonte: Pesquisa Panorama das Clínicas e Hospitais 2024 (Doctoralia e Feegow).",
    },
    {
      icon: AlertTriangle,
      label: "Hemorragia Operacional",
      sublabel: "Ineficiência de processos manuais e retrabalho",
      mensal: perdaOperacionalMensal > 0 ? perdaOperacionalMensal : 0,
      anual: perdaOperacionalMensal > 0 ? perdaOperacionalMensal * 12 : 0,
      pct: data.hemorragiaAnual > 0 && perdaOperacionalMensal > 0 ? (perdaOperacionalMensal * 12 / data.hemorragiaAnual) * 100 : 0,
      color: "bg-[hsl(45,90%,50%)]",
      fonte: "Fonte: Senior Consultoria e ABIMO - Impacto da improdutividade e retrabalho na saúde.",
    },
  ];

  const gov = governanceLevels[data.governanceScore];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="space-y-8 sm:space-y-10"
    >
      {/* ═══ CARD 1 — HEMORRAGIA ANUAL ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 80 }}
        className="gradient-card rounded-xl p-6 sm:p-10 border border-blood/30 glow-blood text-center space-y-4"
      >
        <p className="text-xs font-mono uppercase tracking-[0.25em] text-muted-foreground">
          Resultado do Stress Test Financeiro
        </p>
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground leading-tight">
          Sua Clínica Está Perdendo
        </h2>
        <motion.p className="font-mono text-3xl sm:text-4xl md:text-5xl font-extrabold text-blood-bright text-glow-blood animate-pulse-blood">
          {fmt(data.hemorragiaAnual)}
          <span className="text-sm sm:text-base text-muted-foreground font-normal">/ano</span>
        </motion.p>
        <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
          😱 Valor estimado da <span className="text-foreground font-semibold">Hemorragia Invisível</span> revelada pelo seu próprio Stress Test.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-1 sm:gap-6 text-xs font-mono text-muted-foreground pt-2">
          <span>{fmt(data.hemorragiaDiaria)}/dia</span>
          <span className="hidden sm:inline text-border">|</span>
          <span>{fmt(data.hemorragiaMensal)}/mês</span>
          <span className="hidden sm:inline text-border">|</span>
          <span>{fmt(data.hemorragiaAnual)}/ano</span>
        </div>
        <p className="text-[10px] font-mono text-muted-foreground/70 leading-tight mt-2">
          Fonte: Observatório Anahp 2025 - Indicadores de Margem EBITDA e Custos Hospitalares.
        </p>
      </motion.section>

      {/* ═══ 3 RALOS — DETALHAMENTO ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 80 }}
        className="space-y-4"
      >
        <div className="flex items-center gap-2 mb-2">
          <TrendingDown className="w-5 h-5 text-destructive" />
          <h3 className="text-sm font-bold uppercase tracking-widest text-foreground">
            Os 3 Ralos da Sua Receita
          </h3>
        </div>

        {ralos.map((ralo, i) => (
          <motion.div
            key={ralo.label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + i * 0.15 }}
            className="gradient-card rounded-lg p-4 sm:p-5 border border-border space-y-3"
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 p-2 rounded-lg bg-secondary border border-border">
                <ralo.icon className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-foreground">{ralo.label}</p>
                <p className="text-xs text-muted-foreground">{ralo.sublabel}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-mono text-sm font-bold text-blood-bright">{fmt(ralo.mensal)}/mês</p>
                <p className="font-mono text-[10px] text-muted-foreground">{fmt(ralo.anual)}/ano</p>
              </div>
            </div>
            <div className="space-y-1">
              <Progress value={ralo.pct} className="h-2 bg-secondary" />
              <p className="text-[10px] font-mono text-muted-foreground text-right">
                {ralo.pct.toFixed(1)}% do total
              </p>
            </div>
            <p className="text-[10px] font-mono text-muted-foreground/70 leading-tight mt-1 truncate">
              {ralo.fonte}
            </p>
          </motion.div>
        ))}
      </motion.section>

      {/* ═══ CARD 2 — DESPERDÍCIO DE MARKETING ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, type: "spring", stiffness: 80 }}
        className="gradient-card rounded-xl p-5 sm:p-8 border border-destructive/30 text-center space-y-3"
      >
        <div className="flex items-center justify-center gap-2">
          <Megaphone className="w-5 h-5 text-destructive" />
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
            Desperdício de Marketing
          </p>
        </div>
        <p className="font-mono text-2xl sm:text-3xl font-extrabold text-blood-bright text-glow-blood">
          {fmt(data.desperdicioMarketing)}
          <span className="text-sm text-muted-foreground font-normal">/mês</span>
        </p>
        <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
          💸 Orçamento queimado com leads não atendidos — 30% do seu investimento de {fmt(data.investimentoMarketing)}/mês.
        </p>
        <p className="text-[10px] font-mono text-muted-foreground/70 leading-tight mt-2">
          Fonte: Estudos Sellflux e Labraro - Impacto do tempo de resposta na conversão via WhatsApp.
        </p>
      </motion.section>

      {/* ═══ CARD 3 — HEMORRAGIA LTV ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, type: "spring", stiffness: 80 }}
        className="gradient-card rounded-xl p-5 sm:p-8 border border-destructive/20 text-center space-y-3"
      >
        <div className="flex items-center justify-center gap-2">
          <Repeat className="w-5 h-5 text-blood-bright" />
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
            Hemorragia do Ciclo de Vida (LTV)
          </p>
        </div>
        <p className="font-mono text-2xl sm:text-3xl font-extrabold text-blood-bright text-glow-blood">
          {fmt(data.hemorragiaLTV)}
        </p>
        <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
          ⚠️ Prejuízo de LTV (Lifetime Value) transferido para a concorrência — projeção de 3 anos.
        </p>
        <p className="text-[10px] font-mono text-muted-foreground/70 leading-tight mt-2">
          Fonte: Observatório Anahp 2025 - Indicadores de Margem EBITDA e Custos Hospitalares.
        </p>
      </motion.section>

      {/* ═══ CARD 4 — HORAS MÉDICAS OCIOSAS ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, type: "spring", stiffness: 80 }}
        className="gradient-card rounded-xl p-5 sm:p-8 border border-[hsl(30,90%,50%)]/30 text-center space-y-3"
      >
        <div className="flex items-center justify-center gap-2">
          <Clock className="w-5 h-5 text-[hsl(30,90%,55%)]" />
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
            Horas Médicas Ociosas
          </p>
        </div>
        <p className="font-mono text-2xl sm:text-3xl font-extrabold text-[hsl(30,90%,55%)]">
          {data.horasOciosasMes.toFixed(0)}h
          <span className="text-sm text-muted-foreground font-normal">/mês</span>
        </p>
        <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
          🩺 Seus médicos passam aprox. <span className="text-foreground font-semibold">{data.horasOciosasMes.toFixed(0)} horas por mês</span> olhando para o teto.
        </p>
        <p className="text-[10px] font-mono text-muted-foreground/70 leading-tight mt-2">
          Fonte: Pesquisa Panorama das Clínicas e Hospitais 2024 (Doctoralia e Feegow).
        </p>
      </motion.section>

      {/* ═══ CARD 5 — SCORE DE GOVERNANÇA ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.95, type: "spring", stiffness: 80 }}
        className={`gradient-card rounded-xl p-5 sm:p-8 border ${gov.border} text-center space-y-3`}
      >
        <div className="flex items-center justify-center gap-2">
          <ShieldAlert className={`w-5 h-5 ${gov.color}`} />
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
            Score de Governança Operacional
          </p>
        </div>
        <p className={`font-mono text-2xl sm:text-3xl font-extrabold ${gov.color}`}>
          {data.governanceScore}/3
        </p>
        <p className={`text-base font-bold ${gov.color}`}>
          {gov.label}
        </p>
        <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
          {gov.sublabel}.
        </p>
        <p className="text-[10px] font-mono text-muted-foreground/70 leading-tight mt-2">
          Fonte: Senior Consultoria e ABIMO - Impacto da improdutividade e retrabalho na saúde.
        </p>
      </motion.section>

      {/* ═══ POTENCIAL DE RECUPERAÇÃO ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, type: "spring", stiffness: 80 }}
        className="gradient-card rounded-xl p-5 sm:p-8 border border-primary/30 glow-neon text-center space-y-3"
      >
        <p className="text-xs font-mono uppercase tracking-[0.25em] text-muted-foreground">
          Potencial de Recuperação com IA
        </p>
        <p className="font-mono text-2xl sm:text-3xl font-extrabold text-primary">
          +{fmt(data.recuperavel)}
          <span className="text-sm text-muted-foreground font-normal">/ano</span>
        </p>
        <div className="flex justify-center gap-6 text-xs font-mono text-muted-foreground">
          <div>
            <p className="text-muted-foreground/60">Faturamento Atual</p>
            <p className="text-foreground font-semibold">{fmt(data.faturamentoAtual)}/mês</p>
          </div>
          <div className="text-border">→</div>
          <div>
            <p className="text-muted-foreground/60">Faturamento Potencial</p>
            <p className="text-primary font-semibold">{fmt(data.faturamentoPotencial)}/mês</p>
          </div>
        </div>
      </motion.section>

      {/* ═══ AI SIMULATOR ═══ */}
      <AISimulator
        hemorragiaMensal={data.hemorragiaMensal}
        noShowRate={data.noShowRate}
      />

      {/* ═══ CTA FINAL ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 80 }}
        className="text-center space-y-5"
      >
        <a
          href="https://calendar.app.google/2H7JLY8BXZB65MUA6"
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full py-5 sm:py-6 rounded-lg font-bold text-base sm:text-lg bg-[hsl(45,92%,55%)] text-[hsl(222,47%,8%)] hover:bg-[hsl(45,92%,60%)] hover:scale-[1.02] transition-all duration-200 uppercase tracking-wider text-center animate-pulse-slow shadow-[0_0_20px_hsl(45,92%,55%,0.4),0_0_60px_hsl(45,92%,55%,0.15)]"
        >
          🩸 AGENDAR SESSÃO ESTRATÉGICA: VER MEDIAGENT EM AÇÃO
        </a>
        <p className="text-sm text-muted-foreground font-mono max-w-md mx-auto leading-relaxed">
          Reunião executiva de 15 minutos. Descubra na prática como a nossa <span className="text-primary font-semibold">Camada Neural</span> estanca essa perda financeira.
        </p>

        <button
          onClick={onReset}
          className="w-full py-3 rounded-lg font-medium text-sm border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all font-mono"
        >
          🔄 Refazer Simulação
        </button>

        {/* Nota de e-mail */}
        <p className="text-xs text-muted-foreground/80 font-mono pt-2">
          Uma cópia detalhada deste diagnóstico também foi enviada para seu e-mail:{" "}
          <span className="text-foreground font-semibold">{lead.email || "—"}</span>
        </p>

        {/* Selo */}
        <div className="flex justify-center pt-2">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-glow-neon bg-secondary/30">
            <span className="text-sm">🧩</span>
            <span className="text-[10px] sm:text-xs font-mono text-muted-foreground tracking-wider">
              Cérebro Clínico Unificado – Tecnologia Voice-First & PNL Humanizada
            </span>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default DiagnosisPanel;
