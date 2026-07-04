"use client";

import { useState } from "react";
import { Reorder } from "framer-motion";
import { GripVertical, Check } from "lucide-react";
import { OrderingQuestion } from "@/types";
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

export function OrderingQ({
  question,
  onAnswered,
}: {
  question: OrderingQuestion;
  onAnswered: (correct: boolean) => void;
}) {
  const [items, setItems] = useState(() => shuffle(question.items));
  const [checked, setChecked] = useState(false);
  const isCorrect = JSON.stringify(items) === JSON.stringify(question.correctOrder);

  function handleCheck() {
    setChecked(true);
    onAnswered(isCorrect);
  }

  return (
    <div>
      <p className="font-story text-lg mb-1">{question.prompt}</p>
      <p className="text-xs text-tt-ink/50 mb-3">Drag to reorder, then check your answer.</p>

      <Reorder.Group axis="y" values={items} onReorder={setItems} className="space-y-2">
        {items.map((item, i) => (
          <Reorder.Item
            key={item}
            value={item}
            className={cn(
              "flex items-center gap-3 rounded-xl border px-4 py-3 bg-white/40 cursor-grab active:cursor-grabbing",
              checked && item === question.correctOrder[i]
                ? "border-tt-teal bg-tt-teal/10"
                : checked
                ? "border-tt-coral bg-tt-coral/10"
                : "border-tt-parchment-dark"
            )}
          >
            <GripVertical size={16} className="text-tt-ink/30" />
            <span className="text-sm font-medium flex-1">{item}</span>
            <span className="text-xs font-mono text-tt-ink/30">{i + 1}</span>
          </Reorder.Item>
        ))}
      </Reorder.Group>

      {!checked ? (
        <div className="flex justify-end mt-4">
          <Button size="sm" onClick={handleCheck}>
            Check Order
          </Button>
        </div>
      ) : (
        <div className="mt-4 rounded-xl bg-tt-ink/5 border border-tt-parchment-dark p-3 text-sm flex items-start gap-2">
          {isCorrect && <Check size={16} className="text-tt-teal mt-0.5 shrink-0" />}
          <span>{question.explanation}</span>
        </div>
      )}
    </div>
  );
}
