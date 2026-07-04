"use client";

import { ChapterContent } from "@/types";
import { SequenceBuilder } from "@/components/chapter/minigames/SequenceBuilder";
import { MemoryMatch } from "@/components/chapter/minigames/MemoryMatch";
import { ReflexTap } from "@/components/chapter/minigames/ReflexTap";

interface MiniGameRouterProps {
  chapter: ChapterContent;
  onComplete: () => void;
}

// Single point of truth mapping a chapter's declared mini-game type to the
// component that plays it. Three mechanics cover all 50 chapters via
// re-skinning (title/instructions/items/color) rather than bespoke code per
// chapter — see README for the tradeoff this was chosen over.
export function MiniGameRouter({ chapter, onComplete }: MiniGameRouterProps) {
  const { miniGame, colorAccent } = chapter;

  if (miniGame.type === "sequence-builder" && miniGame.items) {
    return (
      <SequenceBuilder
        title={miniGame.title}
        instructions={miniGame.instructions}
        items={miniGame.items}
        colorAccent={colorAccent}
        onComplete={onComplete}
      />
    );
  }

  if (miniGame.type === "memory-match" && miniGame.items) {
    return (
      <MemoryMatch
        title={miniGame.title}
        instructions={miniGame.instructions}
        items={miniGame.items}
        colorAccent={colorAccent}
        onComplete={onComplete}
      />
    );
  }

  if (miniGame.type === "reflex-tap") {
    return (
      <ReflexTap
        title={miniGame.title}
        instructions={miniGame.instructions}
        roundsNeeded={miniGame.rounds ?? 3}
        colorAccent={colorAccent}
        onComplete={onComplete}
      />
    );
  }

  // Should not happen if content is authored correctly, but fail visibly
  // rather than silently rendering nothing.
  return (
    <div className="rounded-3xl bg-tt-coral/10 border border-tt-coral/30 p-6 text-sm text-tt-coral">
      Mini-game misconfigured: unknown type &ldquo;{miniGame.type}&rdquo; or missing items for chapter &ldquo;{chapter.id}&rdquo;.
    </div>
  );
}
