export type ChapterId = "ch6" | "ch7" | "ch8" | "ch9" | "ch11";

export type RepairId =
  | "osi-vs-internet"
  | "mta-vs-mua"
  | "device-id"
  | "tcp-vs-udp"
  | "binary-to-decimal"
  | "decimal-to-binary"
  | "subnetting-basics"
  | "network-vs-transport";

export interface KeyTerm {
  term: string;
  definition: string;
}

export interface CompareRow {
  attribute: string;
  left: string;
  right: string;
}

export interface CompareItem {
  id: string;
  title: string;
  leftLabel: string;
  rightLabel: string;
  rows: CompareRow[];
  bottomLine: string;
}

export interface Flashcard {
  id: string;
  chapter: ChapterId | RepairId | "general";
  front: string;
  back: string;
  tags?: string[];
}

export type QuizType = "mcq" | "tf" | "short";

export interface QuizQuestion {
  id: string;
  chapter: ChapterId | RepairId | "mixed";
  type: QuizType;
  prompt: string;
  choices?: string[];
  answer: string; // for MCQ/TF this is the matching choice; for short, the model answer
  explanation: string;
  tags?: string[];
}

export interface ExplanationPrompt {
  id: string;
  chapter: ChapterId | RepairId;
  question: string;
  weakAnswer: string;
  strongAnswer: string;
  rubric: string[];
}

export interface ChapterContent {
  id: ChapterId;
  title: string;
  summary: string;
  examFocus: string[];
  keyTerms: KeyTerm[];
  commonMistakes: string[];
  likelyQuestions: string[];
  whyItMatters: string;
}

export interface RepairModule {
  id: RepairId;
  title: string;
  teaching: string;
  workedExample: string;
  quickChecks: { q: string; a: string }[];
  challenge: { q: string; a: string };
}

export interface GameQuestion {
  id: string;
  prompt: string;
  correct: string;
  wrong: string[];
  explanation: string;
  misconception: string;
  chapter?: ChapterId | RepairId;
  route?: string;
}
