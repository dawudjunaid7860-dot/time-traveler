# Time Traveler

"Travel Through History. Learn Through Adventure."

An educational adventure game where players repair a broken historical timeline
by exploring, learning, and mastering history — one chapter at a time.

## Status: MVP, two fully-built reference chapters

This is a working app shell + two complete chapters, not a finished 50-chapter
product. Scope decisions made across this build:

| Area | Decision |
|---|---|
| Backend | Mock (localStorage) — no account needed, works offline. Firebase code is scaffolded but inactive. |
| Voice narration | Not implemented this pass. |
| Content | 2 of 50 chapters fully authored (Dinosaurs, Ancient Egypt) — lessons, quiz, mini-game, artifact, badge each. The other 48 exist as locked timeline nodes only. |
| Mini-games | 3 reusable mechanics (`sequence-builder`, `memory-match`, `reflex-tap`) that any chapter re-skins via its `miniGame` config, rather than one bespoke game per chapter — this is what actually makes 50 chapters tractable. |

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Create a Time Traveler, pick a grade, pull the
lever, and play through Dinosaurs first, then Ancient Egypt — the two
chapters with real content in this build.

## Going from MVP to production

**1. Turn on Firebase (Auth + Firestore)**
- Create a project at console.firebase.google.com, enable Email/Password Auth
  and Firestore.
- Copy `.env.local.example` to `.env.local` and fill in your web app config.
- In `src/lib/backend.ts`, flip `USE_FIREBASE` to `true` and reimplement each
  function (`mockSignUp`, `mockSignIn`, `getCurrentProfile`, `saveProfile`,
  etc.) against real Auth/Firestore calls. Every other file in the app calls
  through this one adapter, so no other code needs to change.

**2. Author the remaining 48 chapters**
- Copy `src/data/chapters/_template.ts`, follow `dinosaurs.ts` or
  `ancient-egypt.ts` as worked examples (grade 6–10 adapted lesson text, all
  4 quiz types, one of the 3 mini-game mechanics, one artifact, one badge).
- Register each new chapter in `src/data/chapters/index.ts`.
- Update the matching entry's `status` in `src/data/timeline.ts` from
  `"locked"` once content exists, and wire real unlock logic (currently: the
  only unlocked chapter is whatever `currentChapterId` points to).

**3. Mini-games**
- All 50 chapters are meant to reuse the same 3 mechanics
  (`sequence-builder`, `memory-match`, `reflex-tap` — see
  `src/components/chapter/MiniGameRouter.tsx`), re-themed per chapter via the
  `miniGame` config (title, instructions, items, color). Only add a 4th
  bespoke mechanic if a chapter genuinely can't be expressed by the existing
  three — each new one-off mechanic is real engineering, not a template fill.

**4. Voice narration**
- Cheapest: browser `SpeechSynthesis` API, free but robotic.
- Production-quality: pre-recorded VO per chapter, or a paid TTS API
  (ElevenLabs, Google Cloud TTS) called server-side with cached output.

**5. Leaderboard**
- Currently ranks the local player against 4 fixed reference bots
  (`src/app/leaderboard/page.tsx`). Real cross-player ranking requires a
  Firestore query across all users' XP — trivial once #1 is done.

**6. Admin**
- `/admin` currently generates `ChapterMeta` JSON to hand-paste into the
  codebase. Once Firestore is live, wire its "Save" button to a real
  `setDoc` call instead of copy/paste.

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
Framer Motion · Zustand · canvas-confetti · lucide-react

## Structure

```
src/
  app/            routes (one folder per screen)
  components/
    chapter/      exploration, lessons, quiz engine, mini-games, completion
    home/         HUD header, nav grid
    timemachine/  the signature lever/dial travel component
    timeline/     chapter node + rail
    ui/           Button, Card, StatPill, PageHeader, StarField
  data/
    timeline.ts       metadata for all 50 chapters
    chapters/          fully-authored chapter content (1 of 50 today)
  lib/
    backend.ts    single swap point: mock localStorage today, Firebase later
    firebase.ts   Firebase bootstrap (inactive until configured)
    utils.ts      cn(), XP/level math
  store/
    usePlayerStore.ts   Zustand store — single source of truth for player state
  types/          full domain type system
```
