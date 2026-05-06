import { useState } from "react";
import { motion } from "framer-motion";

export interface LeadData {
  nome: string;
  email: string;
  whatsapp: string;
}

interface LeadCaptureFormProps {
  data: LeadData;
  onChange: (data: LeadData) => void;
  onSubmit: () => void;
  onBack: () => void;
}

const validateEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

const formatPhone = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
};

const validatePhone = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 11;
};

const LeadCaptureForm = ({ data, onChange, onSubmit, onBack }: LeadCaptureFormProps) => {
  const [touched, setTouched] = useState({ nome: false, email: false, whatsapp: false });

  const update = (partial: Partial<LeadData>) => onChange({ ...data, ...partial });

  const errors = {
    nome: touched.nome && data.nome.trim().length < 3 ? "Informe seu nome completo" : "",
    email: touched.email && !validateEmail(data.email) ? "Informe um email corporativo válido" : "",
    whatsapp: touched.whatsapp && !validatePhone(data.whatsapp) ? "Informe um WhatsApp válido com DDD" : "",
  };

  const isValid =
    data.nome.trim().length >= 3 &&
    validateEmail(data.email) &&
    validatePhone(data.whatsapp);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center space-y-3"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-glow-neon mb-2">
          <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
            Etapa 3 de 3 · Relatório Personalizado
          </span>
        </div>
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground leading-tight">
          Seu diagnóstico está pronto.
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-lg mx-auto">
          Para gerar seu diagnóstico financeiro completo da clínica e estancar a hemorragia,
          precisamos enviar o relatório personalizado.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="gradient-card rounded-xl p-5 sm:p-8 border border-glow-neon space-y-5"
      >
        {/* Nome */}
        <div className="space-y-2">
          <label className="text-xs sm:text-sm font-medium text-foreground uppercase tracking-widest">
            Nome Completo
          </label>
          <input
            type="text"
            placeholder="Dr. Ricardo Silva"
            value={data.nome}
            onChange={(e) => update({ nome: e.target.value })}
            onBlur={() => setTouched((t) => ({ ...t, nome: true }))}
            className={`w-full h-10 rounded-md border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring ${
              errors.nome ? "border-destructive" : "border-input"
            }`}
          />
          {errors.nome && (
            <p className="text-xs text-destructive font-medium">{errors.nome}</p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label className="text-xs sm:text-sm font-medium text-foreground uppercase tracking-widest">
            Email Corporativo
          </label>
          <input
            type="email"
            placeholder="ricardo@suaclinica.com.br"
            value={data.email}
            onChange={(e) => update({ email: e.target.value })}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            className={`w-full h-10 rounded-md border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring ${
              errors.email ? "border-destructive" : "border-input"
            }`}
          />
          {errors.email && (
            <p className="text-xs text-destructive font-medium">{errors.email}</p>
          )}
        </div>

        {/* WhatsApp */}
        <div className="space-y-2">
          <label className="text-xs sm:text-sm font-medium text-foreground uppercase tracking-widest">
            WhatsApp
          </label>
          <input
            type="tel"
            placeholder="(11) 99999-9999"
            value={data.whatsapp}
            onChange={(e) => update({ whatsapp: formatPhone(e.target.value) })}
            onBlur={() => setTouched((t) => ({ ...t, whatsapp: true }))}
            className={`w-full h-10 rounded-md border bg-background px-3 py-2 text-sm text-foreground font-mono placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring ${
              errors.whatsapp ? "border-destructive" : "border-input"
            }`}
          />
          {errors.whatsapp && (
            <p className="text-xs text-destructive font-medium">{errors.whatsapp}</p>
          )}
        </div>

        <p className="text-xs text-muted-foreground text-center">
          🔒 Seus dados estão protegidos e serão usados exclusivamente para enviar seu relatório.
        </p>
      </motion.div>

      <div className="flex gap-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onBack}
          className="flex-1 py-4 rounded-lg font-medium text-sm border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all font-mono"
        >
          ← Voltar
        </motion.button>
        <motion.button
          whileHover={isValid ? { scale: 1.02 } : {}}
          whileTap={isValid ? { scale: 0.98 } : {}}
          onClick={isValid ? onSubmit : undefined}
          className={`flex-[2] py-4 rounded-lg font-bold text-lg uppercase tracking-wider transition-all ${
            isValid
              ? "bg-primary text-primary-foreground glow-neon cursor-pointer"
              : "bg-secondary text-muted-foreground cursor-not-allowed"
          }`}
        >
          Acessar Relatório de Hemorragia
        </motion.button>
      </div>
    </motion.div>
  );
};

export default LeadCaptureForm;
