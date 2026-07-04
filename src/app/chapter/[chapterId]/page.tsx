"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { StarField } from "@/components/ui/StarField";
import { ChapterIntro } from "@/components/chapter/ChapterIntro";
import { ExploreScene } from "@/components/chapter/ExploreScene";
import { LessonReader } from "@/components/chapter/LessonReader";
import { QuizEngine } from "@/components/chapter/QuizEngine";
import { MiniGameRouter } from "@/components/chapter/MiniGameRouter";
import { ChapterComplete } from "@/components/chapter/ChapterComplete";
import { StageProgress, Stage } from "@/components/chapter/StageProgress";
import { usePlayerStore } from "@/store/usePlayerStore";
import { getChapterContent } from "@/data/chapters";

type Phase = "intro" | "explore" | "learn" | "quiz" | "play" | "complete";

const PHASE_TO_STAGE: Record<Phase, Stage> = {
  intro: "Explore",
  explore: "Explore",
  learn: "Learn",
  quiz: "Quiz",
  play: "Play",
  complete: "Done",
};

export default function ChapterPage({ params }: { params: Promise<{ chapterId: string }> }) {
  const { chapterId } = use(params);
  const router = useRouter();
  const {
    profile,
    hasHydrated,
    hydrate,
    markHotspotFound,
    addXp,
    addCoins,
    markLessonComplete,
    recordQuizScore,
    markMiniGameComplete,
    collectArtifact,
    earnBadge,
    completeChapter,
  } = usePlayerStore();

  const [phase, setPhase] = useState<Phase>("intro");
  const [quizScore, setQuizScore] = useState(0);

  useEffect(() => {
    if (!hasHydrated) hydrate();
  }, [hasHydrated, hydrate]);

  useEffect(() => {
    if (hasHydrated && !profile) router.replace("/onboarding");
  }, [hasHydrated, profile, router]);

  const chapter = getChapterContent(chapterId);

  if (!profile) return null;

  if (!chapter) {
    return (
      <StarField>
        <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
          <p className="font-display text-xl font-bold mb-2">This chapter isn&apos;t built yet</p>
          <p className="text-sm text-tt-parchment/60 mb-6 max-w-sm">
            &ldquo;{chapterId}&rdquo; exists on the timeline but its full content hasn&apos;t
            been authored in this pass. Ancient Egypt is the fully playable reference chapter.
          </p>
          <Link href="/timeline" className="text-tt-teal text-sm hover:underline">
            Back to Timeline
          </Link>
        </div>
      </StarField>
    );
  }

  const grade = profile.grade ?? 8;
  const progress = profile.chapterProgress[chapterId];
  const foundHotspots = progress?.hotspotsFound ?? [];

  async function handleHotspotFound(hotspotId: string, xp: number) {
    await markHotspotFound(chapterId, hotspotId);
    await addXp(xp);
  }

  async function handleLessonComplete(lessonId: string) {
    await markLessonComplete(chapterId, lessonId);
  }

  async function handleQuizComplete(percent: number, xpEarned: number) {
    setQuizScore(percent);
    await recordQuizScore(chapterId, percent);
    await addXp(xpEarned);
    setPhase("play");
  }

  async function handleMiniGameComplete() {
    if (!chapter) return;
    await markMiniGameComplete(chapterId);
    // chapter.xpTotal / coinTotal are the full chapter completion bonus,
    // covering the mini-game's own reward plus a completion bonus on top of
    // what was already earned incrementally from hotspots/quiz.
    await addXp(chapter.xpTotal);
    await addCoins(chapter.coinTotal);
    await collectArtifact(chapter.artifact.id);
    await earnBadge(chapter.badge.id);
    await completeChapter(chapterId);
    setPhase("complete");
  }

  return (
    <StarField>
      <div className="min-h-screen flex flex-col pb-8">
        <header className="flex items-center gap-3 px-5 py-4">
          {phase !== "complete" && (
            <Link href="/timeline" className="p-2 -ml-2 rounded-xl hover:bg-white/5">
              <ChevronLeft size={22} />
            </Link>
          )}
          <div>
            <h1 className="font-display font-bold text-lg">{chapter.title}</h1>
          </div>
        </header>

        {phase !== "intro" && phase !== "complete" && (
          <div className="mb-5">
            <StageProgress current={PHASE_TO_STAGE[phase]} />
          </div>
        )}

        <div className="flex-1 px-5">
          {phase === "intro" && (
            <ChapterIntro chapter={chapter} onEnter={() => setPhase("explore")} />
          )}

          {phase === "explore" && (
            <ExploreScene
              chapter={chapter}
              foundHotspots={foundHotspots}
              onHotspotFound={handleHotspotFound}
              onContinue={() => setPhase("learn")}
            />
          )}

          {phase === "learn" && (
            <LessonReader
              chapter={chapter}
              grade={grade}
              onLessonComplete={handleLessonComplete}
              onAllComplete={() => setPhase("quiz")}
            />
          )}

          {phase === "quiz" && (
            <QuizEngine chapter={chapter} onQuizComplete={handleQuizComplete} />
          )}

          {phase === "play" && <MiniGameRouter chapter={chapter} onComplete={handleMiniGameComplete} />}

          {phase === "complete" && (
            <ChapterComplete
              chapter={chapter}
              quizScore={quizScore}
              onContinue={() => router.push("/home")}
            />
          )}
        </div>
      </div>
    </StarField>
  );
}
