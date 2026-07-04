"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { StarField } from "@/components/ui/StarField";
import { ChapterNode } from "@/components/timeline/ChapterNode";
import { TIMELINE, ERAS } from "@/data/timeline";
import { usePlayerStore } from "@/store/usePlayerStore";
import { ChapterMeta } from "@/types";

export default function TimelinePage() {
  const router = useRouter();
  const { profile, hasHydrated, hydrate } = usePlayerStore();

  useEffect(() => {
    if (!hasHydrated) hydrate();
  }, [hasHydrated, hydrate]);

  useEffect(() => {
    if (hasHydrated && !profile) router.replace("/onboarding");
  }, [hasHydrated, profile, router]);

  if (!profile) return null;

  // Merge live progress + unlock state onto the static chapter metadata.
  const resolvedChapters: ChapterMeta[] = TIMELINE.map((c) => {
    const progress = profile.chapterProgress[c.id];
    let status = c.status;
    if (progress?.status === "completed") status = "completed";
    else if (c.id === profile.currentChapterId) status = "unlocked";
    else if (progress) status = "in-progress";
    return { ...c, status };
  });

  return (
    <StarField>
      <div className="min-h-screen pb-12">
        <header className="flex items-center gap-3 px-5 py-4">
          <Link href="/home" className="p-2 -ml-2 rounded-xl hover:bg-white/5">
            <ChevronLeft size={22} />
          </Link>
          <div>
            <h1 className="font-display text-xl font-bold">The Timeline</h1>
            <p className="text-xs text-tt-parchment/50">
              50 chapters. Every one you complete repairs history.
            </p>
          </div>
        </header>

        <div className="space-y-8 mt-2">
          {ERAS.map((era) => (
            <section key={era}>
              <h2 className="px-5 text-xs font-mono tracking-widest text-tt-parchment/40 mb-3 uppercase">
                {era}
              </h2>
              <div className="flex gap-4 overflow-x-auto px-5 pb-2 scrollbar-hide">
                {resolvedChapters
                  .filter((c) => c.era === era)
                  .map((c) => (
                    <ChapterNode key={c.id} chapter={c} index={c.index} />
                  ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </StarField>
  );
}
