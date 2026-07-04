"use client";

import { LucideIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface StatPillProps {
  icon: LucideIcon;
  value: number | string;
  label?: string;
  colorClass?: string;
  animateKey?: string | number;
}

export function StatPill({ icon: Icon, value, label, colorClass = "text-tt-gold", animateKey }: StatPillProps) {
  return (
    <div className="flex items-center gap-1.5 rounded-full bg-tt-indigo-lighter/80 border border-white/10 px-3 py-1.5">
      <Icon size={16} className={colorClass} />
      <AnimatePresence mode="popLayout">
        <motion.span
          key={animateKey ?? value}
          initial={{ y: -8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 8, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="font-mono text-sm font-semibold tabular-nums"
        >
          {value}
        </motion.span>
      </AnimatePresence>
      {label && <span className="text-xs text-tt-parchment/60">{label}</span>}
    </div>
  );
}
