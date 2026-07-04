"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GripVertical, Check, Pyramid } from "lucide-react";
import { cn } from "@/lib/utils";

const BLOCKS = [
  { id: "b1", size: 5, label: "Massive Foundation Block" },
  { id: "b2", size: 4, label: "Large Base Block" },
  { id: "b3", size: 3, label: "Mid-Tier Block" },
  { id: "b4", size: 2, label: "Upper Block" },
  { id: "b5", size: 1, label: "Golden Capstone" },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function PyramidBuilder({ onComplete }: { onComplete: () => void }) {
  const [pool, setPool] = useState(() => shuffle(BLOCKS));
  const [placed, setPlaced] = useState<typeof BLOCKS>([]);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  function placeBlock(block: (typeof BLOCKS)[number]) {
    const expectedSize = 5 - placed.length;
    if (block.size !== expectedSize) {
      setError(`Not yet — place the next-largest block first.`);
      setTimeout(() => setError(null), 1400);
      return;
    }
    const nextPlaced = [...placed, block];
    setPlaced(nextPlaced);
    setPool((p) => p.filter((b) => b.id !== block.id));
    if (nextPlaced.length === BLOCKS.length) {
      setDone(true);
      setTimeout(onComplete, 1200);
    }
  }

  return (
    <div className="rounded-3xl bg-tt-indigo-light border border-white/10 p-6">
      <div className="flex items-center gap-2 mb-1">
        <Pyramid className="text-tt-gold" size={20} />
        <h3 className="font-display font-bold text-lg">Build the Great Pyramid</h3>
      </div>
      <p className="text-sm text-tt-parchment/60 mb-5">
        Tap blocks largest to smallest to stack the pyramid correctly.
      </p>

      {/* Build zone */}
      <div className="flex flex-col items-center justify-end gap-1 h-48 mb-6">
        <AnimatePresence>
          {placed.map((b, i) => (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, y: -30, scale: 0.5 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              style={{ width: `${b.size * 20 + 30}%` }}
              className={cn(
                "h-8 rounded-md border-2",
                i === placed.length - 1 && b.size === 1
                  ? "bg-tt-gold border-tt-gold-glow"
                  : "bg-gradient-to-b from-tt-parchment-dark to-tt-parchment border-tt-parchment-dark"
              )}
            />
          ))}
        </AnimatePresence>
        {done && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-tt-teal text-sm font-semibold flex items-center gap-1 mt-2"
          >
            <Check size={16} /> Pyramid complete!
          </motion.p>
        )}
      </div>

      {error && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-xs text-tt-coral mb-3"
        >
          {error}
        </motion.p>
      )}

      {/* Block pool */}
      {!done && (
        <div className="flex flex-wrap gap-2 justify-center">
          {pool.map((b) => (
            <motion.button
              key={b.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => placeBlock(b)}
              className="flex items-center gap-2 rounded-xl bg-tt-parchment text-tt-ink px-3 py-2 text-xs font-medium shadow"
            >
              <GripVertical size={14} className="text-tt-ink/30" />
              {b.label}
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
}
