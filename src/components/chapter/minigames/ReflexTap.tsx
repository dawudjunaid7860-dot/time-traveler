"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, Target, X } from "lucide-react";

interface ReflexTapProps {
  title: string;
  instructions: string;
  roundsNeeded: number;
  colorAccent: string;
  onComplete: () => void;
}

// A marker sweeps left-to-right on a loop; tapping while it's inside the
// highlighted target zone scores a hit. Reach `roundsNeeded` hits to finish.
export function ReflexTap({ title, instructions, roundsNeeded, colorAccent, onComplete }: ReflexTapProps) {
  const [position, setPosition] = useState(0); // 0-100
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [feedback, setFeedback] = useState<"hit" | "miss" | null>(null);
  const rafRef = useRef<number | null>(null);
  const directionRef = useRef(1);
  const positionRef = useRef(0);

  const zoneStart = 40;
  const zoneEnd = 60;

  useEffect(() => {
    let last = performance.now();
    function tick(now: number) {
      const dt = now - last;
      last = now;
      const speed = 0.055; // percent per ms
      positionRef.current += directionRef.current * speed * dt;
      if (positionRef.current >= 100) {
        positionRef.current = 100;
        directionRef.current = -1;
      } else if (positionRef.current <= 0) {
        positionRef.current = 0;
        directionRef.current = 1;
      }
      setPosition(positionRef.current);
      rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  function handleTap() {
    if (hits >= roundsNeeded) return;
    const inZone = positionRef.current >= zoneStart && positionRef.current <= zoneEnd;
    if (inZone) {
      const nextHits = hits + 1;
      setHits(nextHits);
      setFeedback("hit");
      if (nextHits >= roundsNeeded) {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        setTimeout(onComplete, 700);
      }
    } else {
      setMisses((m) => m + 1);
      setFeedback("miss");
    }
    setTimeout(() => setFeedback(null), 300);
  }

  return (
    <div className="rounded-3xl bg-tt-indigo-light border border-white/10 p-6">
      <div className="flex items-center gap-2 mb-1">
        <Target size={20} style={{ color: colorAccent }} />
        <h3 className="font-display font-bold text-lg">{title}</h3>
      </div>
      <p className="text-sm text-tt-parchment/60 mb-5">{instructions}</p>

      <div className="flex items-center justify-center gap-4 mb-4 text-sm">
        <span className="flex items-center gap-1 text-tt-teal">
          <Check size={14} /> {hits} / {roundsNeeded}
        </span>
        <span className="flex items-center gap-1 text-tt-coral/70">
          <X size={14} /> {misses}
        </span>
      </div>

      <div className="relative h-10 rounded-full bg-tt-indigo overflow-hidden mb-6 border border-white/10">
        <div
          className="absolute top-0 bottom-0 bg-tt-teal/20 border-l border-r border-tt-teal/60"
          style={{ left: `${zoneStart}%`, width: `${zoneEnd - zoneStart}%` }}
        />
        <motion.div
          className="absolute top-0 bottom-0 w-2 rounded-full"
          style={{ left: `${position}%`, backgroundColor: colorAccent }}
        />
      </div>

      <div className="flex justify-center">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleTap}
          disabled={hits >= roundsNeeded}
          className="rounded-2xl px-8 py-3 font-display font-bold bg-tt-coral text-white shadow-[0_4px_0_0_rgba(185,28,28,0.9)] active:shadow-[0_1px_0_0_rgba(185,28,28,0.9)] active:translate-y-[3px] disabled:opacity-50"
        >
          Tap!
        </motion.button>
      </div>

      {feedback && (
        <p className={`text-center text-xs mt-2 ${feedback === "hit" ? "text-tt-teal" : "text-tt-coral"}`}>
          {feedback === "hit" ? "Nice timing!" : "Missed the zone — try again."}
        </p>
      )}
    </div>
  );
}
