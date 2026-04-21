import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import FlashcardView from "../components/Flashcard";
import PageHeader from "../components/PageHeader";
import { chapters } from "../data/exam2Content";
import { flashcards } from "../data/flashcards";
import { repairModules } from "../data/foundationsRepair";
import { getProgress, setFlashcardDifficulty, type Difficulty } from "../lib/scoring";
import { shuffle } from "../lib/studyHelpers";

const filterOptions = [
  { value: "all", label: "All" },
  { value: "exam", label: "Exam topics only" },
  { value: "repair", label: "Repair only" },
  ...chapters.map((chapter) => ({ value: chapter.id, label: chapter.title })),
  ...repairModules.map((module) => ({ value: module.id, label: `Repair - ${module.title}` })),
];

export default function FlashcardsPage() {
  const [params, setParams] = useSearchParams();
  const [filter, setFilter] = useState<string>(params.get("chapter") ?? "all");
  const [showHardOnly, setShowHardOnly] = useState(false);
  const [shuffled, setShuffled] = useState(false);
  const [index, setIndex] = useState(0);

  const progress = getProgress();

  const list = useMemo(() => {
    let current = flashcards;

    if (filter === "exam") {
      current = current.filter((card) => chapters.some((chapter) => chapter.id === card.chapter));
    } else if (filter === "repair") {
      current = current.filter((card) =>
        repairModules.some((module) => module.id === card.chapter),
      );
    } else if (filter !== "all") {
      current = current.filter((card) => card.chapter === filter);
    }

    if (showHardOnly) {
      current = current.filter((card) => progress.flashcards[card.id]?.difficulty === "hard");
    }

    return shuffled ? shuffle(current) : current;
  }, [filter, progress.flashcards, showHardOnly, shuffled]);

  const card = list[index % Math.max(list.length, 1)];

  function moveNext() {
    setIndex((value) => value + 1);
  }

  function movePrev() {
    setIndex((value) => Math.max(0, value - 1));
  }

  function mark(difficulty: Difficulty) {
    if (!card) return;
    setFlashcardDifficulty(card.id, difficulty);
    moveNext();
  }

  return (
    <div>
      <PageHeader
        title="Flashcards"
        subtitle="Flip the card, then mark how well you knew it. The app remembers your difficulty rating per card so you can review hard cards only."
        accent="green"
      />

      <div className="card mb-6 flex flex-wrap items-end gap-3">
        <div>
          <label className="text-xs font-bold text-slate-600">Filter</label>
          <select
            value={filter}
            onChange={(event) => {
              const nextParams = new URLSearchParams(params);
              const nextFilter = event.target.value;

              setFilter(nextFilter);
              setIndex(0);

              if (nextFilter === "all") {
                nextParams.delete("chapter");
              } else {
                nextParams.set("chapter", nextFilter);
              }

              setParams(nextParams);
            }}
            className="mt-1 block rounded-lg border border-brand-200 bg-white px-3 py-2"
          >
            {filterOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <input
            type="checkbox"
            checked={showHardOnly}
            onChange={(event) => {
              setShowHardOnly(event.target.checked);
              setIndex(0);
            }}
          />
          Show hard cards only
        </label>

        <button
          className="btn-secondary"
          onClick={() => {
            setShuffled((value) => !value);
            setIndex(0);
          }}
        >
          {shuffled ? "Unshuffle" : "Shuffle"}
        </button>

        <div className="ml-auto text-sm subtle">
          {list.length} cards | card {Math.min(index + 1, list.length)} of {list.length}
        </div>
      </div>

      {card ? (
        <>
          <FlashcardView
            front={card.front}
            back={card.back}
            onMark={mark}
            currentDifficulty={progress.flashcards[card.id]?.difficulty ?? null}
          />

          <div className="mt-4 flex justify-between">
            <button className="btn-secondary" onClick={movePrev}>
              Prev
            </button>
            <button className="btn-primary" onClick={moveNext}>
              Next
            </button>
          </div>
        </>
      ) : (
        <div className="card text-center subtle">No cards match this filter.</div>
      )}
    </div>
  );
}
