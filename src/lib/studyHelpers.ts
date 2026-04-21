import { chapters } from "../data/exam2Content";
import { repairModules } from "../data/foundationsRepair";
import type { AppProgress } from "./scoring";

export interface WeakArea {
  id: string;
  label: string;
  reason: string;
  cta: string; // route
}

// Produce a prioritized list of "things the student should fix next".
export function computeWeakAreas(p: AppProgress): WeakArea[] {
  const areas: WeakArea[] = [];

  // 1. Chapter accuracy below 70%
  for (const c of chapters) {
    const cp = p.chapters[c.id];
    if (cp && cp.quizAttempts >= 3) {
      const acc = cp.quizCorrect / cp.quizAttempts;
      if (acc < 0.7) {
        areas.push({
          id: `weak-${c.id}`,
          label: c.title,
          reason: `Quiz accuracy ${Math.round(acc * 100)}% — below 70% after ${cp.quizAttempts} attempts.`,
          cta: `/study/${c.id}`,
        });
      }
    }
  }

  // 2. Subnetting drill accuracy
  if (p.subnetDrill.attempts >= 5) {
    const acc = p.subnetDrill.correct / p.subnetDrill.attempts;
    if (acc < 0.75) {
      areas.push({
        id: "weak-subnetting",
        label: "Subnetting drill",
        reason: `Drill accuracy ${Math.round(acc * 100)}% across ${p.subnetDrill.attempts} attempts — practice more.`,
        cta: `/subnetting`,
      });
    }
  } else {
    areas.push({
      id: "weak-subnetting-unpracticed",
      label: "Subnetting drill",
      reason: "You haven't completed 5+ drills yet. Subnetting was missed on Exam 1 — start here.",
      cta: `/subnetting`,
    });
  }

  // 3. Repair modules that haven't been studied
  const defaultRepair = ["mta-vs-mua", "subnetting-basics", "binary-to-decimal", "device-id"];
  for (const rid of defaultRepair) {
    const r = repairModules.find((x) => x.id === rid);
    if (!r) continue;
    const cp = p.chapters[rid];
    if (!cp || !cp.studied) {
      areas.push({
        id: `weak-${rid}`,
        label: r.title,
        reason: "Flagged as a known weak area from Exam 1 — review the repair module.",
        cta: `/repair/${rid}`,
      });
    }
  }

  // 4. Missed questions pending review
  if (p.missedQuestionIds.length >= 3) {
    areas.push({
      id: "weak-missed",
      label: "Missed questions",
      reason: `${p.missedQuestionIds.length} questions you got wrong are waiting for review.`,
      cta: `/quiz?missed=1`,
    });
  }

  // dedupe
  const seen = new Set<string>();
  return areas.filter((a) => {
    if (seen.has(a.id)) return false;
    seen.add(a.id);
    return true;
  });
}

export function chapterProgressPct(p: AppProgress, chapter: string): number {
  const cp = p.chapters[chapter];
  if (!cp) return 0;
  let score = 0;
  if (cp.studied) score += 40;
  if (cp.quizAttempts > 0) {
    score += Math.min(30, cp.quizAttempts * 5);
    score += Math.min(30, (cp.quizCorrect / cp.quizAttempts) * 30);
  }
  return Math.min(100, Math.round(score));
}

export function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function lastStudiedLabel(p: AppProgress): string | null {
  const entries = Object.values(p.chapters).sort((a, b) => b.lastTouched - a.lastTouched);
  if (entries.length === 0) return null;
  const latest = entries[0];
  const ch = chapters.find((c) => c.id === latest.chapter);
  if (ch) return ch.title;
  const rep = repairModules.find((r) => r.id === latest.chapter);
  if (rep) return `Repair: ${rep.title}`;
  return latest.chapter;
}
