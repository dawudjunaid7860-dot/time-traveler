"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, Lock } from "lucide-react";
import * as Icons from "lucide-react";
import { StarField } from "@/components/ui/StarField";
import { ParchmentCard } from "@/components/ui/Card";
import { usePlayerStore } from "@/store/usePlayerStore";
import { CHAPTER_CONTENT } from "@/data/chapters";
import { Artifact } from "@/types";
import { cn } from "@/lib/utils";

const RARITY_STYLES: Record<Artifact["rarity"], string> = {
  common: "border-tt-parchment-dark",
  rare: "border-tt-teal",
  legendary: "border-tt-gold",
};

export default function BackpackPage() {
  const router = useRouter();
  const { profile, hasHydrated, hydrate } = usePlayerStore();
  const [selected, setSelected] = useState<Artifact | null>(null);

  useEffect(() => {
    if (!hasHydrated) hydrate();
  }, [hasHydrated, hydrate]);

  useEffect(() => {
    if (hasHydrated && !profile) router.replace("/onboarding");
  }, [hasHydrated, profile, router]);

  if (!profile) return null;

  const allArtifacts = Object.values(CHAPTER_CONTENT).map((c) => c.artifact);
  const collectedIds = new Set(profile.artifacts);

  return (
    <StarField>
      <div className="min-h-screen pb-12">
        <header className="flex items-center gap-3 px-5 py-4">
          <Link href="/home" className="p-2 -ml-2 rounded-xl hover:bg-white/5">
            <ChevronLeft size={22} />
          </Link>
          <div>
            <h1 className="font-display text-xl font-bold">Backpack</h1>
            <p className="text-xs text-tt-parchment/50">
              {collectedIds.size} / {allArtifacts.length} artifacts collected
            </p>
          </div>
        </header>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 px-5">
          {allArtifacts.map((artifact) => {
            const collected = collectedIds.has(artifact.id);
            const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[artifact.icon] ?? Icons.Package;
            return (
              <motion.button
                key={artifact.id}
                whileTap={collected ? { scale: 0.96 } : undefined}
                onClick={() => collected && setSelected(artifact)}
                disabled={!collected}
                className={cn(
                  "rounded-2xl border-2 p-4 flex flex-col items-center gap-2 bg-tt-indigo-light",
                  collected ? RARITY_STYLES[artifact.rarity] : "border-white/5 opacity-50"
                )}
              >
                <div className="w-12 h-12 rounded-xl bg-tt-indigo-lighter flex items-center justify-center">
                  {collected ? <Icon size={22} className="text-tt-gold" /> : <Lock size={18} className="text-tt-parchment/30" />}
                </div>
                <p className="text-xs font-medium text-center leading-tight">
                  {collected ? artifact.name : "???"}
                </p>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
              onClick={() => setSelected(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-sm"
              >
                <ParchmentCard className="p-6 text-center">
                  <h3 className="font-story font-bold text-xl mb-1">{selected.name}</h3>
                  <p className="text-xs uppercase tracking-wide text-tt-ink/40 mb-4">
                    {selected.rarity} artifact
                  </p>
                  <p className="text-sm leading-relaxed">{selected.description}</p>
                </ParchmentCard>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </StarField>
  );
}
