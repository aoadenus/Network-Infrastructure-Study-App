import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { pacmanRounds, type PacManRound } from "../../data/gameQuestionSets";
import { recordGameScore } from "../../lib/scoring";

const MAZE = [
  "#################",
  "#.....#...#.....#",
  "#.###.#.#.#.###.#",
  "#.#.............#",
  "#.#.###.#.###.#.#",
  "#.....#.G.#.....#",
  "###.#.#####.#.###",
  "#.#.#...P...#.#.#",
  "#.#.#.#####.#.#.#",
  "#.....#...#.....#",
  "#.###.#.#.#.###.#",
  "#.....#...#.....#",
  "#################",
];

const TILE = 32;
const COLS = MAZE[0].length;
const ROWS = MAZE.length;
const WIDTH = COLS * TILE;
const HEIGHT = ROWS * TILE;
const PLAYER_SPEED = 145;
const GHOST_SPEED = 96;
const PLAYER_RADIUS = TILE * 0.38;
const GHOST_RADIUS = TILE * 0.36;
const INVULNERABLE_MS = 1200;

type Direction = "up" | "down" | "left" | "right" | "none";

interface Pellet {
  col: number;
  row: number;
  word: string;
  correct: boolean;
  eaten: boolean;
}

interface Ghost {
  x: number;
  y: number;
  dir: Direction;
  color: string;
}

interface Player {
  x: number;
  y: number;
  dir: Direction;
  nextDir: Direction;
}

interface RoundReview {
  round: PacManRound;
  mistakes: string[];
}

interface PacmanGameProps {
  focus?: string;
  onScoreSaved?: () => void;
}

function isRepairChapter(chapter: string) {
  return !chapter.startsWith("ch");
}

function isWall(col: number, row: number) {
  if (row < 0 || row >= ROWS || col < 0 || col >= COLS) return true;
  return MAZE[row][col] === "#";
}

function canOccupy(x: number, y: number, radius = PLAYER_RADIUS) {
  const checks = [
    [x - radius, y - radius],
    [x + radius, y - radius],
    [x - radius, y + radius],
    [x + radius, y + radius],
  ];

  for (const [checkX, checkY] of checks) {
    const col = Math.floor(checkX / TILE);
    const row = Math.floor(checkY / TILE);
    if (isWall(col, row)) return false;
  }

  return true;
}

function getCell(marker: "P" | "G") {
  for (let row = 0; row < ROWS; row += 1) {
    for (let col = 0; col < COLS; col += 1) {
      if (MAZE[row][col] === marker) {
        return { col, row };
      }
    }
  }

  return marker === "P" ? { col: 1, row: 1 } : { col: 8, row: 5 };
}

function trimLabel(word: string) {
  return word.length > 10 ? `${word.slice(0, 9)}.` : word;
}

