"use client";

import { cn } from "@/lib/utils";

const STAGES = ["Explore", "Learn", "Quiz", "Play", "Done"] as const;
export type Stage = (typeof STAGES)[number];

export function StageProgress({ current }: { current: Stage }) {
  const currentIndex = STAGES.indexOf(current);
  return (
    <div className="flex items-center gap-1.5 px-5">
      {STAGES.map((s, i) => (
        <div
          key={s}
          className={cn(
            "h-1.5 rounded-full flex-1 transition-colors",
            i <= currentIndex ? "bg-tt-teal" : "bg-white/10"
          )}
        />
      ))}
    </div>
  );
}
