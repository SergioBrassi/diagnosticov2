import { useState } from "react";
import { motion } from "framer-motion";

interface InputSliderProps {
  label: string;
  sublabel: string;
  value: number;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
  onChange: (val: number) => void;
}

const InputSlider = ({ label, sublabel, value, min, max, step, prefix = "", suffix = "", onChange }: InputSliderProps) => {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="gradient-card rounded-lg p-4 md:p-6 border border-glow-neon"
    >
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 mb-2">
        <label className="text-xs sm:text-sm font-medium text-foreground uppercase tracking-widest">{label}</label>
        <span className="font-mono text-xl sm:text-2xl font-bold text-neon text-glow-neon">
          {prefix}{value.toLocaleString("pt-BR")}{suffix}
        </span>
      </div>
      <p className="text-xs text-muted-foreground mb-4">{sublabel}</p>
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-2 rounded-full appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, hsl(174, 62%, 55%) 0%, hsl(174, 62%, 55%) ${percentage}%, hsl(222, 30%, 18%) ${percentage}%, hsl(222, 30%, 18%) 100%)`,
          }}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-xs text-muted-foreground font-mono">{prefix}{min.toLocaleString("pt-BR")}{suffix}</span>
        <span className="text-xs text-muted-foreground font-mono">{prefix}{max.toLocaleString("pt-BR")}{suffix}</span>
      </div>

      <style>{`
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: hsl(174, 62%, 55%);
          box-shadow: 0 0 12px hsl(174, 62%, 55%, 0.6), 0 0 30px hsl(174, 62%, 55%, 0.2);
          cursor: pointer;
          border: 2px solid hsl(222, 47%, 5%);
        }
        input[type="range"]::-moz-range-thumb {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: hsl(174, 62%, 55%);
          box-shadow: 0 0 12px hsl(174, 62%, 55%, 0.6), 0 0 30px hsl(174, 62%, 55%, 0.2);
          cursor: pointer;
          border: 2px solid hsl(222, 47%, 5%);
        }
      `}</style>
    </motion.div>
  );
};

export default InputSlider;
