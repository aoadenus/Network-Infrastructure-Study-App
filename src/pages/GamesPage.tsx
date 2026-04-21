import { useState } from "react";
import PageHeader from "../components/PageHeader";
import StatTile from "../components/StatTile";
import { gameIdeas } from "../data/gameQuestionSets";
import FlappyGame from "../games/flappy/FlappyGame";
import PacmanGame from "../games/pacman/PacmanGame";
import { getProgress } from "../lib/scoring";

type GameTab = "maze" | "flight";
type FocusPack = "all" | "ch6" | "ch7" | "ch8" | "ch9" | "ch11" | "repair";
type FlightMode = "study" | "arcade";

const focusOptions: Array<{ value: FocusPack; label: string }> = [
  { value: "all", label: "Mixed pack" },
  { value: "ch6", label: "Chapter 6" },
  { value: "ch7", label: "Chapter 7" },
  { value: "ch8", label: "Chapter 8" },
  { value: "ch9", label: "Chapter 9" },
  { value: "ch11", label: "Chapter 11" },
  { value: "repair", label: "Repair topics" },
];

export default function GamesPage() {
  const [activeGame, setActiveGame] = useState<GameTab>("maze");
  const [focus, setFocus] = useState<FocusPack>("all");
  const [flightMode, setFlightMode] = useState<FlightMode>("study");
  const [, setRefreshTick] = useState(0);
  const progress = getProgress();

  return (
    <div>
      <PageHeader
        title="Real games mode"
        subtitle="The games now teach as they run: chapter focus packs, debrief cards, confusion warnings, and direct links back into the related study pages."
        accent="green"
      />

      <section className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatTile label="Maze high score" value={progress.games.pacmanHighScore} color="green" />
        <StatTile label="Flight high score" value={progress.games.flappyHighScore} color="blue" />
        <StatTile label="Maze method" value="Concept sorting" hint="Targets + debrief" color="yellow" />
        <StatTile label="Flight method" value="Gate recall" hint="Explanation after each gate" color="pink" />
      </section>

      <div className="card mb-6 flex flex-wrap items-end gap-3">
        <div>
          <label className="text-xs font-bold text-slate-600">Game</label>
          <div className="mt-1 flex gap-2">
            <button
              className={activeGame === "maze" ? "btn-primary" : "btn-secondary"}
              onClick={() => setActiveGame("maze")}
            >
              Network Maze
            </button>
            <button
              className={activeGame === "flight" ? "btn-primary" : "btn-secondary"}
              onClick={() => setActiveGame("flight")}
            >
              CIDR Flight
            </button>
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-slate-600">Focus pack</label>
          <select
            value={focus}
            onChange={(event) => setFocus(event.target.value as FocusPack)}
            className="mt-1 block rounded-lg border border-brand-200 bg-white px-3 py-2"
          >
            {focusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {activeGame === "flight" ? (
          <div>
            <label className="text-xs font-bold text-slate-600">Flight mode</label>
            <div className="mt-1 flex gap-2">
              <button
                className={flightMode === "study" ? "btn-primary" : "btn-secondary"}
                onClick={() => setFlightMode("study")}
              >
                Study
              </button>
              <button
                className={flightMode === "arcade" ? "btn-primary" : "btn-secondary"}
                onClick={() => setFlightMode("arcade")}
              >
                Arcade
              </button>
            </div>
          </div>
        ) : (
          <div className="max-w-sm rounded-2xl border border-brand-100 bg-brand-50/60 p-4 text-sm text-slate-700">
            Maze mode now shows the lesson, the confusion trap, target concepts, and a round
            debrief before you move on.
          </div>
        )}
      </div>

      <div className="mb-6 grid gap-4 md:grid-cols-2">
        <div className="card border-emerald-200 bg-emerald-50/50">
          <div className="chip-green mb-2">Pac-Man style</div>
          <h3 className="text-lg font-bold text-emerald-900">Network Maze</h3>
          <p className="mt-2 text-sm text-emerald-900/80">
            This is now a concept-sorting and sequence-building game. Ordered rounds teach design
            phases and risk-assessment steps, while free-form rounds reinforce device roles, CIA,
            subnet facts, WAN tradeoffs, and repair topics.
          </p>
        </div>

        <div className="card border-brand-200 bg-brand-50/50">
          <div className="chip-blue mb-2">Flappy style</div>
          <h3 className="text-lg font-bold text-brand-900">CIDR Flight</h3>
          <p className="mt-2 text-sm text-brand-900/80">
            Study mode pauses after every gate and explains the answer. Arcade mode keeps the pace
            up once you already know the concept and want faster recall reps.
          </p>
        </div>
      </div>

      {activeGame === "maze" ? (
        <PacmanGame
          key={`maze-${focus}`}
          focus={focus}
          onScoreSaved={() => setRefreshTick((value) => value + 1)}
        />
      ) : (
        <FlappyGame
          key={`flight-${focus}-${flightMode}`}
          focus={focus}
          mode={flightMode}
          onScoreSaved={() => setRefreshTick((value) => value + 1)}
        />
      )}

      <section className="mt-8">
        <h2 className="section-title">Next Game Ideas</h2>
        <p className="subtle mt-2">
          These are stronger future directions than more flashcards with animations. Each one is
          built around the concepts that still need deliberate practice.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {gameIdeas.map((idea) => (
            <div key={idea.id} className="card">
              <div className="chip-purple mb-2">{idea.genre}</div>
              <h3 className="text-lg font-bold text-brand-900">{idea.title}</h3>
              <div className="mt-1 text-sm font-semibold text-brand-700">{idea.focus}</div>
              <p className="mt-2 text-sm text-slate-700">{idea.pitch}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
