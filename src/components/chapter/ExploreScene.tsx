"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as Icons from "lucide-react";
import { Check } from "lucide-react";
import { ChapterContent, HotspotObject } from "@/types";
import { Button } from "@/components/ui/Button";
import { ParchmentCard } from "@/components/ui/Card";

interface ExploreSceneProps {
  chapter: ChapterContent;
  foundHotspots: string[];
  onHotspotFound: (hotspotId: string, xp: number) => void;
  onContinue: () => void;
}

export function ExploreScene({ chapter, foundHotspots, onHotspotFound, onContinue }: ExploreSceneProps) {
  const [active, setActive] = useState<HotspotObject | null>(null);
  const allFound = foundHotspots.length >= chapter.hotspots.length;

  function handleClickHotspot(h: HotspotObject) {
    setActive(h);
    if (!foundHotspots.includes(h.id)) {
      onHotspotFound(h.id, h.xpReward);
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div
        className="relative flex-1 min-h-[360px] rounded-3xl overflow-hidden border border-white/10"
        style={{
          background: `linear-gradient(180deg, ${chapter.colorAccent}22, ${chapter.colorAccent}05 60%, transparent), var(--tt-indigo-light)`,
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-10 text-[10rem]">
          <Icons.Landmark />
        </div>

        {chapter.hotspots.map((h) => {
          const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[h.icon] ?? Icons.Star;
          const found = foundHotspots.includes(h.id);
          return (
            <motion.button
              key={h.id}
              onClick={() => handleClickHotspot(h)}
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 group"
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className={`relative w-12 h-12 rounded-full flex items-center justify-center border-2 shadow-lg ${
                  found ? "bg-tt-teal/90 border-tt-teal" : "bg-tt-gold/90 border-tt-gold"
                }`}
              >
                <Icon size={20} className="text-tt-void" />
                {found && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-tt-indigo border border-tt-teal flex items-center justify-center">
                    <Check size={10} className="text-tt-teal" />
                  </div>
                )}
                {!found && (
                  <span className="absolute inset-0 rounded-full bg-tt-gold animate-ping opacity-40" />
                )}
              </motion.div>
              <span className="absolute top-full mt-1 left-1/2 -translate-x-1/2 text-[10px] font-medium text-tt-parchment/80 whitespace-nowrap bg-tt-void/70 px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                {h.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="flex items-center justify-between mt-3 px-1">
        <p className="text-xs text-tt-parchment/50">
          {foundHotspots.length} / {chapter.hotspots.length} discovered
        </p>
        <Button variant="ghost" size="sm" onClick={onContinue} disabled={!allFound}>
          {allFound ? "Continue to Lessons" : "Find everything first"}
        </Button>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 p-4"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm"
            >
              <ParchmentCard className="p-5">
                <h3 className="font-story font-bold text-lg mb-2">{active.factTitle}</h3>
                <p className="text-sm leading-relaxed mb-4">{active.factBody}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-tt-gold bg-tt-gold/10 px-2 py-1 rounded-full">
                    +{active.xpReward} XP
                  </span>
                  <Button size="sm" onClick={() => setActive(null)}>
                    Got it
                  </Button>
                </div>
              </ParchmentCard>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
