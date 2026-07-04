"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChapterContent } from "@/types";
import { ParchmentCard } from "@/components/ui/Card";
import { MultipleChoiceQ, NextQuestionButton } from "@/components/chapter/quiz/MultipleChoiceQ";
import { OrderingQ } from "@/components/chapter/quiz/OrderingQ";
import { MatchingQ } from "@/components/chapter/quiz/MatchingQ";
import { FillBlankQ } from "@/components/chapter/quiz/FillBlankQ";

interface QuizEngineProps {
  chapter: ChapterContent;
  onQuizComplete: (percentScore: number, xpEarned: number) => void;
}

export function QuizEngine({ chapter, onQuizComplete }: QuizEngineProps) {
  const [index, setIndex] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);

  const question = chapter.quiz[index];
  const isLast = index === chapter.quiz.length - 1;

  function handleAnswered(correct: boolean) {
    setAnswered(true);
    if (correct) {
      setCorrectCount((c) => c + 1);
      setXpEarned((x) => x + question.xpReward);
    }
  }

  function handleNext() {
    if (isLast) {
      const percent = Math.round((correctCount / chapter.quiz.length) * 100);
      onQuizComplete(percent, xpEarned);
      return;
    }
    setIndex((i) => i + 1);
    setAnswered(false);
  }

  return (
    <div>
      <p className="text-xs font-mono text-tt-parchment/40 mb-2 px-1">
        QUESTION {index + 1} / {chapter.quiz.length}
      </p>
      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          <ParchmentCard className="p-6">
            {(question.type === "multiple-choice" || question.type === "true-false") && (
              <MultipleChoiceQ question={question} onAnswered={handleAnswered} />
            )}
            {question.type === "ordering" && (
              <OrderingQ question={question} onAnswered={handleAnswered} />
            )}
            {question.type === "matching" && (
              <MatchingQ question={question} onAnswered={handleAnswered} />
            )}
            {question.type === "fill-blank" && (
              <FillBlankQ question={question} onAnswered={handleAnswered} />
            )}
            <NextQuestionButton onNext={handleNext} visible={answered} />
          </ParchmentCard>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
