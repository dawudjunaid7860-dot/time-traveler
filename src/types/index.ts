// ============================================================================
// Time Traveler — Core Domain Types
// ============================================================================

export type Grade = 6 | 7 | 8 | 9 | 10;

export type ChapterStatus = "locked" | "unlocked" | "in-progress" | "completed";

export interface ChapterMeta {
  id: string; // slug, e.g. "ancient-egypt"
  index: number; // 1-50 position on the timeline
  era: string; // grouping label, e.g. "Ancient Civilizations"
  title: string;
  tagline: string;
  yearLabel: string; // e.g. "3100 BCE – 30 BCE"
  colorAccent: string; // hex, used for timeline node + chapter theme
  icon: string; // lucide icon name
  status: ChapterStatus;
}

export interface Vocabulary {
  term: string;
  definition: string;
}

export interface FunFact {
  id: string;
  text: string;
}

export interface HotspotObject {
  id: string;
  label: string;
  x: number; // percent position within scene
  y: number;
  icon: string;
  factTitle: string;
  factBody: string;
  xpReward: number;
}

export interface LessonContent {
  id: string;
  title: string;
  bodyByGrade: Partial<Record<Grade, string>>; // grade-adapted reading content
  imagePrompt?: string; // placeholder illustration description
}

export type QuizQuestionType =
  | "multiple-choice"
  | "true-false"
  | "ordering"
  | "matching"
  | "fill-blank";

export interface QuizQuestionBase {
  id: string;
  type: QuizQuestionType;
  prompt: string;
  xpReward: number;
}

export interface MultipleChoiceQuestion extends QuizQuestionBase {
  type: "multiple-choice" | "true-false";
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface OrderingQuestion extends QuizQuestionBase {
  type: "ordering";
  items: string[]; // displayed shuffled
  correctOrder: string[]; // canonical order
  explanation: string;
}

export interface MatchingQuestion extends QuizQuestionBase {
  type: "matching";
  pairs: { left: string; right: string }[];
  explanation: string;
}

export interface FillBlankQuestion extends QuizQuestionBase {
  type: "fill-blank";
  template: string; // e.g. "The {blank} river flooded every year."
  answer: string;
  acceptableAnswers?: string[];
  explanation: string;
}

export type QuizQuestion =
  | MultipleChoiceQuestion
  | OrderingQuestion
  | MatchingQuestion
  | FillBlankQuestion;

export interface MiniGameItem {
  id: string;
  label: string;
  icon?: string;
  order?: number; // sequence-builder: correct position, ascending
  matchId?: string; // memory-match: items sharing matchId are a pair
}

export interface MiniGameConfig {
  id: string;
  type: "sequence-builder" | "memory-match" | "reflex-tap";
  title: string;
  instructions: string;
  xpReward: number;
  coinReward: number;
  items?: MiniGameItem[];
  rounds?: number; // reflex-tap: number of successful taps required
}

export interface Artifact {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: "common" | "rare" | "legendary";
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface ChapterContent extends ChapterMeta {
  introNarration: string;
  hotspots: HotspotObject[];
  vocabulary: Vocabulary[];
  funFacts: FunFact[];
  lessons: LessonContent[];
  quiz: QuizQuestion[];
  miniGame: MiniGameConfig;
  artifact: Artifact;
  badge: Badge;
  xpTotal: number;
  coinTotal: number;
}

// ---------------------------------------------------------------------------
// Player / progress
// ---------------------------------------------------------------------------

export interface ChapterProgress {
  chapterId: string;
  status: ChapterStatus;
  lessonsCompleted: string[];
  quizScore: number | null; // percent
  miniGameCompleted: boolean;
  hotspotsFound: string[];
  completedAt: string | null; // ISO date
}

export interface PlayerProfile {
  uid: string;
  displayName: string;
  grade: Grade | null;
  xp: number;
  coins: number;
  streakDays: number;
  lastActiveDate: string | null; // ISO date
  currentChapterId: string;
  artifacts: string[]; // artifact ids collected
  badges: string[]; // badge ids earned
  chapterProgress: Record<string, ChapterProgress>;
  totalStudyMinutes: number;
  createdAt: string;
}

export interface DailyChallenge {
  date: string; // ISO date
  chapterId: string;
  questionId: string;
  xpReward: number;
  completed: boolean;
}
