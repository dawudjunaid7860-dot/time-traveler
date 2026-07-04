"use client";

import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import { MatchingQuestion } from "@/types";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function MatchingQ({
  question,
  onAnswered,
}: {
  question: MatchingQuestion;
  onAnswered: (correct: boolean) => void;
}) {
  const rightOptions = useMemo(() => shuffle(question.pairs.map((p) => p.right)), [question]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const allMatched = Object.keys(matches).length === question.pairs.length;

  function handleLeftClick(left: string) {
    if (checked || matches[left]) return;
    setSelectedLeft(left);
  }

  function handleRightClick(right: string) {
    if (checked || !selectedLeft) return;
    setMatches((m) => ({ ...m, [selectedLeft]: right }));
    setSelectedLeft(null);
  }

  function handleCheck() {
    setChecked(true);
    const correct = question.pairs.every((p) => matches[p.left] === p.right);
    onAnswered(correct);
  }

  const usedRights = new Set(Object.values(matches));

  return (
    <div>
      <p className="font-story text-lg mb-3">{question.prompt}</p>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          {question.pairs.map((p) => {
            const isMatched = Boolean(matches[p.left]);
            const isCorrect = checked && matches[p.left] === p.right;
            const isWrong = checked && isMatched && matches[p.left] !== p.right;
            return (
              <button
                key={p.left}
                onClick={() => handleLeftClick(p.left)}
                disabled={checked}
                className={cn(
                  "w-full text-left rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors",
                  selectedLeft === p.left && "border-tt-teal bg-tt-teal/10",
                  isCorrect && "border-tt-teal bg-tt-teal/10",
                  isWrong && "border-tt-coral bg-tt-coral/10",
                  !isMatched && selectedLeft !== p.left && "border-tt-parchment-dark",
                  isMatched && !checked && "border-tt-gold bg-tt-gold/10"
                )}
              >
                {p.left}
              </button>
            );
          })}
        </div>
        <div className="space-y-2">
          {rightOptions.map((right) => (
            <button
              key={right}
              onClick={() => handleRightClick(right)}
              disabled={checked || usedRights.has(right)}
              className={cn(
                "w-full text-left rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors",
                usedRights.has(right) ? "opacity-50 border-tt-parchment-dark" : "border-tt-parchment-dark hover:border-tt-teal"
              )}
            >
              {right}
            </button>
          ))}
        </div>
      </div>

      {!checked ? (
        <div className="flex justify-end mt-4">
          <Button size="sm" disabled={!allMatched} onClick={handleCheck}>
            Check Matches
          </Button>
        </div>
      ) : (
        <div className="mt-4 rounded-xl bg-tt-ink/5 border border-tt-parchment-dark p-3 text-sm flex items-start gap-2">
          <Check size={16} className="text-tt-teal mt-0.5 shrink-0" />
          <span>{question.explanation}</span>
        </div>
      )}
    </div>
  );
}
