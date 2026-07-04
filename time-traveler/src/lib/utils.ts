import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function xpForNextLevel(level: number): number {
  return Math.round(100 * Math.pow(1.35, level - 1));
}

export function levelFromXp(xp: number): { level: number; xpIntoLevel: number; xpForLevel: number } {
  let level = 1;
  let remaining = xp;
  let needed = xpForNextLevel(level);
  while (remaining >= needed) {
    remaining -= needed;
    level += 1;
    needed = xpForNextLevel(level);
  }
  return { level, xpIntoLevel: remaining, xpForLevel: needed };
}

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}
