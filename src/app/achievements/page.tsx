"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Check, Lock } from "lucide-react";
import { StarField } from "@/components/ui/StarField";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { usePlayerStore } from "@/store/usePlayerStore";
import { cn } from "@/lib/utils";

export default function AchievementsPage() {
  const router = useRouter();
  const { profile, hasHydrated, hydrate } = usePlayerStore();

  useEffect(() => {
    if (!hasHydrated) hydrate();
  }, [hasHydrated, hydrate]);

  useEffect(() => {
    if (hasHydrated && !profile) router.replace("/onboarding");
  }, [hasHydrated, profile, router]);

  if (!profile) return null;

  const completedChapters = Object.values(profile.chapterProgress).filter(
    (p) => p.status === "completed"
  ).length;

  const achievements = [
    { id: "first-step", label: "First Steps", desc: "Complete your first chapter", done: completedChapters >= 1 },
    { id: "collector", label: "Collector", desc: "Collect 3 artifacts", done: profile.artifacts.length >= 3 },
    { id: "quiz-ace", label: "Quiz Ace", desc: "Score 100% on a quiz", done: Object.values(profile.chapterProgress).some((p) => p.quizScore === 100) },
    { id: "streak-3", label: "On a Roll", desc: "Reach a 3-day streak", done: profile.streakDays >= 3 },
    { id: "streak-7", label: "Dedicated", desc: "Reach a 7-day streak", done: profile.streakDays >= 7 },
    { id: "historian", label: "Historian", desc: "Complete 5 chapters", done: completedChapters >= 5 },
  ];

  return (
    <StarField>
      <div className="min-h-screen pb-12">
        <PageHeader title="Achievements" subtitle={`${achievements.filter((a) => a.done).length} / ${achievements.length} unlocked`} />
        <div className="px-5 space-y-3">
          {achievements.map((a) => (
            <Card
              key={a.id}
              className={cn("p-4 flex items-center gap-4", a.done ? "border-tt-teal/40" : "opacity-60")}
            >
              <div
                className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                  a.done ? "bg-tt-teal/20" : "bg-white/5"
                )}
              >
                {a.done ? <Check size={18} className="text-tt-teal" /> : <Lock size={16} className="text-tt-parchment/30" />}
              </div>
              <div>
                <p className="text-sm font-semibold">{a.label}</p>
                <p className="text-[11px] text-tt-parchment/50">{a.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </StarField>
  );
}
