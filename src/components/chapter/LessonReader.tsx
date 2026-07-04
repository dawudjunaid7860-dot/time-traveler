"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, BookOpen } from "lucide-react";
import { ChapterContent, Grade } from "@/types";
import { ParchmentCard } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

interface LessonReaderProps {
  chapter: ChapterContent;
  grade: Grade;
  onLessonComplete: (lessonId: string) => void;
  onAllComplete: () => void;
}

export function LessonReader({ chapter, grade, onLessonComplete, onAllComplete }: LessonReaderProps) {
  const [index, setIndex] = useState(0);
  const [showVocab, setShowVocab] = useState(false);
  const lesson = chapter.lessons[index];
  const isLast = index === chapter.lessons.length - 1;
  const body = lesson.bodyByGrade[grade] ?? lesson.bodyByGrade[8] ?? Object.values(lesson.bodyByGrade)[0];

  function handleNext() {
    onLessonComplete(lesson.id);
    if (isLast) {
      onAllComplete();
    } else {
      setIndex((i) => i + 1);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between px-1">
        <p className="text-xs font-mono text-tt-parchment/40">
          LESSON {index + 1} / {chapter.lessons.length}
        </p>
        <button
          onClick={() => setShowVocab((v) => !v)}
          className="text-xs flex items-center gap-1 text-tt-teal hover:underline"
        >
          <BookOpen size={14} /> Vocabulary
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={lesson.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          <ParchmentCard className="p-6">
            <h2 className="font-story font-bold text-2xl mb-3">{lesson.title}</h2>
            <p className="font-story text-base leading-relaxed">{body}</p>
          </ParchmentCard>
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {showVocab && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="grid gap-2 sm:grid-cols-2">
              {chapter.vocabulary.map((v) => (
                <div
                  key={v.term}
                  className="rounded-xl bg-tt-indigo-lighter border border-white/10 p-3"
                >
                  <p className="font-display font-semibold text-tt-gold text-sm">{v.term}</p>
                  <p className="text-xs text-tt-parchment/60 mt-0.5">{v.definition}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between px-1">
        <Button
          variant="ghost"
          size="sm"
          disabled={index === 0}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
        >
          <ChevronLeft size={16} /> Back
        </Button>
        <Button size="sm" onClick={handleNext}>
          {isLast ? "Start Quiz" : "Next Lesson"} <ChevronRight size={16} />
        </Button>
      </div>
    </div>
  );
}
