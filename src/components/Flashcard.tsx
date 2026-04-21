import { useState } from "react";
import type { Difficulty } from "../lib/scoring";

interface Props {
  front: string;
  back: string;
  onMark?: (d: Difficulty) => void;
  currentDifficulty?: Difficulty | null;
}

export default function FlashcardView({ front, back, onMark, currentDifficulty }: Props) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="space-y-3">
      <div
        className="flip-card h-64 md:h-72 cursor-pointer select-none"
        onClick={() => setFlipped((f) => !f)}
      >
        <div className={`flip-inner ${flipped ? "flipped" : ""}`}>
          <div className="flip-face card flex flex-col items-center justify-center text-center bg-gradient-to-br from-brand-50 to-white">
            <div className="text-xs uppercase tracking-wider text-brand-500 font-bold mb-3">
              Front · click to flip
            </div>
            <div className="text-xl md:text-2xl font-bold text-brand-900 px-4">{front}</div>
          </div>
          <div className="flip-face flip-back card flex flex-col items-center justify-center text-center bg-gradient-to-br from-accent-yellow/10 to-white">
            <div className="text-xs uppercase tracking-wider text-accent-orange font-bold mb-3">
              Back · click to flip
            </div>
            <div className="text-base md:text-lg text-slate-800 px-4">{back}</div>
          </div>
        </div>
      </div>

      {onMark ? (
        <div className="flex gap-2 justify-center">
          {(["easy", "medium", "hard"] as Difficulty[]).map((d) => (
            <button
              key={d}
              className={`btn ${
                currentDifficulty === d
                  ? d === "easy"
                    ? "bg-accent-green text-white"
                    : d === "medium"
                    ? "bg-accent-yellow text-slate-900"
                    : "bg-accent-pink text-white"
                  : "btn-secondary"
              }`}
              onClick={() => onMark(d)}
            >
              {d}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
