// ============================================================================
// Firebase bootstrap — SCAFFOLD ONLY.
//
// This app runs today on a local mock backend (see src/lib/backend.ts) so it
// works with zero configuration. To go live with real Firebase Auth +
// Firestore:
//
//   1. Create a Firebase project at https://console.firebase.google.com
//   2. Enable Authentication (Email/Password, and/or Google provider)
//   3. Create a Firestore database
//   4. Copy your web app config into .env.local (see .env.local.example)
//   5. In src/lib/backend.ts, flip USE_FIREBASE to true — the interface is
//      already implemented against this file, so no other code changes.
// ============================================================================

import { initializeApp, getApps, FirebaseApp } from "firebase/app";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? "",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? "",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? "",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? "",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? "",
};

export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

let app: FirebaseApp | undefined;

export function getFirebaseApp(): FirebaseApp | undefined {
  if (!isFirebaseConfigured) return undefined;
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
  }
  return app ?? getApps()[0];
}
