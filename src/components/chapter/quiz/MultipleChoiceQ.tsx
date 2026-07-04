"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { MultipleChoiceQuestion } from "@/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function MultipleChoiceQ({
  question,
  onAnswered,
}: {
  question: MultipleChoiceQuestion;
  onAnswered: (correct: boolean) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  function handleSelect(i: number) {
    if (revealed) return;
    setSelected(i);
    setRevealed(true);
    onAnswered(i === question.correctIndex);
  }

  return (
    <div>
      <p className="font-story text-lg mb-4">{question.prompt}</p>
      <div className="grid gap-2">
        {question.options.map((opt, i) => {
          const isCorrect = i === question.correctIndex;
          const isSelected = i === selected;
          return (
            <motion.button
              key={opt}
              whileTap={{ scale: revealed ? 1 : 0.98 }}
              onClick={() => handleSelect(i)}
              disabled={revealed}
              className={cn(
                "text-left rounded-xl border px-4 py-3 text-sm font-medium transition-colors flex items-center justify-between",
                !revealed && "border-tt-parchment-dark hover:border-tt-teal hover:bg-tt-teal/5",
                revealed && isCorrect && "border-tt-teal bg-tt-teal/10",
                revealed && isSelected && !isCorrect && "border-tt-coral bg-tt-coral/10",
                revealed && !isCorrect && !isSelected && "opacity-50"
              )}
            >
              {opt}
              {revealed && isCorrect && <Check size={16} className="text-tt-teal" />}
              {revealed && isSelected && !isCorrect && <X size={16} className="text-tt-coral" />}
            </motion.button>
          );
        })}
      </div>
      {revealed && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-xl bg-tt-ink/5 border border-tt-parchment-dark p-3 text-sm"
        >
          {question.explanation}
        </motion.div>
      )}
    </div>
  );
}

export function NextQuestionButton({ onNext, visible }: { onNext: () => void; visible: boolean }) {
  if (!visible) return null;
  return (
    <div className="flex justify-end mt-4">
      <Button size="sm" onClick={onNext}>
        Next Question
      </Button>
    </div>
  );
}
