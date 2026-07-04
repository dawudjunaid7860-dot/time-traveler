"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket, Zap } from "lucide-react";
import { ChapterMeta } from "@/types";
import { cn } from "@/lib/utils";

interface TimeMachineDialProps {
  currentChapter: ChapterMeta;
  onTravel: () => void;
  isTraveling: boolean;
}

export function TimeMachineDial({ currentChapter, onTravel, isTraveling }: TimeMachineDialProps) {
  const [leverPulled, setLeverPulled] = useState(false);

  function handlePull() {
    if (isTraveling || leverPulled) return;
    setLeverPulled(true);
    onTravel();
    setTimeout(() => setLeverPulled(false), 2200);
  }

  return (
    <div className="relative flex flex-col items-center py-8">
      {/* Outer ring with rotating gears effect */}
      <div className="relative w-64 h-64 sm:w-80 sm:h-80">
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-tt-teal/30"
          animate={isTraveling ? { rotate: 360 } : { rotate: 0 }}
          transition={isTraveling ? { duration: 1.2, repeat: Infinity, ease: "linear" } : {}}
          style={{
            borderStyle: "dashed",
          }}
        />
        <motion.div
          className="absolute inset-4 rounded-full border-2 border-tt-gold/30"
          animate={isTraveling ? { rotate: -360 } : { rotate: 0 }}
          transition={isTraveling ? { duration: 1.8, repeat: Infinity, ease: "linear" } : {}}
        />

        {/* Center console */}
        <div className="absolute inset-8 rounded-full bg-gradient-to-b from-tt-indigo-lighter to-tt-indigo flex flex-col items-center justify-center border border-white/10 shadow-2xl">
          <AnimatePresence mode="wait">
            {isTraveling ? (
              <motion.div
                key="traveling"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.5 }}
                className="flex flex-col items-center"
              >
                <motion.div
                  animate={{ y: [-6, 6, -6] }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Rocket size={40} className="text-tt-teal" />
                </motion.div>
                <p className="font-mono text-xs text-tt-teal mt-2 tracking-widest">
                  TRAVELING...
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center px-4 text-center"
              >
                <p className="font-mono text-[10px] text-tt-parchment/40 tracking-widest mb-1">
                  NEXT DESTINATION
                </p>
                <p className="font-display font-bold text-lg sm:text-xl">
                  {currentChapter.title}
                </p>
                <p className="text-xs text-tt-parchment/50 mt-1">
                  {currentChapter.yearLabel}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Particle burst on travel */}
        <AnimatePresence>
          {isTraveling && (
            <>
              {Array.from({ length: 12 }).map((_, i) => {
                const angle = (i / 12) * Math.PI * 2;
                return (
                  <motion.div
                    key={i}
                    className="absolute left-1/2 top-1/2 w-1.5 h-1.5 rounded-full bg-tt-teal-glow"
                    initial={{ x: 0, y: 0, opacity: 1 }}
                    animate={{
                      x: Math.cos(angle) * 160,
                      y: Math.sin(angle) * 160,
                      opacity: 0,
                    }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                );
              })}
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Lever */}
      <motion.button
        onClick={handlePull}
        disabled={isTraveling}
        whileTap={{ scale: 0.95 }}
        className={cn(
          "mt-6 flex items-center gap-2 rounded-2xl px-6 py-3 font-display font-bold",
          "bg-tt-coral text-white shadow-[0_4px_0_0_rgba(185,28,28,0.9)]",
          "active:shadow-[0_1px_0_0_rgba(185,28,28,0.9)] active:translate-y-[3px]",
          "disabled:opacity-50 disabled:cursor-not-allowed"
        )}
      >
        <motion.div
          animate={leverPulled ? { rotate: -35 } : { rotate: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
        >
          <Zap size={20} />
        </motion.div>
        Pull the Lever
      </motion.button>
    </div>
  );
}
