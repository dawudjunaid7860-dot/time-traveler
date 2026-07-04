"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { Lock, Check } from "lucide-react";
import { ChapterMeta } from "@/types";
import { cn } from "@/lib/utils";
import { hasContent } from "@/data/chapters";

interface ChapterNodeProps {
  chapter: ChapterMeta;
  index: number;
}

export function ChapterNode({ chapter, index }: ChapterNodeProps) {
  const isLocked = chapter.status === "locked";
  const isCompleted = chapter.status === "completed";
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[chapter.icon] ?? Icons.Star;
  const playable = !isLocked && hasContent(chapter.id);

  const content = (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: (index % 6) * 0.03 }}
      className="flex flex-col items-center gap-2 w-24 shrink-0"
    >
      <div
        className={cn(
          "relative w-16 h-16 rounded-full flex items-center justify-center border-2 transition-transform",
          isLocked
            ? "bg-tt-indigo-light border-white/10"
            : "border-transparent hover:scale-105"
        )}
        style={
          !isLocked
            ? {
                background: `radial-gradient(circle at 30% 30%, ${chapter.colorAccent}55, ${chapter.colorAccent}22)`,
                borderColor: `${chapter.colorAccent}88`,
              }
            : undefined
        }
      >
        {isLocked ? (
          <Lock size={20} className="text-tt-parchment/30" />
        ) : (
          <Icon size={26} style={{ color: chapter.colorAccent }} />
        )}
        {isCompleted && (
          <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-tt-teal flex items-center justify-center border-2 border-tt-indigo">
            <Check size={12} className="text-tt-void" />
          </div>
        )}
      </div>
      <p
        className={cn(
          "text-[11px] text-center leading-tight font-medium",
          isLocked ? "text-tt-parchment/30" : "text-tt-parchment"
        )}
      >
        {chapter.title}
      </p>
      <p className="text-[9px] text-tt-parchment/30 font-mono">
        {String(chapter.index).padStart(2, "0")}
      </p>
    </motion.div>
  );

  if (!playable) {
    return <div className="cursor-not-allowed opacity-90">{content}</div>;
  }

  return (
    <Link href={`/chapter/${chapter.id}`} className="focus-visible:scale-105 transition-transform">
      {content}
    </Link>
  );
}