function shuffle<T>(items: T[]) {
  const copy = items.slice();
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function buildPellets(round: PacManRound) {
  const slots: Array<{ col: number; row: number }> = [];
  for (let row = 0; row < ROWS; row += 1) {
    for (let col = 0; col < COLS; col += 1) {
      if (MAZE[row][col] === ".") {
        slots.push({ col, row });
      }
    }
  }

  const chosenSlots = shuffle(slots).slice(0, 14);
  const desiredCorrectCount = round.correctSet.length;
  const desiredWrongCount = Math.max(0, chosenSlots.length - desiredCorrectCount);

  const wrongWords: string[] = [];
  while (wrongWords.length < desiredWrongCount) {
    wrongWords.push(...shuffle(round.wrongSet));
  }

  const payload = shuffle([
    ...round.correctSet.map((word) => ({ word, correct: true })),
    ...wrongWords.slice(0, desiredWrongCount).map((word) => ({ word, correct: false })),
  ]);

  return chosenSlots.map((slot, index) => ({
    col: slot.col,
    row: slot.row,
    word: payload[index].word,
    correct: payload[index].correct,
    eaten: false,
  }));
}

function dx(direction: Direction) {
  if (direction === "left") return -1;
  if (direction === "right") return 1;
  return 0;
}

function dy(direction: Direction) {
  if (direction === "up") return -1;
  if (direction === "down") return 1;
  return 0;
}

function opposite(direction: Direction) {
  if (direction === "up") return "down";
  if (direction === "down") return "up";
  if (direction === "left") return "right";
  if (direction === "right") return "left";
  return "none";
}

export default function PacmanGame({ focus = "all", onScoreSaved }: PacmanGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const roundPool = useMemo(() => {
    const filtered =
      focus === "all"
        ? pacmanRounds
        : focus === "repair"
          ? pacmanRounds.filter((round) => isRepairChapter(round.chapter))
          : pacmanRounds.filter((round) => round.chapter === focus);

    return filtered.length > 0 ? filtered : pacmanRounds;
  }, [focus]);

  const [roundIndex, setRoundIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [paused, setPaused] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [status, setStatus] = useState("Collect the correct concepts and avoid the distractors.");
  const [collectedCorrect, setCollectedCorrect] = useState(0);
  const [targetCorrect, setTargetCorrect] = useState(0);
  const [mistakes, setMistakes] = useState<string[]>([]);
  const [orderedStep, setOrderedStep] = useState(0);
  const [review, setReview] = useState<RoundReview | null>(null);

  const round = roundPool[roundIndex % roundPool.length];

  const playerRef = useRef<Player>({ x: 0, y: 0, dir: "none", nextDir: "none" });
  const ghostsRef = useRef<Ghost[]>([]);
  const pelletsRef = useRef<Pellet[]>([]);
  const scoreRef = useRef(0);
  const livesRef = useRef(3);
  const invulnerableUntilRef = useRef(0);
  const flashRef = useRef<{ text: string; color: string; until: number } | null>(null);
  const targetCorrectRef = useRef(0);
  const orderedStepRef = useRef(0);
  const reviewRef = useRef<RoundReview | null>(null);

  function saveHighScore() {
    recordGameScore("pacman", scoreRef.current);
    onScoreSaved?.();
  }

  function addMistake(label: string) {
    setMistakes((current) => {
      const next = current.includes(label) ? current : [...current, label];
      return next.slice(-4);
    });
  }

  function updateScore(updater: (value: number) => number) {
    const nextScore = updater(scoreRef.current);
    scoreRef.current = nextScore;
    setScore(nextScore);
  }

  function updateLives(nextLives: number) {
    livesRef.current = nextLives;
    setLives(nextLives);
  }

  function resetPlayerPosition() {
    const start = getCell("P");
    playerRef.current = {
      x: start.col * TILE + TILE / 2,
      y: start.row * TILE + TILE / 2,
      dir: "none",
      nextDir: "none",
    };
  }

  function initRound() {
    resetPlayerPosition();
    pelletsRef.current = buildPellets(round);
    ghostsRef.current = (() => {
      const spawn = getCell("G");
      const centerX = spawn.col * TILE + TILE / 2;
      const centerY = spawn.row * TILE + TILE / 2;
      return [
        { x: centerX, y: centerY, dir: "left", color: "#ff5d8f" },
        { x: centerX + TILE, y: centerY, dir: "up", color: "#9b5de5" },
        { x: centerX - TILE, y: centerY, dir: "right", color: "#ffd166" },
      ];
    })();

    const nextTarget = pelletsRef.current.filter((pellet) => pellet.correct).length;
    targetCorrectRef.current = nextTarget;
    setTargetCorrect(nextTarget);
    setCollectedCorrect(0);
    setMistakes([]);
    setOrderedStep(0);
    orderedStepRef.current = 0;
    invulnerableUntilRef.current = 0;
    setStatus(round.lesson);
    setReview(null);
    reviewRef.current = null;
  }

  function completeRound() {
    const bonus = 30 + round.correctSet.length * 4;
    updateScore((value) => value + bonus);
    setStatus(`Round clear. Bonus +${bonus}. Review what you just practiced.`);
    flashRef.current = {
      text: `Round clear +${bonus}`,
      color: "#06d6a0",
      until: performance.now() + 1000,
    };

    const nextReview = { round, mistakes };
    setReview(nextReview);
    reviewRef.current = nextReview;
  }

  function handleGhostHit(now: number) {
    if (now < invulnerableUntilRef.current || reviewRef.current || gameOver) return;

    invulnerableUntilRef.current = now + INVULNERABLE_MS;
    resetPlayerPosition();
    addMistake("Ghost collision");
    flashRef.current = {
      text: "Ghost hit -1 life",
      color: "#ff5d8f",
      until: now + 900,
    };
    setStatus(round.confusion);

    const nextLives = livesRef.current - 1;
    updateLives(nextLives);

    if (nextLives <= 0) {
      setGameOver(true);
      setStatus("Game over. Review the chapter notes, then replay the same focus pack.");
      saveHighScore();
    }
  }

  function restartGame() {
    if (scoreRef.current > 0) saveHighScore();

    scoreRef.current = 0;
    livesRef.current = 3;
    setScore(0);
    setLives(3);
    setGameOver(false);
    setPaused(false);
    setRoundIndex(0);
    setStatus("Collect the correct concepts and avoid the distractors.");
    initRound();
  }

  function continueAfterReview() {
    setReview(null);
    reviewRef.current = null;
    setRoundIndex((value) => value + 1);
  }

  useEffect(() => {
    initRound();
  }, [round, focus]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const key = event.key.toLowerCase();

      if (key === " ") {
        event.preventDefault();
        if (!review) setPaused((value) => !value);
        return;
      }

      if (review) return;

      if (key === "arrowup" || key === "w") playerRef.current.nextDir = "up";
      else if (key === "arrowdown" || key === "s") playerRef.current.nextDir = "down";
      else if (key === "arrowleft" || key === "a") playerRef.current.nextDir = "left";
      else if (key === "arrowright" || key === "d") playerRef.current.nextDir = "right";
      else return;

      event.preventDefault();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [review]);

  useEffect(() => {
    const context = canvasRef.current?.getContext("2d");
    if (!context) return;

    let animationFrame = 0;
    let lastTime = performance.now();
    let mouthPhase = 0;

    const moveEntity = (
      x: number,
      y: number,
      direction: Direction,
      speed: number,
      deltaMs: number,
      radius: number,
    ) => {
      const distance = (speed * deltaMs) / 1000;
      const nextX = x + dx(direction) * distance;
      const nextY = y + dy(direction) * distance;

      if (canOccupy(nextX, nextY, radius)) {
        return { moved: true, x: nextX, y: nextY };
      }

      return { moved: false, x, y };
    };

    const chooseGhostDirection = (ghost: Ghost) => {
      const options = shuffle(
        ["up", "down", "left", "right"].filter(
          (direction): direction is Exclude<Direction, "none"> =>
            direction !== opposite(ghost.dir),
        ),
      );

      const alignedToGrid =
        Math.abs(((ghost.x - TILE / 2) % TILE)) < 2 &&
        Math.abs(((ghost.y - TILE / 2) % TILE)) < 2;

      if (!alignedToGrid && ghost.dir !== "none") return ghost.dir;

      for (const option of options) {
        const attempt = moveEntity(ghost.x, ghost.y, option, GHOST_SPEED, 40, GHOST_RADIUS);
        if (attempt.moved) return option;
      }

      return ghost.dir;
    };

    const tick = (now: number, deltaMs: number) => {
      if (reviewRef.current) return;

      const player = playerRef.current;

      if (player.nextDir !== "none" && player.nextDir !== player.dir) {
        const turnAttempt = moveEntity(
          player.x,
          player.y,
          player.nextDir,
          PLAYER_SPEED,
          deltaMs,
          PLAYER_RADIUS,
        );
        if (turnAttempt.moved) {
          player.x = turnAttempt.x;
          player.y = turnAttempt.y;
          player.dir = player.nextDir;
          player.nextDir = "none";
        } else if (player.dir !== "none") {
          const forwardAttempt = moveEntity(
            player.x,
            player.y,
            player.dir,
            PLAYER_SPEED,
            deltaMs,
            PLAYER_RADIUS,
          );
          if (forwardAttempt.moved) {
            player.x = forwardAttempt.x;
            player.y = forwardAttempt.y;
          } else {
            player.dir = "none";
          }
        }
      } else if (player.dir !== "none") {
        const forwardAttempt = moveEntity(
          player.x,
          player.y,
          player.dir,
          PLAYER_SPEED,
          deltaMs,
          PLAYER_RADIUS,
        );
        if (forwardAttempt.moved) {
          player.x = forwardAttempt.x;
          player.y = forwardAttempt.y;
        } else {
          player.dir = "none";
        }
      }

      for (const pellet of pelletsRef.current) {
        if (pellet.eaten) continue;

        const pelletX = pellet.col * TILE + TILE / 2;
        const pelletY = pellet.row * TILE + TILE / 2;
        const hit =
          Math.abs(player.x - pelletX) < TILE * 0.42 &&
          Math.abs(player.y - pelletY) < TILE * 0.42;

        if (!hit) continue;

        if (pellet.correct && round.ordered) {
          const expected = round.correctSet[orderedStepRef.current];
          if (pellet.word !== expected) {
            updateScore((value) => Math.max(0, value - 6));
            addMistake(`Out of order: ${pellet.word}`);
            setStatus(`Order matters: collect "${expected}" next.`);
            flashRef.current = {
              text: `Need ${expected}`,
              color: "#ff5d8f",
              until: now + 900,
            };
            continue;
          }
        }

        pellet.eaten = true;

        if (pellet.correct) {
          updateScore((value) => value + 10);
          flashRef.current = {
            text: `+10 ${pellet.word}`,
            color: "#06d6a0",
            until: now + 700,
          };

          if (round.ordered) {
            const nextOrdered = orderedStepRef.current + 1;
            orderedStepRef.current = nextOrdered;
            setOrderedStep(nextOrdered);
          }

          setCollectedCorrect((value) => {
            const nextValue = value + 1;
            if (nextValue >= targetCorrectRef.current) {
              completeRound();
            }
            return nextValue;
          });
        } else {
          updateScore((value) => Math.max(0, value - 5));
          addMistake(pellet.word);
          flashRef.current = {
            text: `-5 ${pellet.word}`,
            color: "#ff5d8f",
            until: now + 700,
          };
          setStatus(round.confusion);
        }
      }

      for (const ghost of ghostsRef.current) {
        const chosenDirection = chooseGhostDirection(ghost);
        const ghostStep = moveEntity(
          ghost.x,
          ghost.y,
          chosenDirection,
          GHOST_SPEED,
          deltaMs,
          GHOST_RADIUS,
        );

        if (ghostStep.moved) {
          ghost.x = ghostStep.x;
          ghost.y = ghostStep.y;
          ghost.dir = chosenDirection;
        } else {
          ghost.dir = "none";
        }

        if (
          Math.abs(player.x - ghost.x) < TILE * 0.55 &&
          Math.abs(player.y - ghost.y) < TILE * 0.55
        ) {
          handleGhostHit(now);
        }
      }
    };

    const draw = (now: number) => {
      context.clearRect(0, 0, WIDTH, HEIGHT);
      context.fillStyle = "#081024";
      context.fillRect(0, 0, WIDTH, HEIGHT);

      for (let row = 0; row < ROWS; row += 1) {
        for (let col = 0; col < COLS; col += 1) {
          if (MAZE[row][col] !== "#") continue;
          const x = col * TILE;
          const y = row * TILE;
          context.fillStyle = "#2355d8";
          context.fillRect(x + 2, y + 2, TILE - 4, TILE - 4);
          context.strokeStyle = "#9fc4ff";
          context.lineWidth = 2;
          context.strokeRect(x + 2, y + 2, TILE - 4, TILE - 4);
        }
      }

      context.font = "bold 10px Inter, sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";

      for (const pellet of pelletsRef.current) {
        if (pellet.eaten) continue;

        const x = pellet.col * TILE + TILE / 2;
        const y = pellet.row * TILE + TILE / 2;
        context.fillStyle = pellet.correct ? "rgba(6, 214, 160, 0.18)" : "rgba(255, 93, 143, 0.14)";
        context.beginPath();
        context.arc(x, y, TILE * 0.42, 0, Math.PI * 2);
        context.fill();

        context.fillStyle = pellet.correct ? "#ccffed" : "#ffd0df";
        context.fillText(trimLabel(pellet.word), x, y);
      }

      for (const ghost of ghostsRef.current) {
        context.fillStyle = ghost.color;
        context.beginPath();
        context.arc(ghost.x, ghost.y, GHOST_RADIUS, Math.PI, Math.PI * 2);
        context.lineTo(ghost.x + GHOST_RADIUS, ghost.y + GHOST_RADIUS);
        for (let tooth = 0; tooth < 4; tooth += 1) {
          context.lineTo(
            ghost.x + GHOST_RADIUS - tooth * TILE * 0.18 - TILE * 0.05,
            ghost.y + TILE * 0.26,
          );
          context.lineTo(
            ghost.x + GHOST_RADIUS - tooth * TILE * 0.18 - TILE * 0.15,
            ghost.y + GHOST_RADIUS,
          );
        }
        context.lineTo(ghost.x - GHOST_RADIUS, ghost.y + GHOST_RADIUS);
        context.fill();

        context.fillStyle = "white";
        context.beginPath();
        context.arc(ghost.x - 5, ghost.y - 4, 3, 0, Math.PI * 2);
        context.arc(ghost.x + 5, ghost.y - 4, 3, 0, Math.PI * 2);
        context.fill();

        context.fillStyle = "#101631";
        context.beginPath();
        context.arc(ghost.x - 5, ghost.y - 4, 1.3, 0, Math.PI * 2);
        context.arc(ghost.x + 5, ghost.y - 4, 1.3, 0, Math.PI * 2);
        context.fill();
      }

      mouthPhase += 0.2;
      const player = playerRef.current;
      const baseAngle =
        player.dir === "right"
          ? 0
          : player.dir === "down"
            ? Math.PI / 2
            : player.dir === "left"
              ? Math.PI
              : player.dir === "up"
                ? -Math.PI / 2
                : 0;
      const mouth = (Math.sin(mouthPhase) + 1) * 0.22 + 0.08;
      const invulnerable = now < invulnerableUntilRef.current;

      context.save();
      if (invulnerable) {
        context.globalAlpha = Math.floor(now / 100) % 2 === 0 ? 0.35 : 1;
      }
      context.fillStyle = "#ffd166";
      context.beginPath();
      context.arc(
        player.x,
        player.y,
        PLAYER_RADIUS,
        baseAngle + mouth,
        baseAngle + Math.PI * 2 - mouth,
      );
      context.lineTo(player.x, player.y);
      context.fill();
      context.restore();

      if (flashRef.current && flashRef.current.until > now) {
        context.fillStyle = flashRef.current.color;
        context.font = "bold 18px Inter, sans-serif";
        context.fillText(flashRef.current.text, WIDTH / 2, 22);
      }

      if (paused) {
        context.fillStyle = "rgba(0, 0, 0, 0.55)";
        context.fillRect(0, 0, WIDTH, HEIGHT);
        context.fillStyle = "white";
        context.font = "bold 28px Inter, sans-serif";
        context.fillText("Paused - press Space", WIDTH / 2, HEIGHT / 2);
      }

      if (gameOver) {
        context.fillStyle = "rgba(0, 0, 0, 0.68)";
        context.fillRect(0, 0, WIDTH, HEIGHT);
        context.fillStyle = "white";
        context.font = "bold 30px Inter, sans-serif";
        context.fillText("Game over", WIDTH / 2, HEIGHT / 2 - 14);
        context.font = "bold 18px Inter, sans-serif";
        context.fillText(`Score ${scoreRef.current}`, WIDTH / 2, HEIGHT / 2 + 18);
      }
    };

    const frame = (now: number) => {
      const deltaMs = Math.min(32, now - lastTime);
      lastTime = now;

      if (!paused && !gameOver && !reviewRef.current) {
        tick(now, deltaMs);
      }

      draw(now);
      animationFrame = window.requestAnimationFrame(frame);
    };

    animationFrame = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(animationFrame);
  }, [gameOver, onScoreSaved, paused, review, round]);

  return (
    <div className="grid gap-4 lg:grid-cols-[320px,1fr]">
      <aside className="space-y-4">
        <div className="card">
          <div className="chip-green mb-2">Current lesson</div>
          <h3 className="text-xl font-extrabold text-brand-900">{round.title}</h3>
          <p className="mt-2 text-sm text-slate-700">{round.lesson}</p>
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-900">
              Confusion trap
            </div>
            <p className="mt-1 text-sm text-amber-900/90">{round.confusion}</p>
          </div>
        </div>

        <div className="card">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="chip-blue">Round {roundIndex + 1}</span>
            <span className="chip-green">Score {score}</span>
            <span className="chip-pink">Lives {lives}</span>
          </div>

          <div className="text-sm font-bold text-brand-900">Targets</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {round.correctSet.map((item, index) => {
              const learned = index < collectedCorrect;
              const nextUp = round.ordered && index === orderedStep;
              return (
                <span
                  key={item}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    learned
                      ? "bg-emerald-100 text-emerald-800"
                      : nextUp
                        ? "bg-amber-100 text-amber-800"
                        : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {round.ordered ? `${index + 1}. ` : ""}
                  {item}
                </span>
              );
            })}
          </div>

          {round.ordered ? (
            <p className="mt-3 text-sm text-slate-700">
              Order matters here. Next required item:{" "}
              <span className="font-semibold text-brand-900">
                {round.correctSet[orderedStep] ?? "Sequence complete"}
              </span>
            </p>
          ) : null}
        </div>

        <div className="card">
          <div className="text-sm font-bold text-brand-900">What tripped you up</div>
          {mistakes.length > 0 ? (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
              {mistakes.map((mistake) => (
                <li key={mistake}>{mistake}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-slate-600">
              No traps hit yet. Keep the round clean to lock in the concept.
            </p>
          )}
        </div>
      </aside>

      <div>
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <div className="chip-blue">Collected {collectedCorrect}/{targetCorrect}</div>
          <button className="btn-secondary ml-auto" onClick={() => setPaused((value) => !value)} disabled={!!review}>
            {paused ? "Resume" : "Pause"}
          </button>
          <button className="btn bg-rose-600 text-white hover:bg-rose-700" onClick={restartGame}>
            Restart
          </button>
        </div>

        <div className="card">
          <div className="font-bold text-brand-900">{round.prompt}</div>
          <p className="subtle mt-1">
            Use arrow keys or WASD. Green pickups reinforce the target concept. Pink pickups mark
            distractors you should avoid on the exam.
          </p>
        </div>

        <div className="mt-3 flex justify-center">
          <canvas
            ref={canvasRef}
            width={WIDTH}
            height={HEIGHT}
            className="game border border-brand-200"
          />
        </div>

        <div className="mt-3 card border-emerald-200 bg-emerald-50/60 text-emerald-900">
          {status}
        </div>

        {review ? (
          <div className="mt-4 card border-brand-300 bg-white">
            <div className="chip-blue mb-2">Round debrief</div>
            <h3 className="text-xl font-extrabold text-brand-900">{review.round.title}</h3>
            <p className="mt-2 text-slate-700">{review.round.debrief}</p>
            {review.mistakes.length > 0 ? (
              <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-900">
                Mistakes this round: {review.mistakes.join(", ")}
              </div>
            ) : (
              <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
                Clean round. That is the standard you want before the exam.
              </div>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              <button className="btn-primary" onClick={continueAfterReview}>
                Next round
              </button>
              <Link to={review.round.route} className="btn-secondary">
                Open related study page
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
