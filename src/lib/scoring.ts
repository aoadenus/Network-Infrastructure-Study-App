import { load, save } from "./storage";

export type Difficulty = "easy" | "medium" | "hard";

export interface QuizAttempt {
  questionId: string;
  correct: boolean;
  at: number;
}

export interface FlashcardState {
  id: string;
  difficulty: Difficulty | null;
  seen: number;
  correct: number;
}

export interface ChapterProgress {
  chapter: string;
  studied: boolean;
  quizAttempts: number;
  quizCorrect: number;
  lastTouched: number;
}

export interface AppProgress {
  quizLog: QuizAttempt[];
  flashcards: Record<string, FlashcardState>;
  chapters: Record<string, ChapterProgress>;
  subnetDrill: { attempts: number; correct: number; bestStreak: number };
  games: {
    pacmanHighScore: number;
    flappyHighScore: number;
  };
  missedQuestionIds: string[]; // unique, freshest-last
  lastVisitedRoute?: string;
}

const KEY = "progress";

const defaultProgress: AppProgress = {
  quizLog: [],
  flashcards: {},
  chapters: {},
  subnetDrill: { attempts: 0, correct: 0, bestStreak: 0 },
  games: { pacmanHighScore: 0, flappyHighScore: 0 },
  missedQuestionIds: [],
};

export function getProgress(): AppProgress {
  const p = load<AppProgress>(KEY, defaultProgress);
  // hydrate missing keys from defaults (forward-compat)
  return {
    ...defaultProgress,
    ...p,
    subnetDrill: { ...defaultProgress.subnetDrill, ...(p.subnetDrill || {}) },
    games: { ...defaultProgress.games, ...(p.games || {}) },
    flashcards: p.flashcards || {},
    chapters: p.chapters || {},
    quizLog: p.quizLog || [],
    missedQuestionIds: p.missedQuestionIds || [],
  };
}

export function saveProgress(p: AppProgress): void {
  save(KEY, p);
}

export function recordQuizAttempt(questionId: string, correct: boolean, chapter: string): AppProgress {
  const p = getProgress();
  p.quizLog.push({ questionId, correct, at: Date.now() });
  if (p.quizLog.length > 500) p.quizLog.splice(0, p.quizLog.length - 500);

  const cp = p.chapters[chapter] ?? {
    chapter,
    studied: false,
    quizAttempts: 0,
    quizCorrect: 0,
    lastTouched: Date.now(),
  };
  cp.quizAttempts += 1;
  if (correct) cp.quizCorrect += 1;
  cp.lastTouched = Date.now();
  p.chapters[chapter] = cp;

  if (!correct) {
    const idx = p.missedQuestionIds.indexOf(questionId);
    if (idx !== -1) p.missedQuestionIds.splice(idx, 1);
    p.missedQuestionIds.push(questionId);
    if (p.missedQuestionIds.length > 50) p.missedQuestionIds.shift();
  } else {
    const idx = p.missedQuestionIds.indexOf(questionId);
    if (idx !== -1) p.missedQuestionIds.splice(idx, 1);
  }

  saveProgress(p);
  return p;
}

export function markChapterStudied(chapter: string): AppProgress {
  const p = getProgress();
  const cp = p.chapters[chapter] ?? {
    chapter,
    studied: false,
    quizAttempts: 0,
    quizCorrect: 0,
    lastTouched: Date.now(),
  };
  cp.studied = true;
  cp.lastTouched = Date.now();
  p.chapters[chapter] = cp;
  saveProgress(p);
  return p;
}

export function setFlashcardDifficulty(id: string, difficulty: Difficulty): AppProgress {
  const p = getProgress();
  const cur = p.flashcards[id] ?? { id, difficulty: null, seen: 0, correct: 0 };
  cur.difficulty = difficulty;
  cur.seen += 1;
  p.flashcards[id] = cur;
  saveProgress(p);
  return p;
}

export function recordSubnetDrill(correct: boolean, currentStreak: number): AppProgress {
  const p = getProgress();
  p.subnetDrill.attempts += 1;
  if (correct) p.subnetDrill.correct += 1;
  if (currentStreak > p.subnetDrill.bestStreak) {
    p.subnetDrill.bestStreak = currentStreak;
  }
  saveProgress(p);
  return p;
}

export function recordGameScore(game: "pacman" | "flappy", score: number): AppProgress {
  const p = getProgress();
  if (game === "pacman" && score > p.games.pacmanHighScore) {
    p.games.pacmanHighScore = score;
  } else if (game === "flappy" && score > p.games.flappyHighScore) {
    p.games.flappyHighScore = score;
  }
  saveProgress(p);
  return p;
}
