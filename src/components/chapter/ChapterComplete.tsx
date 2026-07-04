"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import * as Icons from "lucide-react";
import { Sparkles, Coins, Award } from "lucide-react";
import { ChapterContent } from "@/types";
import { Button } from "@/components/ui/Button";
import { ParchmentCard } from "@/components/ui/Card";

interface ChapterCompleteProps {
  chapter: ChapterContent;
  quizScore: number;
  onContinue: () => void;
}

export function ChapterComplete({ chapter, quizScore, onContinue }: ChapterCompleteProps) {
  const ArtifactIcon = (Icons as unknown as Record<string, Icons.LucideIcon>)[chapter.artifact.icon] ?? Icons.Star;
  const BadgeIcon = (Icons as unknown as Record<string, Icons.LucideIcon>)[chapter.badge.icon] ?? Icons.Award;

  useEffect(() => {
    const colors = [chapter.colorAccent, "#2DD4BF", "#F0B429"];
    confetti({ particleCount: 120, spread: 90, origin: { y: 0.4 }, colors });
    const t = setTimeout(() => {
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.3, x: 0.2 }, colors });
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.3, x: 0.8 }, colors });
    }, 300);
    return () => clearTimeout(t);
  }, [chapter.colorAccent]);

  return (
    <div className="flex flex-col items-center text-center px-4 py-8">
      <motion.div
        initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 14 }}
        className="w-20 h-20 rounded-full bg-tt-teal/20 border-2 border-tt-teal flex items-center justify-center mb-4"
      >
        <Sparkles size={36} className="text-tt-teal" />
      </motion.div>

      <h2 className="font-display text-2xl font-bold mb-1">Timeline Restored!</h2>
      <p className="text-tt-parchment/60 text-sm mb-6">
        {chapter.title} has been repaired. History is safe — for now.
      </p>

      <div className="grid grid-cols-2 gap-3 w-full max-w-sm mb-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl bg-tt-indigo-light border border-white/10 p-4 flex flex-col items-center"
        >
          <Sparkles className="text-tt-teal mb-1" size={22} />
          <p className="font-mono font-bold text-lg">+{chapter.xpTotal}</p>
          <p className="text-xs text-tt-parchment/50">Completion Bonus XP</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl bg-tt-indigo-light border border-white/10 p-4 flex flex-col items-center"
        >
          <Coins className="text-tt-gold mb-1" size={22} />
          <p className="font-mono font-bold text-lg">+{chapter.coinTotal}</p>
          <p className="text-xs text-tt-parchment/50">Completion Bonus Coins</p>
        </motion.div>
      </div>

      <p className="text-[11px] text-tt-parchment/40 -mt-3 mb-6">
        Plus whatever you already earned exploring, learning, and quizzing this chapter.
      </p>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="w-full max-w-sm"
      >
        <ParchmentCard className="p-4 flex items-center gap-4 mb-3">
          <div className="w-12 h-12 rounded-xl bg-tt-gold/20 flex items-center justify-center shrink-0">
            <ArtifactIcon size={24} className="text-tt-ink" />
          </div>
          <div className="text-left">
            <p className="font-story font-bold text-sm">{chapter.artifact.name}</p>
            <p className="text-xs text-tt-ink/60">Added to your Backpack</p>
          </div>
        </ParchmentCard>
        <ParchmentCard className="p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-tt-teal/20 flex items-center justify-center shrink-0">
            <BadgeIcon size={24} className="text-tt-ink" />
          </div>
          <div className="text-left">
            <p className="font-story font-bold text-sm">{chapter.badge.name}</p>
            <p className="text-xs text-tt-ink/60">New badge earned</p>
          </div>
        </ParchmentCard>
      </motion.div>

      <p className="text-xs text-tt-parchment/40 mt-6 mb-2">
        Quiz score: <span className="text-tt-parchment/70 font-semibold">{quizScore}%</span>
      </p>

      <Button variant="gold" size="lg" onClick={onContinue} className="w-full max-w-sm">
        <Award size={18} /> Return to Time Machine
      </Button>
    </div>
  );
}
