import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { chapters } from "../data/exam2Content";
import { repairModules } from "../data/foundationsRepair";
import { quizQuestions } from "../data/quizzes";
import type { QuizQuestion } from "../data/types";
import { getProgress, recordQuizAttempt } from "../lib/scoring";
import { shuffle } from "../lib/studyHelpers";

const filterOptions = [
  { value: "all", label: "All chapters" },
  ...chapters.map((chapter) => ({ value: chapter.id, label: chapter.title })),
  ...repairModules.map((module) => ({ value: module.id, label: `Repair - ${module.title}` })),
];

function buildList(filter: string, missedOnly: boolean, missedIds: string[]): QuizQuestion[] {
  let list = quizQuestions;

  if (missedOnly) {
    list = list.filter((question) => missedIds.includes(question.id));
  } else if (filter !== "all") {
    list = list.filter((question) => question.chapter === filter);
  }

  return shuffle(list);
}

export default function QuizPage() {
  const [params, setParams] = useSearchParams();
  const [filter, setFilter] = useState<string>(params.get("chapter") ?? "all");
  const [missed, setMissed] = useState<boolean>(params.get("missed") === "1");
  const [order, setOrder] = useState<QuizQuestion[]>(() => buildList("all", false, []));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [shortText, setShortText] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [results, setResults] = useState({ correct: 0, wrong: 0 });

  useEffect(() => {
    const progress = getProgress();
    setOrder(buildList(filter, missed, progress.missedQuestionIds));
    setIndex(0);
    setPicked(null);
    setShortText("");
    setRevealed(false);
    setResults({ correct: 0, wrong: 0 });
  }, [filter, missed]);

  const question = order[index];

  function submit() {
    if (!question) return;

    const correct =
      question.type === "short" ? picked === "right" : picked === question.answer;

    recordQuizAttempt(question.id, correct, String(question.chapter));
    setResults((current) => ({
      correct: current.correct + (correct ? 1 : 0),
      wrong: current.wrong + (correct ? 0 : 1),
    }));
    setRevealed(true);
  }

  function nextQuestion() {
    setIndex((value) => value + 1);
    setPicked(null);
    setShortText("");
    setRevealed(false);
  }

  function restartRound() {
    const progress = getProgress();
    setOrder(buildList(filter, missed, progress.missedQuestionIds));
    setIndex(0);
    setPicked(null);
    setShortText("");
    setRevealed(false);
    setResults({ correct: 0, wrong: 0 });
  }

  if (!question) {
    return (
      <div>
        <PageHeader title="Quiz mode" subtitle="Mixed exam-style quizzing." accent="blue" />
        <div className="card text-center">
          <h2 className="section-title">Round complete</h2>
          <p className="subtle mt-2">
            {results.correct} correct | {results.wrong} wrong
          </p>
          <button className="btn-primary mt-4" onClick={restartRound}>
            Restart round
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Quiz mode"
        subtitle="Each question shows the explanation after you answer, including why wrong choices are wrong."
        accent="blue"
        right={
          <div className="flex gap-2">
            <select
              value={filter}
              onChange={(event) => {
                const nextParams = new URLSearchParams(params);
                const nextFilter = event.target.value;

                setFilter(nextFilter);

                if (nextFilter === "all") {
                  nextParams.delete("chapter");
                } else {
                  nextParams.set("chapter", nextFilter);
                }

                setParams(nextParams);
              }}
              className="rounded-lg bg-white px-3 py-2 font-semibold text-brand-800"
            >
              {filterOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <label className="flex items-center gap-2 rounded-lg bg-white/15 px-3 text-sm font-semibold text-white">
              <input
                type="checkbox"
                checked={missed}
                onChange={(event) => {
                  const nextParams = new URLSearchParams(params);
                  const nextValue = event.target.checked;

                  setMissed(nextValue);

                  if (nextValue) nextParams.set("missed", "1");
                  else nextParams.delete("missed");

                  setParams(nextParams);
                }}
              />
              Missed only
            </label>
          </div>
        }
      />

      <div className="card mb-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="chip-blue">
            Q {index + 1} / {order.length}
          </span>
          <span className="subtle">
            Correct {results.correct} | Wrong {results.wrong}
          </span>
        </div>

        <h3 className="mb-4 text-lg font-bold text-brand-900">{question.prompt}</h3>

        {question.type !== "short" ? (
          <div className="space-y-2">
            {(question.choices ?? []).map((choice) => {
              const isPicked = picked === choice;
              const isCorrect = revealed && choice === question.answer;
              const isWrong = revealed && isPicked && choice !== question.answer;

              return (
                <button
                  key={choice}
                  disabled={revealed}
                  className={`w-full rounded-xl border p-3 text-left font-medium transition ${
                    isCorrect
                      ? "border-emerald-400 bg-emerald-50 text-emerald-900"
                      : isWrong
                        ? "border-rose-400 bg-rose-50 text-rose-900"
                        : isPicked
                          ? "border-brand-400 bg-brand-50 text-brand-900"
                          : "border-slate-200 bg-white hover:border-brand-300"
                  }`}
                  onClick={() => setPicked(choice)}
                >
                  {choice}
                </button>
              );
            })}
          </div>
        ) : (
          <div>
            <textarea
              className="min-h-[140px] w-full rounded-xl border border-slate-200 p-3"
              placeholder="Write your answer in your own words..."
              value={shortText}
              onChange={(event) => setShortText(event.target.value)}
              disabled={revealed}
            />

            {revealed ? (
              <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                <div className="font-bold text-emerald-900">Model answer</div>
                <div className="mt-1 text-emerald-900/90">{question.answer}</div>
              </div>
            ) : (
              <div className="mt-3 flex gap-2">
                <button
                  className="btn bg-emerald-600 text-white hover:bg-emerald-700"
                  onClick={() => setPicked("right")}
                >
                  Self-grade: I had it
                </button>
                <button
                  className="btn bg-rose-600 text-white hover:bg-rose-700"
                  onClick={() => setPicked("wrong")}
                >
                  Self-grade: I missed it
                </button>
              </div>
            )}
          </div>
        )}

        {revealed ? (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3">
            <div className="font-bold text-amber-900">Why</div>
            <div className="mt-1 text-amber-900/90">{question.explanation}</div>
          </div>
        ) : null}

        <div className="mt-4 flex justify-between">
          {!revealed ? (
            <button className="btn-primary" disabled={picked === null} onClick={submit}>
              Submit
            </button>
          ) : (
            <button className="btn-primary" onClick={nextQuestion}>
              Next
            </button>
          )}
          <span className="subtle">{question.type.toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
}
