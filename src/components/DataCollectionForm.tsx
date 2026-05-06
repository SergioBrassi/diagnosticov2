import { motion } from "framer-motion";
import InputSlider from "./InputSlider";
import { BRAZILIAN_STATES, SPECIALTIES, SCHEDULING_CHANNELS, NO_SHOW_RANGES } from "@/data/brazilianStates";

export interface CollectionData {
  nomeClinica: string;
  especialidade: string;
  unidades: number;
  estado: string;
  cidade: string;
  consultasMensais: number;
  noShowIndex: number;
  canais: string[];
  staffAgendamento: number;
}

interface DataCollectionFormProps {
  data: CollectionData;
  onChange: (data: CollectionData) => void;
  onNext: () => void;
  onBack: () => void;
}

const DataCollectionForm = ({ data, onChange, onNext, onBack }: DataCollectionFormProps) => {
  const update = (partial: Partial<CollectionData>) => onChange({ ...data, ...partial });

  const toggleCanal = (canal: string) => {
    const next = data.canais.includes(canal)
      ? data.canais.filter((c) => c !== canal)
      : [...data.canais, canal];
    update({ canais: next });
  };

  const isValid =
    data.nomeClinica.trim() !== "" &&
    data.especialidade !== "" &&
    data.estado !== "" &&
    data.cidade.trim() !== "" &&
    data.consultasMensais > 0 &&
    data.canais.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-5"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-center mb-2"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-glow-neon mb-4">
          <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
            Etapa 2 de 3 · Dados Operacionais
          </span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-lg mx-auto">
          Precisamos de mais alguns dados para gerar um diagnóstico financeiro preciso e personalizado para sua clínica.
        </p>
      </motion.div>

      {/* Nome da Clínica */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.12 }}
        className="gradient-card rounded-lg p-4 md:p-6 border border-glow-neon space-y-2"
      >
        <label className="text-xs sm:text-sm font-medium text-foreground uppercase tracking-widest">
          Qual o nome da sua clínica?
        </label>
        <input
          type="text"
          placeholder="Ex: Clínica Saúde Total"
          value={data.nomeClinica}
          onChange={(e) => update({ nomeClinica: e.target.value })}
          className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </motion.div>

      {/* Especialidade */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.15 }}
        className="gradient-card rounded-lg p-4 md:p-6 border border-glow-neon space-y-2"
      >
        <label className="text-xs sm:text-sm font-medium text-foreground uppercase tracking-widest">
          Qual a Especialidade Principal da Clínica?
        </label>
        <select
          value={data.especialidade}
          onChange={(e) => update({ especialidade: e.target.value })}
          className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="">Selecione...</option>
          {SPECIALTIES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </motion.div>

      {/* Unidades - Slider */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <InputSlider
          label="Quantas unidades sua clínica possui?"
          sublabel="Total de unidades/filiais em operação na sua rede"
          value={data.unidades}
          min={1}
          max={20}
          step={1}
          onChange={(v) => update({ unidades: v })}
        />
      </motion.div>

      {/* Estado + Cidade */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.25 }}
        className="gradient-card rounded-lg p-4 md:p-6 border border-glow-neon space-y-3"
      >
        <label className="text-xs sm:text-sm font-medium text-foreground uppercase tracking-widest">
          Cidade/Estado de Operação Principal
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <select
            value={data.estado}
            onChange={(e) => update({ estado: e.target.value })}
            className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="">Estado (UF)</option>
            {BRAZILIAN_STATES.map((s) => (
              <option key={s.uf} value={s.uf}>{s.uf} – {s.name}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Cidade"
            value={data.cidade}
            onChange={(e) => update({ cidade: e.target.value })}
            className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </motion.div>

      {/* Consultas Mensais */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        className="gradient-card rounded-lg p-4 md:p-6 border border-glow-neon space-y-2"
      >
        <label className="text-xs sm:text-sm font-medium text-foreground uppercase tracking-widest">
          Quantas consultas sua clínica realiza por mês (total)?
        </label>
        <p className="text-xs text-muted-foreground">Total de atendimentos mensais em todas as unidades</p>
        <input
          type="number"
          min={0}
          value={data.consultasMensais || ""}
          onChange={(e) => update({ consultasMensais: Math.max(0, Number(e.target.value)) })}
          placeholder="Ex: 500"
          className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground font-mono placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </motion.div>

      {/* No-Show Rate Slider */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.35 }}
        className="gradient-card rounded-lg p-4 md:p-6 border border-glow-neon space-y-3"
      >
        <label className="text-xs sm:text-sm font-medium text-foreground uppercase tracking-widest">
          Qual a taxa média de faltas (No-Show) na sua clínica?
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {NO_SHOW_RANGES.map((range, i) => (
            <button
              key={i}
              onClick={() => update({ noShowIndex: i })}
              className={`py-3 px-2 rounded-lg border text-sm font-mono transition-all ${
                data.noShowIndex === i
                  ? "border-primary bg-primary/20 text-neon glow-neon"
                  : "border-border text-muted-foreground hover:border-primary/50"
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Canais de Agendamento */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        className="gradient-card rounded-lg p-4 md:p-6 border border-glow-neon space-y-3"
      >
        <label className="text-xs sm:text-sm font-medium text-foreground uppercase tracking-widest">
          Como os pacientes agendam consultas hoje?
        </label>
        <p className="text-xs text-muted-foreground">Selecione todos os canais utilizados</p>
        <div className="flex flex-wrap gap-2">
          {SCHEDULING_CHANNELS.map((canal) => (
            <button
              key={canal}
              onClick={() => toggleCanal(canal)}
              className={`px-4 py-2 rounded-lg border text-sm transition-all ${
                data.canais.includes(canal)
                  ? "border-primary bg-primary/20 text-neon"
                  : "border-border text-muted-foreground hover:border-primary/50"
              }`}
            >
              {canal}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Staff de Agendamento */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.45 }}
      >
        <InputSlider
          label="Funcionários de Agendamento"
          sublabel="Quantas pessoas trabalham diretamente no agendamento?"
          value={data.staffAgendamento}
          min={0}
          max={50}
          step={1}
          onChange={(v) => update({ staffAgendamento: v })}
        />
      </motion.div>

      {/* Buttons */}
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
          onClick={isValid ? onNext : undefined}
          className={`flex-[2] py-4 rounded-lg font-bold text-lg uppercase tracking-wider transition-all ${
            isValid
              ? "bg-primary text-primary-foreground glow-neon cursor-pointer"
              : "bg-secondary text-muted-foreground cursor-not-allowed"
          }`}
        >
          Continuar →
        </motion.button>
      </div>
    </motion.div>
  );
};

export default DataCollectionForm;
