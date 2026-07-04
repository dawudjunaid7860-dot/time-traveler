// TEMPLATE — copy this file to author a new chapter's full content.
//
// 1. Copy this file to `<chapter-id>.ts` (id must match the matching entry in
//    src/data/timeline.ts).
// 2. Fill in every field. See ancient-egypt.ts for a fully worked example,
//    including grade-adapted lesson text (grades 6-10) and every quiz type.
// 3. Register the chapter in `src/data/chapters/index.ts`.
//
// Grade-adaptation rule of thumb:
//   Grade 6-7  → short sentences, concrete nouns, "why it mattered"
//   Grade 8-9  → causal reasoning, comparisons, some academic vocabulary
//   Grade 10   → analytical framing, historiographical nuance, longer sentences

import { ChapterContent } from "@/types";

export const templateChapter: ChapterContent = {
  id: "chapter-id-here",
  index: 0,
  era: "Era Name",
  title: "Chapter Title",
  tagline: "One-line hook",
  yearLabel: "Year range",
  colorAccent: "#000000",
  icon: "LucideIconName",
  status: "locked",
  xpTotal: 0,
  coinTotal: 0,
  introNarration: "",
  hotspots: [],
  vocabulary: [],
  funFacts: [],
  lessons: [],
  quiz: [],
  miniGame: {
    id: "",
    type: "sequence-builder",
    title: "",
    instructions: "",
    xpReward: 0,
    coinReward: 0,
    items: [],
  },
  artifact: { id: "", name: "", description: "", icon: "", rarity: "common" },
  badge: { id: "", name: "", description: "", icon: "" },
};
