"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { ChapterContent } from "@/types";
import { Button } from "@/components/ui/Button";

export function ChapterIntro({ chapter, onEnter }: { chapter: ChapterContent; onEnter: () => void }) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[chapter.icon] ?? Icons.Star;

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6">
      <motion.div
        initial={{ scale: 0, rotate: -180, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 140, damping: 12 }}
        className="w-24 h-24 rounded-full flex items-center justify-center mb-6 border-2"
        style={{
          background: `radial-gradient(circle, ${chapter.colorAccent}33, transparent)`,
          borderColor: `${chapter.colorAccent}88`,
        }}
      >
        <Icon size={44} style={{ color: chapter.colorAccent }} />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-xs font-mono tracking-widest text-tt-parchment/40 mb-2"
      >
        {chapter.yearLabel}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="font-display text-3xl font-bold mb-3"
      >
        {chapter.title}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="font-story italic text-tt-parchment/70 max-w-sm mb-8"
      >
        &ldquo;{chapter.introNarration}&rdquo;
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Button size="lg" onClick={onEnter}>
          Step Through the Portal
        </Button>
      </motion.div>
    </div>
  );
}
