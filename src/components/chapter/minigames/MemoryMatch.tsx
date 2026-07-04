"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { MiniGameItem } from "@/types";
import { cn } from "@/lib/utils";

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface Card {
  cardId: string; // unique per card (two cards share matchId)
  item: MiniGameItem;
}

interface MemoryMatchProps {
  title: string;
  instructions: string;
  items: MiniGameItem[]; // pairs share matchId
  colorAccent: string;
  onComplete: () => void;
}

export function MemoryMatch({ title, instructions, items, colorAccent, onComplete }: MemoryMatchProps) {
  const [cards] = useState<Card[]>(() =>
    shuffle(items.map((item, i) => ({ cardId: `${item.id}-${i}`, item })))
  );
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [locked, setLocked] = useState(false);

  function handleFlip(cardId: string) {
    if (locked || flipped.includes(cardId) || matched.has(cardId)) return;
    const next = [...flipped, cardId];
    setFlipped(next);

    if (next.length === 2) {
      setLocked(true);
      const [firstId, secondId] = next;
      const first = cards.find((c) => c.cardId === firstId)!;
      const second = cards.find((c) => c.cardId === secondId)!;
      if (first.item.matchId === second.item.matchId) {
        setTimeout(() => {
          const nextMatched = new Set(matched);
          nextMatched.add(firstId);
          nextMatched.add(secondId);
          setMatched(nextMatched);
          setFlipped([]);
          setLocked(false);
          if (nextMatched.size === cards.length) {
            setTimeout(onComplete, 900);
          }
        }, 500);
      } else {
        setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 900);
      }
    }
  }

  const allMatched = cards.length > 0 && matched.size === cards.length;

  return (
    <div className="rounded-3xl bg-tt-indigo-light border border-white/10 p-6">
      <div className="flex items-center gap-2 mb-1">
        <Sparkles size={20} style={{ color: colorAccent }} />
        <h3 className="font-display font-bold text-lg">{title}</h3>
      </div>
      <p className="text-sm text-tt-parchment/60 mb-5">{instructions}</p>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-4">
        {cards.map((card) => {
          const isFlipped = flipped.includes(card.cardId) || matched.has(card.cardId);
          const isMatched = matched.has(card.cardId);
          return (
            <motion.button
              key={card.cardId}
              onClick={() => handleFlip(card.cardId)}
              whileTap={{ scale: 0.95 }}
              className={cn(
                "aspect-square rounded-xl border-2 flex items-center justify-center p-1.5 text-center text-[10px] font-medium leading-tight",
                isMatched
                  ? "border-tt-teal bg-tt-teal/10 text-tt-teal"
                  : isFlipped
                  ? "bg-tt-parchment text-tt-ink"
                  : "bg-tt-indigo-lighter border-white/10 text-transparent"
              )}
              style={!isFlipped ? { borderColor: `${colorAccent}55` } : undefined}
            >
              {isFlipped ? card.item.label : "?"}
            </motion.button>
          );
        })}
      </div>

      {allMatched && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-tt-teal text-sm font-semibold flex items-center gap-1 justify-center"
        >
          <Check size={16} /> All matched!
        </motion.p>
      )}
    </div>
  );
}
