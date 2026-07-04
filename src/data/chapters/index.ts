import { ChapterContent } from "@/types";
import { ancientEgypt } from "./ancient-egypt";
import { dinosaurs } from "./dinosaurs";

// Register every fully-authored chapter here. Chapters not listed exist only
// as ChapterMeta in src/data/timeline.ts (locked, no content yet).
export const CHAPTER_CONTENT: Record<string, ChapterContent> = {
  "ancient-egypt": ancientEgypt,
  "dinosaurs": dinosaurs,
};

export function getChapterContent(id: string): ChapterContent | undefined {
  return CHAPTER_CONTENT[id];
}

export function hasContent(id: string): boolean {
  return id in CHAPTER_CONTENT;
}
