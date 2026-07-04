"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { HudHeader } from "@/components/home/HudHeader";
import { TimeMachineDial } from "@/components/timemachine/TimeMachineDial";
import { NavGrid } from "@/components/home/NavGrid";
import { StarField } from "@/components/ui/StarField";
import { usePlayerStore } from "@/store/usePlayerStore";
import { getChapterMeta } from "@/data/timeline";

export default function HomePage() {
  const router = useRouter();
  const { profile, hasHydrated, hydrate, touchStreak } = usePlayerStore();
  const [isTraveling, setIsTraveling] = useState(false);

  useEffect(() => {
    if (!hasHydrated) hydrate();
  }, [hasHydrated, hydrate]);

  useEffect(() => {
    if (hasHydrated && !profile) {
      router.replace("/onboarding");
    } else if (profile) {
      touchStreak();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasHydrated, profile]);

  if (!profile) {
    return (
      <StarField>
        <div className="min-h-screen flex items-center justify-center text-tt-parchment/50">
          Loading your timeline...
        </div>
      </StarField>
    );
  }

  const currentChapter = getChapterMeta(profile.currentChapterId);
  if (!currentChapter) return null;

  function handleTravel() {
    setIsTraveling(true);
    setTimeout(() => {
      setIsTraveling(false);
      router.push(`/chapter/${currentChapter!.id}`);
    }, 1800);
  }

  return (
    <StarField>
      <div className="min-h-screen flex flex-col pb-8">
        <HudHeader profile={profile} />
        <TimeMachineDial
          currentChapter={currentChapter}
          onTravel={handleTravel}
          isTraveling={isTraveling}
        />
        <div className="mt-4">
          <NavGrid />
        </div>
      </div>
    </StarField>
  );
}
