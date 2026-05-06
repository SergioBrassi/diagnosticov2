import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Switch } from "@/components/ui/switch";
import { Zap, TrendingUp } from "lucide-react";

interface AISimulatorProps {
  hemorragiaMensal: number;
  noShowRate: number;
}

const fmt = (val: number) =>
  val.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const AnimatedNumber = ({ value, active }: { value: number; active: boolean }) => {
  return (
    <motion.span
      key={active ? "ai" : "original"}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, type: "spring", stiffness: 80 }}
    >
      {fmt(value)}
    </motion.span>
  );
};

const AISimulator = ({ hemorragiaMensal, noShowRate }: AISimulatorProps) => {
  const [aiActive, setAiActive] = useState(false);

  const recoverableMensal = hemorragiaMensal * 0.6;
  const reducedNoShow = 0.03;
  const reductionFactor = noShowRate > 0 ? reducedNoShow / noShowRate : 0.15;

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.0, type: "spring", stiffness: 80 }}
      className="gradient-card rounded-xl p-5 sm:p-8 border border-primary/40 space-y-5"
    >
      <div className="flex items-center gap-2 mb-1">
        <Zap className="w-5 h-5 text-primary" />
        <h3 className="text-sm font-bold uppercase tracking-widest text-foreground">
          Projeção com a Camada Neural Sky Blue
        </h3>
      </div>

      <div className="flex items-center justify-between gap-4 p-4 rounded-lg border border-primary/30 bg-primary/5">
        <div className="flex-1">
          <p className="text-sm font-semibold text-foreground">Ativar Inteligência Artificial</p>
          <p className="text-xs text-muted-foreground">
            Simule a taxa de faltas caindo de {(noShowRate * 100).toFixed(0)}% para 3%
          </p>
        </div>
        <Switch
          checked={aiActive}
          onCheckedChange={setAiActive}
          className="data-[state=checked]:bg-primary"
        />
      </div>

      <div className="text-center space-y-2">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
          Taxa de No-Show Simulada
        </p>
        <AnimatePresence mode="wait">
          <motion.p
            key={aiActive ? "ai-rate" : "orig-rate"}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className={`font-mono text-3xl sm:text-4xl font-extrabold ${
              aiActive ? "text-primary text-glow-neon" : "text-blood-bright text-glow-blood"
            }`}
          >
            {aiActive ? "3%" : `${(noShowRate * 100).toFixed(0)}%`}
          </motion.p>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {aiActive && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, height: 0 }}
            animate={{ opacity: 1, scale: 1, height: "auto" }}
            exit={{ opacity: 0, scale: 0.9, height: 0 }}
            transition={{ duration: 0.5, type: "spring", stiffness: 80 }}
            className="rounded-xl p-5 sm:p-8 border border-primary/50 glow-neon text-center space-y-3 bg-primary/5"
          >
            <div className="flex items-center justify-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
                Receita Recuperável em 30 Dias
              </p>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-mono text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary text-glow-neon"
            >
              +{fmt(recoverableMensal)}
            </motion.p>
            <p className="text-sm text-muted-foreground">
              Projeção baseada em 60% de recuperação da hemorragia mensal com IA ativa.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

export default AISimulator;
