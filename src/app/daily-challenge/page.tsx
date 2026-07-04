"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, Check } from "lucide-react";
import { StarField } from "@/components/ui/StarField";
import { PageHeader } from "@/components/ui/PageHeader";
import { ParchmentCard } from "@/components/ui/Card";
import { Card } from "@/components/ui/Card";
import { MultipleChoiceQ } from "@/components/chapter/quiz/MultipleChoiceQ";
import { usePlayerStore } from "@/store/usePlayerStore";
import { CHAPTER_CONTENT } from "@/data/chapters";
import { todayIso } from "@/lib/utils";
import { MultipleChoiceQuestion } from "@/types";

export default function DailyChallengePage() {
  const router = useRouter();
  const { profile, hasHydrated, hydrate, addXp } = usePlayerStore();
  const [answered, setAnswered] = useState(false);
  const [correct, setCorrect] = useState(false);

  useEffect(() => {
    if (!hasHydrated) hydrate();
  }, [hasHydrated, hydrate]);

  useEffect(() => {
    if (hasHydrated && !profile) router.replace("/onboarding");
  }, [hasHydrated, profile, router]);

  const { question, chapterTitle } = useMemo(() => {
    const chapters = Object.values(CHAPTER_CONTENT);
    const mcQuestions = chapters.flatMap((c) =>
      c.quiz
        .filter((q): q is MultipleChoiceQuestion => q.type === "multiple-choice")
        .map((q) => ({ q, chapterTitle: c.title }))
    );
    const day = todayIso();
    // Deterministic pick based on date so it's stable across reloads today,
    // different tomorrow.
    const seed = day.split("-").reduce((acc, n) => acc + parseInt(n, 10), 0);
    const pick = mcQuestions[seed % mcQuestions.length];
    return { question: pick?.q, chapterTitle: pick?.chapterTitle, dayKey: day };
  }, []);

  if (!profile) return null;

  async function handleAnswered(isCorrect: boolean) {
    setAnswered(true);
    setCorrect(isCorrect);
    if (isCorrect) await addXp(25);
  }

  return (
    <StarField>
      <div className="min-h-screen pb-12">
        <PageHeader title="Daily Challenge" subtitle="One question, refreshed every day" />
        <div className="px-5">
          <Card className="p-3 mb-4 flex items-center gap-2 bg-tt-indigo-lighter/60">
            <Calendar size={16} className="text-tt-gold" />
            <p className="text-xs text-tt-parchment/60">
              Today&apos;s challenge — from {chapterTitle ?? "the archive"}
            </p>
          </Card>

          {question ? (
            <ParchmentCard className="p-6">
              <MultipleChoiceQ question={question} onAnswered={handleAnswered} />
            </ParchmentCard>
          ) : (
            <p className="text-sm text-tt-parchment/50 px-1">
              No challenge available yet — complete more chapters to unlock daily questions.
            </p>
          )}

          {answered && (
            <div className="mt-4 flex items-center gap-2 text-sm px-1">
              {correct ? (
                <>
                  <Check size={16} className="text-tt-teal" />
                  <span className="text-tt-teal">+25 XP added to your total.</span>
                </>
              ) : (
                <span className="text-tt-parchment/50">No XP this time — try again tomorrow.</span>
              )}
            </div>
          )}
        </div>
      </div>
    </StarField>
  );
}
