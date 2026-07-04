// ============================================================================
// Backend Adapter
//
// USE_FIREBASE = false: everything persists to localStorage. No account
// needed, works offline, resets if the user clears browser storage.
//
// USE_FIREBASE = true (once you've configured src/lib/firebase.ts): every
// function below should be reimplemented against Firebase Auth + Firestore
// using the exact same signatures, so no calling code changes. This file is
// the ONLY place that should know which backend is active.
// ============================================================================

import { PlayerProfile } from "@/types";
import { isFirebaseConfigured } from "@/lib/firebase";

export const USE_FIREBASE = false && isFirebaseConfigured; // flip to true when ready

const STORAGE_KEY = "time-traveler:profile";
const AUTH_KEY = "time-traveler:auth-uid";

function readProfile(): PlayerProfile | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  return raw ? (JSON.parse(raw) as PlayerProfile) : null;
}

function writeProfile(profile: PlayerProfile) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

export async function mockSignUp(displayName: string): Promise<PlayerProfile> {
  const uid = `local-${Date.now()}`;
  const profile: PlayerProfile = {
    uid,
    displayName,
    grade: null,
    xp: 0,
    coins: 0,
    streakDays: 0,
    lastActiveDate: null,
    currentChapterId: "dinosaurs",
    artifacts: [],
    badges: [],
    chapterProgress: {},
    totalStudyMinutes: 0,
    createdAt: new Date().toISOString(),
  };
  writeProfile(profile);
  window.localStorage.setItem(AUTH_KEY, uid);
  return profile;
}

export async function mockSignIn(): Promise<PlayerProfile | null> {
  return readProfile();
}

export async function mockSignOut(): Promise<void> {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(AUTH_KEY);
}

export async function getCurrentProfile(): Promise<PlayerProfile | null> {
  if (typeof window === "undefined") return null;
  const uid = window.localStorage.getItem(AUTH_KEY);
  if (!uid) return null;
  return readProfile();
}

export async function saveProfile(profile: PlayerProfile): Promise<void> {
  writeProfile(profile);
}

export async function resetProfile(): Promise<void> {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  window.localStorage.removeItem(AUTH_KEY);
}
