"use client";

import { create } from "zustand";
import { Grade, PlayerProfile, ChapterProgress } from "@/types";
import {
  getCurrentProfile,
  mockSignIn,
  mockSignOut,
  mockSignUp,
  saveProfile,
} from "@/lib/backend";
import { getNextChapter } from "@/data/timeline";
import { todayIso } from "@/lib/utils";

interface PlayerState {
  profile: PlayerProfile | null;
  isLoading: boolean;
  hasHydrated: boolean;

  hydrate: () => Promise<void>;
  signUp: (displayName: string) => Promise<void>;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  setGrade: (grade: Grade) => Promise<void>;

  addXp: (amount: number) => Promise<void>;
  addCoins: (amount: number) => Promise<void>;
  markLessonComplete: (chapterId: string, lessonId: string) => Promise<void>;
  markHotspotFound: (chapterId: string, hotspotId: string) => Promise<void>;
  recordQuizScore: (chapterId: string, percentScore: number) => Promise<void>;
  markMiniGameComplete: (chapterId: string) => Promise<void>;
  collectArtifact: (artifactId: string) => Promise<void>;
  earnBadge: (badgeId: string) => Promise<void>;
  completeChapter: (chapterId: string) => Promise<void>;
  touchStreak: () => Promise<void>;
}

function ensureChapterProgress(
  profile: PlayerProfile,
  chapterId: string
): ChapterProgress {
  const existing = profile.chapterProgress[chapterId];
  if (existing) return existing;
  const fresh: ChapterProgress = {
    chapterId,
    status: "in-progress",
    lessonsCompleted: [],
    quizScore: null,
    miniGameCompleted: false,
    hotspotsFound: [],
    completedAt: null,
  };
  profile.chapterProgress[chapterId] = fresh;
  return fresh;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  profile: null,
  isLoading: true,
  hasHydrated: false,

  hydrate: async () => {
    set({ isLoading: true });
    const profile = await getCurrentProfile();
    set({ profile, isLoading: false, hasHydrated: true });
  },

  signUp: async (displayName: string) => {
    const profile = await mockSignUp(displayName);
    set({ profile });
  },

  signIn: async () => {
    const profile = await mockSignIn();
    set({ profile });
  },

  signOut: async () => {
    await mockSignOut();
    set({ profile: null });
  },

  setGrade: async (grade: Grade) => {
    const profile = get().profile;
    if (!profile) return;
    const updated = { ...profile, grade };
    await saveProfile(updated);
    set({ profile: updated });
  },

  addXp: async (amount: number) => {
    const profile = get().profile;
    if (!profile) return;
    const updated = { ...profile, xp: profile.xp + amount };
    await saveProfile(updated);
    set({ profile: updated });
  },

  addCoins: async (amount: number) => {
    const profile = get().profile;
    if (!profile) return;
    const updated = { ...profile, coins: profile.coins + amount };
    await saveProfile(updated);
    set({ profile: updated });
  },

  markLessonComplete: async (chapterId: string, lessonId: string) => {
    const profile = get().profile;
    if (!profile) return;
    const updated: PlayerProfile = { ...profile, chapterProgress: { ...profile.chapterProgress } };
    const progress = ensureChapterProgress(updated, chapterId);
    if (!progress.lessonsCompleted.includes(lessonId)) {
      progress.lessonsCompleted = [...progress.lessonsCompleted, lessonId];
    }
    await saveProfile(updated);
    set({ profile: updated });
  },

  markHotspotFound: async (chapterId: string, hotspotId: string) => {
    const profile = get().profile;
    if (!profile) return;
    const updated: PlayerProfile = { ...profile, chapterProgress: { ...profile.chapterProgress } };
    const progress = ensureChapterProgress(updated, chapterId);
    if (!progress.hotspotsFound.includes(hotspotId)) {
      progress.hotspotsFound = [...progress.hotspotsFound, hotspotId];
    }
    await saveProfile(updated);
    set({ profile: updated });
  },

  recordQuizScore: async (chapterId: string, percentScore: number) => {
    const profile = get().profile;
    if (!profile) return;
    const updated: PlayerProfile = { ...profile, chapterProgress: { ...profile.chapterProgress } };
    const progress = ensureChapterProgress(updated, chapterId);
    progress.quizScore = percentScore;
    await saveProfile(updated);
    set({ profile: updated });
  },

  markMiniGameComplete: async (chapterId: string) => {
    const profile = get().profile;
    if (!profile) return;
    const updated: PlayerProfile = { ...profile, chapterProgress: { ...profile.chapterProgress } };
    const progress = ensureChapterProgress(updated, chapterId);
    progress.miniGameCompleted = true;
    await saveProfile(updated);
    set({ profile: updated });
  },

  collectArtifact: async (artifactId: string) => {
    const profile = get().profile;
    if (!profile) return;
    if (profile.artifacts.includes(artifactId)) return;
    const updated = { ...profile, artifacts: [...profile.artifacts, artifactId] };
    await saveProfile(updated);
    set({ profile: updated });
  },

  earnBadge: async (badgeId: string) => {
    const profile = get().profile;
    if (!profile) return;
    if (profile.badges.includes(badgeId)) return;
    const updated = { ...profile, badges: [...profile.badges, badgeId] };
    await saveProfile(updated);
    set({ profile: updated });
  },

  completeChapter: async (chapterId: string) => {
    const profile = get().profile;
    if (!profile) return;
    const updated: PlayerProfile = { ...profile, chapterProgress: { ...profile.chapterProgress } };
    const progress = ensureChapterProgress(updated, chapterId);
    progress.status = "completed";
    progress.completedAt = new Date().toISOString();
    const next = getNextChapter(chapterId);
    if (next) {
      updated.currentChapterId = next.id;
    }
    await saveProfile(updated);
    set({ profile: updated });
  },

  touchStreak: async () => {
    const profile = get().profile;
    if (!profile) return;
    const today = todayIso();
    if (profile.lastActiveDate === today) return;
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const continuedStreak = profile.lastActiveDate === yesterday;
    const updated: PlayerProfile = {
      ...profile,
      streakDays: continuedStreak ? profile.streakDays + 1 : 1,
      lastActiveDate: today,
    };
    await saveProfile(updated);
    set({ profile: updated });
  },
}));
