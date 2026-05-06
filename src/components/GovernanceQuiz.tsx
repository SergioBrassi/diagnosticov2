import { motion } from "framer-motion";
import { Switch } from "@/components/ui/switch";

export interface GovernanceAnswers {
  predictsNoShow: boolean;
  respondsIn30s: boolean;
  autoFillsCancellations: boolean;
}

interface GovernanceQuizProps {
  answers: GovernanceAnswers;
  onChange: (answers: GovernanceAnswers) => void;
}

const questions = [
  {
    key: "predictsNoShow" as const,
    label: "Seu sistema atual prevê o risco matemático de um paciente faltar?",
  },
  {
    key: "respondsIn30s" as const,
    label: "Sua clínica responde a orçamentos complexos no WhatsApp em menos de 30 segundos, por áudio?",
  },
  {
    key: "autoFillsCancellations" as const,
    label: "Quando um paciente desmarca, a vaga é oferecida aos pacientes de maior ticket automaticamente?",
  },
];

const GovernanceQuiz = ({ answers, onChange }: GovernanceQuizProps) => {
  const update = (key: keyof GovernanceAnswers, value: boolean) => {
    onChange({ ...answers, [key]: value });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.15 }}
      className="gradient-card rounded-lg p-4 md:p-6 border border-glow-neon space-y-4"
    >
      <div className="space-y-1">
        <p className="text-xs sm:text-sm font-medium text-foreground uppercase tracking-widest">
          Score de Governabilidade
        </p>
        <p className="text-xs text-muted-foreground">
          Responda com honestidade — isso impacta diretamente seu diagnóstico.
        </p>
      </div>

      {questions.map((q, i) => (
        <motion.div
          key={q.key}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 + i * 0.1 }}
          className="flex items-center justify-between gap-4 py-3 border-b border-border last:border-0"
        >
          <p className="text-sm text-muted-foreground leading-snug flex-1">
            {q.label}
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[10px] font-mono text-muted-foreground/60 uppercase">
              {answers[q.key] ? "Sim" : "Não"}
            </span>
            <Switch
              checked={answers[q.key]}
              onCheckedChange={(checked) => update(q.key, checked)}
            />
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default GovernanceQuiz;
