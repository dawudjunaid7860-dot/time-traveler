"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { StarField } from "@/components/ui/StarField";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { usePlayerStore } from "@/store/usePlayerStore";
import { getChapterMeta } from "@/data/timeline";

export default function ParentsPage() {
  const router = useRouter();
  const { profile, hasHydrated, hydrate } = usePlayerStore();

  useEffect(() => {
    if (!hasHydrated) hydrate();
  }, [hasHydrated, hydrate]);

  useEffect(() => {
    if (hasHydrated && !profile) router.replace("/onboarding");
  }, [hasHydrated, profile, router]);

  if (!profile) return null;

  const completed = Object.values(profile.chapterProgress).filter((p) => p.status === "completed");
  const avgQuizScore =
    completed.length > 0
      ? Math.round(
          completed.reduce((sum, p) => sum + (p.quizScore ?? 0), 0) / completed.length
        )
      : null;

  return (
    <StarField>
      <div className="min-h-screen pb-12">
        <PageHeader title="Parent Dashboard" subtitle={`${profile.displayName} — Grade ${profile.grade ?? "—"}`} />
        <div className="px-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Card className="p-4 text-center">
              <p className="font-mono font-bold text-xl">{completed.length}</p>
              <p className="text-[11px] text-tt-parchment/50">Chapters Completed</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="font-mono font-bold text-xl">{avgQuizScore ?? "—"}%</p>
              <p className="text-[11px] text-tt-parchment/50">Average Quiz Score</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="font-mono font-bold text-xl">{profile.streakDays}</p>
              <p className="text-[11px] text-tt-parchment/50">Day Streak</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="font-mono font-bold text-xl">{profile.totalStudyMinutes}</p>
              <p className="text-[11px] text-tt-parchment/50">Minutes Studied</p>
            </Card>
          </div>

          <div>
            <h2 className="text-xs font-mono tracking-widest text-tt-parchment/40 uppercase mb-2 px-1">
              Chapter History
            </h2>
            {Object.values(profile.chapterProgress).length === 0 ? (
              <p className="text-sm text-tt-parchment/40 px-1">No chapters started yet.</p>
            ) : (
              <div className="space-y-2">
                {Object.values(profile.chapterProgress).map((p) => {
                  const meta = getChapterMeta(p.chapterId);
                  return (
                    <Card key={p.chapterId} className="p-3 flex items-center justify-between">
                      <span className="text-sm font-medium">{meta?.title ?? p.chapterId}</span>
                      <span className="text-xs text-tt-parchment/50">
                        {p.status === "completed" ? `Completed · ${p.quizScore}%` : "In progress"}
                      </span>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>

          <p className="text-[11px] text-tt-parchment/30 px-1">
            Note: this data lives on this device only until Firestore sync is enabled — it is not yet backed up or accessible from another device.
          </p>
        </div>
      </div>
    </StarField>
  );
}
