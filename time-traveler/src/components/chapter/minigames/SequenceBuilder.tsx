"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GripVertical, Check, Layers } from "lucide-react";
import { MiniGameItem } from "@/types";
import { cn } from "@/lib/utils";

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface SequenceBuilderProps {
  title: string;
  instructions: string;
  items: MiniGameItem[]; // each needs `order` ascending from 1
  colorAccent: string;
  onComplete: () => void;
}

export function SequenceBuilder({ title, instructions, items, colorAccent, onComplete }: SequenceBuilderProps) {
  const sorted = [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const [pool, setPool] = useState(() => shuffle(items));
  const [placed, setPlaced] = useState<MiniGameItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  function placeItem(item: MiniGameItem) {
    const expectedOrder = sorted[placed.length]?.order;
    if (item.order !== expectedOrder) {
      setError("Not yet — try the next step in order.");
      setTimeout(() => setError(null), 1300);
      return;
    }
    const nextPlaced = [...placed, item];
    setPlaced(nextPlaced);
    setPool((p) => p.filter((b) => b.id !== item.id));
    if (nextPlaced.length === items.length) {
      setDone(true);
      setTimeout(onComplete, 1100);
    }
  }

  return (
    <div className="rounded-3xl bg-tt-indigo-light border border-white/10 p-6">
      <div className="flex items-center gap-2 mb-1">
        <Layers size={20} style={{ color: colorAccent }} />
        <h3 className="font-display font-bold text-lg">{title}</h3>
      </div>
      <p className="text-sm text-tt-parchment/60 mb-5">{instructions}</p>

      <div className="flex flex-col items-center justify-end gap-1 min-h-[10rem] mb-6">
        <AnimatePresence>
          {placed.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: -24, scale: 0.6 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 16 }}
              style={{ width: `${100 - i * 14}%`, backgroundColor: `${colorAccent}33`, borderColor: colorAccent }}
              className="max-w-xs rounded-md border-2 px-3 py-2 text-xs font-medium text-center text-tt-parchment"
            >
              {item.label}
            </motion.div>
          ))}
        </AnimatePresence>
        {done && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-tt-teal text-sm font-semibold flex items-center gap-1 mt-2"
          >
            <Check size={16} /> Complete!
          </motion.p>
        )}
      </div>

      {error && (
        <p className="text-center text-xs text-tt-coral mb-3">{error}</p>
      )}

      {!done && (
        <div className="flex flex-wrap gap-2 justify-center">
          {pool.map((item) => (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => placeItem(item)}
              className={cn(
                "flex items-center gap-2 rounded-xl bg-tt-parchment text-tt-ink px-3 py-2 text-xs font-medium shadow"
              )}
            >
              <GripVertical size={14} className="text-tt-ink/30" />
              {item.label}
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
}
