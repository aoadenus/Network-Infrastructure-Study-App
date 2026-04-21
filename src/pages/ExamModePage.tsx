import { useEffect, useMemo, useState } from "react";
import PageHeader from "../components/PageHeader";
import { quizQuestions } from "../data/quizzes";
import { shuffle } from "../lib/studyHelpers";
import { recordQuizAttempt } from "../lib/scoring";
import type { QuizQuestion } from "../data/types";

const EXAM_MINUTES = 30;
const EXAM_QUESTIONS = 20;

export default function ExamModePage() {
  const [started, setStarted] = useState(false);
  const [order, setOrder] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(EXAM_MINUTES * 60);
  const [submitted, setSubmitted] = useState(false);

  const total = order.length;
  const answeredCount = Object.values(answers).filter((a) => a && a.trim().length > 0).length;

  useEffect(() => {
    if (!started || submitted) return;
    if (secondsLeft <= 0) {
      submitExam();
      return;
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, submitted, secondsLeft]);

  function start() {
    const eligible = quizQuestions.filter((q) => q.type !== "short");
    const list = shuffle(eligible).slice(0, EXAM_QUESTIONS);
    setOrder(list);
    setAnswers({});
    setSecondsLeft(EXAM_MINUTES * 60);
    setStarted(true);
    setSubmitted(false);
  }

  function submitExam() {
    setSubmitted(true);
    for (const q of order) {
      const a = answers[q.id];
      if (!a) continue;
      recordQuizAttempt(q.id, a === q.answer, String(q.chapter));
    }
  }

  const score = useMemo(() => {
    if (!submitted) return 0;
    return order.reduce((acc, q) => acc + (answers[q.id] === q.answer ? 1 : 0), 0);
  }, [submitted, order, answers]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  if (!started) {
    return (
      <div>
        <PageHeader
          title="Timed Exam Mode"
          subtitle={`${EXAM_QUESTIONS} mixed multiple-choice / true-false questions. ${EXAM_MINUTES}-minute timer. Questions are randomized.`}
          accent="pink"
        />
        <div className="card text-center">
          <button className="btn-primary text-lg" onClick={start}>
            Start exam
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Timed Exam Mode"
        accent="pink"
        right={
          <div className="text-right">
            <div className="text-3xl font-extrabold">{mm}:{ss}</div>
            <div className="text-xs uppercase tracking-wider opacity-90">
              Answered {answeredCount}/{total}
            </div>
          </div>
        }
      />

      {!submitted ? (
        <div className="space-y-4">
          {order.map((q, i) => (
            <div key={q.id} className="card">
              <div className="flex items-center justify-between mb-3">
                <span className="chip-blue">Q {i + 1}</span>
                <span className="subtle">{q.type.toUpperCase()}</span>
              </div>
              <div className="font-semibold text-brand-900 mb-3">{q.prompt}</div>
              <div className="space-y-2">
                {(q.choices ?? []).map((c) => (
                  <label
                    key={c}
                    className={`block rounded-xl border p-3 cursor-pointer ${
                      answers[q.id] === c
                        ? "bg-brand-50 border-brand-400"
                        : "bg-white border-slate-200 hover:border-brand-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      className="mr-2"
                      checked={answers[q.id] === c}
                      onChange={() => setAnswers((a) => ({ ...a, [q.id]: c }))}
                    />
                    {c}
                  </label>
                ))}
              </div>
            </div>
          ))}
          <div className="flex justify-end">
            <button className="btn-primary" onClick={submitExam}>
              Submit exam
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="card text-center bg-gradient-to-br from-brand-50 to-white">
            <h2 className="section-title">Score: {score} / {total} ({Math.round((score / total) * 100)}%)</h2>
            <p className="subtle mt-1">Time remaining when submitted: {mm}:{ss}</p>
            <div className="mt-3 flex justify-center gap-2">
              <button className="btn-primary" onClick={start}>
                New exam
              </button>
            </div>
          </div>
          {order.map((q, i) => {
            const got = answers[q.id];
            const correct = got === q.answer;
            return (
              <div key={q.id} className={`card ${correct ? "border-emerald-300" : "border-rose-300"}`}>
                <div className="flex items-center justify-between">
                  <span className="chip-blue">Q {i + 1}</span>
                  <span className={`chip ${correct ? "chip-green" : "chip-red"}`}>
                    {correct ? "Correct" : "Wrong"}
                  </span>
                </div>
                <div className="font-semibold text-brand-900 mt-2">{q.prompt}</div>
                <div className="mt-2 text-sm">
                  Your answer: <span className={correct ? "text-emerald-700 font-semibold" : "text-rose-700 font-semibold"}>{got ?? "(none)"}</span>
                </div>
                {!correct ? (
                  <div className="mt-1 text-sm">
                    Correct: <span className="text-emerald-700 font-semibold">{q.answer}</span>
                  </div>
                ) : null}
                <div className="mt-2 text-sm bg-amber-50 border border-amber-200 rounded-lg p-2 text-amber-900/90">
                  {q.explanation}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
