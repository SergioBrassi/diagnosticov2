import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, AlertCircle } from "lucide-react";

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
  isSubmitting: boolean;
  submitError: string | null;
  honeypot: string;
  onHoneypotChange: (value: string) => void;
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

const LeadCaptureForm = ({
  data,
  onChange,
  onSubmit,
  onBack,
  isSubmitting,
  submitError,
  honeypot,
  onHoneypotChange,
}: LeadCaptureFormProps) => {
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
            disabled={isSubmitting}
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
            disabled={isSubmitting}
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
            disabled={isSubmitting}
            className={`w-full h-10 rounded-md border bg-background px-3 py-2 text-sm text-foreground font-mono placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring ${
              errors.whatsapp ? "border-destructive" : "border-input"
            }`}
          />
          {errors.whatsapp && (
            <p className="text-xs text-destructive font-medium">{errors.whatsapp}</p>
          )}
        </div>

        {/* Campo honeypot invisível para proteção contra envios automatizados */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="company-website">Website</label>
          <input
            id="company-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => onHoneypotChange(e.target.value)}
          />
        </div>

        {submitError && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-xs sm:text-sm text-destructive"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{submitError}</span>
          </div>
        )}

        <p className="text-xs text-muted-foreground text-center leading-relaxed">
          🔒 Os dados informados serão armazenados para gerar e enviar o seu diagnóstico e para viabilizar o contato e o agendamento informados.
        </p>
      </motion.div>

      <div className="flex gap-3">
        <motion.button
          type="button"
          disabled={isSubmitting}
          whileHover={!isSubmitting ? { scale: 1.02 } : {}}
          whileTap={!isSubmitting ? { scale: 0.98 } : {}}
          onClick={onBack}
          className="flex-1 py-4 rounded-lg font-medium text-sm border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all font-mono disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ← Voltar
        </motion.button>
        <motion.button
          type="button"
          disabled={!isValid || isSubmitting}
          whileHover={isValid && !isSubmitting ? { scale: 1.02 } : {}}
          whileTap={isValid && !isSubmitting ? { scale: 0.98 } : {}}
          onClick={isValid && !isSubmitting ? onSubmit : undefined}
          className={`flex-[2] py-4 rounded-lg font-bold text-lg uppercase tracking-wider transition-all inline-flex items-center justify-center gap-2 ${
            isValid && !isSubmitting
              ? "bg-primary text-primary-foreground glow-neon cursor-pointer"
              : "bg-secondary text-muted-foreground cursor-not-allowed"
          }`}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Salvando diagnóstico...
            </>
          ) : (
            "Acessar Relatório de Hemorragia"
          )}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default LeadCaptureForm;
