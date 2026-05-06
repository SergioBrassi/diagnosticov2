import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ProcessingAnimationProps {
  onComplete: () => void;
}

const steps = [
  { text: "Auditando Agenda...", icon: "📋" },
  { text: "Calculando Custo de Ociosidade...", icon: "⚠️" },
  { text: "Verificando Taxa de Atendimento...", icon: "📊" },
  { text: "Mapeando Ralos de Receita...", icon: "🩸" },
  { text: "Gerando Diagnóstico...", icon: "🔬" },
];

const ProcessingAnimation = ({ onComplete }: ProcessingAnimationProps) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (currentStep < steps.length) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, 900);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(onComplete, 500);
      return () => clearTimeout(timer);
    }
  }, [currentStep, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-[400px] gap-8"
    >
      {/* Scanning line effect */}
      <div className="relative w-full max-w-md h-1 bg-secondary rounded-full overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 bg-primary rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: `${(currentStep / steps.length) * 100}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>

      <div className="space-y-3 w-full max-w-md">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{
              opacity: i <= currentStep ? 1 : 0.2,
              x: i <= currentStep ? 0 : -20,
            }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className={`flex items-center gap-3 font-mono text-sm ${
              i < currentStep ? "text-neon" : i === currentStep ? "text-foreground animate-flicker" : "text-muted-foreground"
            }`}
          >
            <span className="text-lg">{step.icon}</span>
            <span>{step.text}</span>
            {i < currentStep && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="ml-auto text-neon"
              >
                ✓
              </motion.span>
            )}
            {i === currentStep && (
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="ml-auto text-xs text-muted-foreground"
              >
                ●
              </motion.span>
            )}
          </motion.div>
        ))}
      </div>

      <p className="text-xs text-muted-foreground font-mono tracking-widest uppercase mt-4">
        Processando dados da clínica...
      </p>
    </motion.div>
  );
};

export default ProcessingAnimation;
