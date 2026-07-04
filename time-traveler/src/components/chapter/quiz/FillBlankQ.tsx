"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { FillBlankQuestion } from "@/types";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function FillBlankQ({
  question,
  onAnswered,
}: {
  question: FillBlankQuestion;
  onAnswered: (correct: boolean) => void;
}) {
  const [value, setValue] = useState("");
  const [checked, setChecked] = useState(false);

  const acceptable = [question.answer, ...(question.acceptableAnswers ?? [])].map((a) =>
    a.trim().toLowerCase()
  );
  const isCorrect = acceptable.includes(value.trim().toLowerCase());

  const [before, after] = question.template.split("{blank}");

  function handleCheck() {
    setChecked(true);
    onAnswered(isCorrect);
  }

  return (
    <div>
      <p className="font-story text-lg mb-4">{question.prompt}</p>
      <p className="font-story text-base leading-relaxed mb-4">
        {before}
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={checked}
          onKeyDown={(e) => e.key === "Enter" && value.trim() && handleCheck()}
          className={cn(
            "mx-1 w-40 border-b-2 bg-transparent text-center font-semibold outline-none",
            !checked && "border-tt-ink/30 focus:border-tt-teal",
            checked && isCorrect && "border-tt-teal text-tt-teal",
            checked && !isCorrect && "border-tt-coral text-tt-coral"
          )}
          placeholder="______"
        />
        {after}
      </p>
      {!checked ? (
        <div className="flex justify-end">
          <Button size="sm" disabled={!value.trim()} onClick={handleCheck}>
            Check Answer
          </Button>
        </div>
      ) : (
        <div className="rounded-xl bg-tt-ink/5 border border-tt-parchment-dark p-3 text-sm flex items-start gap-2">
          {isCorrect ? (
            <Check size={16} className="text-tt-teal mt-0.5 shrink-0" />
          ) : (
            <X size={16} className="text-tt-coral mt-0.5 shrink-0" />
          )}
          <span>
            {!isCorrect && (
              <span className="block font-semibold mb-1">
                Correct answer: {question.answer}
              </span>
            )}
            {question.explanation}
          </span>
        </div>
      )}
    </div>
  );
}
