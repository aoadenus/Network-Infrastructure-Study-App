import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { flappyQuestions } from "../../data/gameQuestionSets";
import type { GameQuestion } from "../../data/types";
import { recordGameScore } from "../../lib/scoring";

const WIDTH = 920;
const HEIGHT = 440;
const BIRD_X = 180;
const BIRD_RADIUS = 14;
const BASE_SPEED = 220;
const GRAVITY = 1200;
const FLAP_VELOCITY = -390;
const SPAWN_MS = 1900;
const HIT_COOLDOWN_MS = 900;

type Lane = "top" | "bottom";
type FlightMode = "study" | "arcade";

interface Obstacle {
  id: number;
  x: number;
  width: number;
  question: GameQuestion;
  topLabel: string;
  bottomLabel: string;
  correctLane: Lane;
  gateHeight: number;
  topGateY: number;
  bottomGateY: number;
  judged: boolean;
}

interface ReviewCard {
  question?: GameQuestion;
  correct: boolean;
  chosen: string;
  reason: string;
}

interface FlappyGameProps {
  focus?: string;
  mode?: FlightMode;
  onScoreSaved?: () => void;
}

function isRepairChapter(chapter?: string) {
  return chapter ? !chapter.startsWith("ch") : false;
}

function shuffle<T>(items: T[]) {
  const copy = items.slice();
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

export default function FlappyGame({
  focus = "all",
  mode = "study",
  onScoreSaved,
}: FlappyGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const birdYRef = useRef(HEIGHT / 2);
  const birdVelocityRef = useRef(0);
  const obstaclesRef = useRef<Obstacle[]>([]);
  const obstacleIdRef = useRef(0);
  const spawnTimerRef = useRef(900);
  const invulnerableUntilRef = useRef(0);
  const scoreRef = useRef(0);
  const livesRef = useRef(3);
  const reviewRef = useRef<ReviewCard | null>(null);

  const questionPool = useMemo(() => {
    const filtered =
      focus === "all"
        ? flappyQuestions
        : focus === "repair"
          ? flappyQuestions.filter((question) => isRepairChapter(question.chapter))
          : flappyQuestions.filter((question) => question.chapter === focus);

    return filtered.length > 0 ? filtered : flappyQuestions;
  }, [focus]);

  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [paused, setPaused] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [prompt, setPrompt] = useState("Tap or press Space to start flying.");
  const [status, setStatus] = useState("Pass through the correct answer gate.");
  const [review, setReview] = useState<ReviewCard | null>(null);

  function saveHighScore() {
    recordGameScore("flappy", scoreRef.current);
    onScoreSaved?.();
  }

  function syncPrompt() {
    const nextPrompt =
      obstaclesRef.current.find((obstacle) => !obstacle.judged)?.question.prompt ??
      "Stay ready for the next gate.";
    setPrompt(nextPrompt);
  }

  function updateScore(nextValue: number) {
    scoreRef.current = nextValue;
    setScore(nextValue);
  }

  function updateLives(nextValue: number) {
    livesRef.current = nextValue;
    setLives(nextValue);
  }

  function resetSegmentState() {
    birdYRef.current = HEIGHT / 2;
    birdVelocityRef.current = 0;
    obstaclesRef.current = [];
    spawnTimerRef.current = 500;
    syncPrompt();
  }

  function setReviewState(nextReview: ReviewCard | null) {
    reviewRef.current = nextReview;
    setReview(nextReview);
  }

  function nextQuestion() {
    return questionPool[Math.floor(Math.random() * questionPool.length)];
  }

  function spawnObstacle() {
    const question = nextQuestion();
    const wrongChoice = shuffle(question.wrong)[0];
    const correctOnTop = Math.random() > 0.5;
    const gateHeight = Math.max(70, 96 - Math.min(scoreRef.current * 2, 20));
    const topGateY = 44;
    const bottomGateY = HEIGHT - 44 - gateHeight;

    obstaclesRef.current.push({
      id: obstacleIdRef.current++,
      x: WIDTH + 30,
      width: 122,
      question,
      topLabel: correctOnTop ? question.correct : wrongChoice,
      bottomLabel: correctOnTop ? wrongChoice : question.correct,
      correctLane: correctOnTop ? "top" : "bottom",
      gateHeight,
      topGateY,
      bottomGateY,
      judged: false,
    });

    syncPrompt();
  }

  function flap() {
    if (gameOver || reviewRef.current) return;
    birdVelocityRef.current = FLAP_VELOCITY;
    setStatus("Fly through the correct gate.");
  }

  function handleLifeLoss(
    reason: string,
    now: number,
    reviewPayload?: ReviewCard,
  ) {
    if (now < invulnerableUntilRef.current || gameOver) return;

    invulnerableUntilRef.current = now + HIT_COOLDOWN_MS;
    const nextLives = livesRef.current - 1;
    updateLives(nextLives);
    setStatus(reason);

    if (reviewPayload && mode === "study") {
      setReviewState(reviewPayload);
    }

    if (nextLives <= 0) {
      setGameOver(true);
      saveHighScore();
      return;
    }

    if (mode === "arcade") {
      resetSegmentState();
    }
  }

  function restartGame() {
    if (scoreRef.current > 0) saveHighScore();

    updateScore(0);
    updateLives(3);
    setPaused(false);
    setGameOver(false);
    setStatus("Pass through the correct answer gate.");
    setPrompt("Tap or press Space to start flying.");
    setReviewState(null);
    resetSegmentState();
  }

  function continueAfterReview() {
    setReviewState(null);
    if (gameOver) return;
    setStatus("Next teaching gate incoming.");
    setPrompt("Hold steady for the next prompt.");
    resetSegmentState();
  }

  useEffect(() => {
    resetSegmentState();
    setReviewState(null);
    setStatus(
      mode === "study"
        ? "Study mode pauses after each gate so you can read the explanation."
        : "Arcade mode keeps the run moving.",
    );
  }, [focus, mode]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === " ") {
        event.preventDefault();
        if (reviewRef.current) return;
        if (gameOver) return;
        flap();
        return;
      }

      if (event.key.toLowerCase() === "p") {
        event.preventDefault();
        if (!reviewRef.current) {
          setPaused((value) => !value);
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [gameOver]);

  useEffect(() => {
    const context = canvasRef.current?.getContext("2d");
    if (!context) return;

    let animationFrame = 0;
    let lastTime = performance.now();
    let wingFrame = 0;

    const birdInGate = (obstacle: Obstacle, lane: Lane) => {
      const gateY = lane === "top" ? obstacle.topGateY : obstacle.bottomGateY;
      return (
        birdYRef.current - BIRD_RADIUS > gateY &&
        birdYRef.current + BIRD_RADIUS < gateY + obstacle.gateHeight
      );
    };

    const drawBackground = () => {
      const gradient = context.createLinearGradient(0, 0, 0, HEIGHT);
      gradient.addColorStop(0, "#d9f4ff");
      gradient.addColorStop(0.55, "#fef3c7");
      gradient.addColorStop(1, "#fefefe");
      context.fillStyle = gradient;
      context.fillRect(0, 0, WIDTH, HEIGHT);

      context.fillStyle = "rgba(37, 85, 216, 0.08)";
      context.beginPath();
      context.arc(160, 90, 90, 0, Math.PI * 2);
      context.arc(760, 120, 120, 0, Math.PI * 2);
      context.fill();

      context.fillStyle = "#0f3b82";
      context.fillRect(0, HEIGHT - 36, WIDTH, 36);
      context.fillStyle = "#38bdf8";
      context.fillRect(0, HEIGHT - 26, WIDTH, 8);
    };

    const drawObstacle = (obstacle: Obstacle) => {
      const x = obstacle.x;
      const width = obstacle.width;
      const topEnd = obstacle.topGateY;
      const topStart = obstacle.topGateY + obstacle.gateHeight;
      const middleEnd = obstacle.bottomGateY;
      const bottomStart = obstacle.bottomGateY + obstacle.gateHeight;

      context.fillStyle = "#184cb2";
      context.fillRect(x, 0, width, topEnd);
      context.fillRect(x, topStart, width, middleEnd - topStart);
      context.fillRect(x, bottomStart, width, HEIGHT - bottomStart - 36);

      context.strokeStyle = "#8ec5ff";
      context.lineWidth = 3;
      context.strokeRect(x, 0, width, topEnd);
      context.strokeRect(x, topStart, width, middleEnd - topStart);
      context.strokeRect(x, bottomStart, width, HEIGHT - bottomStart - 36);

      context.fillStyle = "#f8fafc";
      context.fillRect(x + 8, obstacle.topGateY + 8, width - 16, obstacle.gateHeight - 16);
      context.fillRect(x + 8, obstacle.bottomGateY + 8, width - 16, obstacle.gateHeight - 16);

      context.font = "bold 16px Inter, sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillStyle = obstacle.correctLane === "top" ? "#065f46" : "#9f1239";
      context.fillText(
        obstacle.topLabel,
        x + width / 2,
        obstacle.topGateY + obstacle.gateHeight / 2,
        width - 20,
      );

      context.fillStyle = obstacle.correctLane === "bottom" ? "#065f46" : "#9f1239";
      context.fillText(
        obstacle.bottomLabel,
        x + width / 2,
        obstacle.bottomGateY + obstacle.gateHeight / 2,
        width - 20,
      );
    };

    const drawBird = (now: number) => {
      const invulnerable = now < invulnerableUntilRef.current;

      context.save();
      if (invulnerable) {
        context.globalAlpha = Math.floor(now / 90) % 2 === 0 ? 0.4 : 1;
      }

      context.fillStyle = "#f97316";
      context.beginPath();
      context.arc(BIRD_X, birdYRef.current, BIRD_RADIUS, 0, Math.PI * 2);
      context.fill();

      context.fillStyle = "#fb923c";
      context.beginPath();
      const wingY = birdYRef.current + Math.sin(wingFrame) * 6;
      context.ellipse(BIRD_X - 3, wingY, 10, 7, 0.2, 0, Math.PI * 2);
      context.fill();

      context.fillStyle = "white";
      context.beginPath();
      context.arc(BIRD_X + 4, birdYRef.current - 4, 4.2, 0, Math.PI * 2);
      context.fill();

      context.fillStyle = "#111827";
      context.beginPath();
      context.arc(BIRD_X + 5, birdYRef.current - 4, 2, 0, Math.PI * 2);
      context.fill();

      context.fillStyle = "#facc15";
      context.beginPath();
      context.moveTo(BIRD_X + 10, birdYRef.current);
      context.lineTo(BIRD_X + 22, birdYRef.current - 3);
      context.lineTo(BIRD_X + 10, birdYRef.current - 8);
      context.closePath();
      context.fill();

      context.restore();
    };

    const tick = (now: number, deltaMs: number) => {
      if (reviewRef.current) return;

      const difficultySpeed = BASE_SPEED + scoreRef.current * 12;
      const deltaSeconds = deltaMs / 1000;

      birdVelocityRef.current += GRAVITY * deltaSeconds;
      birdYRef.current += birdVelocityRef.current * deltaSeconds;

      if (birdYRef.current - BIRD_RADIUS <= 0 || birdYRef.current + BIRD_RADIUS >= HEIGHT - 36) {
        handleLifeLoss(
          "You clipped the course boundary.",
          now,
          {
            correct: false,
            chosen: "Boundary hit",
            reason:
              "This mode still rewards precise control. If you rush, you never get to read the next answer gate cleanly.",
          },
        );
      }

      spawnTimerRef.current -= deltaMs;
      if (spawnTimerRef.current <= 0) {
        spawnObstacle();
        spawnTimerRef.current = Math.max(1100, SPAWN_MS - scoreRef.current * 45);
      }

      obstaclesRef.current = obstaclesRef.current.filter(
        (obstacle) => obstacle.x + obstacle.width > -20,
      );

      for (const obstacle of obstaclesRef.current) {
        obstacle.x -= difficultySpeed * deltaSeconds;

        const overlapsX =
          BIRD_X + BIRD_RADIUS > obstacle.x && BIRD_X - BIRD_RADIUS < obstacle.x + obstacle.width;
        const inTopGate = birdInGate(obstacle, "top");
        const inBottomGate = birdInGate(obstacle, "bottom");

        if (overlapsX && !inTopGate && !inBottomGate) {
          handleLifeLoss(
            "You hit the wall. Stay inside a gate.",
            now,
            {
              question: obstacle.question,
              correct: false,
              chosen: "Wall collision",
              reason:
                "You still need to line up with one answer lane. Missing both lanes usually means you rushed the prompt or lost control.",
            },
          );
          break;
        }

        if (!obstacle.judged && obstacle.x + obstacle.width / 2 < BIRD_X) {
          obstacle.judged = true;
          const lane: Lane | null = inTopGate ? "top" : inBottomGate ? "bottom" : null;
          const chosenLabel =
            lane === "top" ? obstacle.topLabel : lane === "bottom" ? obstacle.bottomLabel : "No gate";
          const correct = lane === obstacle.correctLane;

          if (correct) {
            const nextScore = scoreRef.current + 1;
            updateScore(nextScore);
            setStatus("Correct gate. Keep the reasoning clean.");

            if (mode === "study") {
              setReviewState({
                question: obstacle.question,
                correct: true,
                chosen: chosenLabel,
                reason: obstacle.question.explanation,
              });
            }
          } else {
            handleLifeLoss(
              "Wrong gate. You lost a life.",
              now,
              {
                question: obstacle.question,
                correct: false,
                chosen: chosenLabel,
                reason: obstacle.question.misconception,
              },
            );
          }

          if (mode === "arcade") {
            syncPrompt();
          }
        }
      }
    };

    const draw = (now: number) => {
      drawBackground();
      for (const obstacle of obstaclesRef.current) {
        drawObstacle(obstacle);
      }
      wingFrame += 0.25;
      drawBird(now);

      if (paused) {
        context.fillStyle = "rgba(15, 23, 42, 0.45)";
        context.fillRect(0, 0, WIDTH, HEIGHT);
        context.fillStyle = "white";
        context.font = "bold 28px Inter, sans-serif";
        context.textAlign = "center";
        context.fillText("Paused", WIDTH / 2, HEIGHT / 2);
      }

      if (gameOver) {
        context.fillStyle = "rgba(15, 23, 42, 0.6)";
        context.fillRect(0, 0, WIDTH, HEIGHT);
        context.fillStyle = "white";
        context.font = "bold 30px Inter, sans-serif";
        context.textAlign = "center";
        context.fillText("Flight over", WIDTH / 2, HEIGHT / 2 - 12);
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
  }, [gameOver, mode, onScoreSaved, paused, questionPool]);

  return (
    <div className="grid gap-4 lg:grid-cols-[300px,1fr]">
      <aside className="space-y-4">
        <div className="card">
          <div className="chip-blue mb-2">Flight trainer</div>
          <h3 className="text-xl font-extrabold text-brand-900">
            {mode === "study" ? "Study flight mode" : "Arcade flight mode"}
          </h3>
          <p className="mt-2 text-sm text-slate-700">
            {mode === "study"
              ? "Each gate pauses the run and explains the concept so the game behaves like active recall with motion."
              : "Arcade keeps the gates flowing for speed reps once you already know the concept."}
          </p>
          <div className="mt-4 rounded-xl border border-brand-100 bg-white p-3">
            <div className="text-sm font-bold text-brand-900">Current prompt</div>
            <p className="mt-1 text-sm text-slate-700">{prompt}</p>
          </div>
        </div>

        <div className="card">
          <div className="mb-2 flex flex-wrap gap-2">
            <span className="chip-green">Score {score}</span>
            <span className="chip-pink">Lives {lives}</span>
          </div>
          <div className="text-sm text-slate-700">
            Correct lane choices reinforce the chapter facts. Wrong choices trigger explanations so
            you see exactly why the distractor is wrong.
          </div>
        </div>
      </aside>

      <div>
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <div className="chip-yellow">Controls: click or Space to flap</div>
          <button className="btn-secondary ml-auto" onClick={() => setPaused((value) => !value)} disabled={!!review}>
            {paused ? "Resume" : "Pause"}
          </button>
          <button className="btn bg-rose-600 text-white hover:bg-rose-700" onClick={restartGame}>
            Restart
          </button>
        </div>

        <div className="card">
          <div className="font-bold text-brand-900">{prompt}</div>
          <p className="subtle mt-1">
            Choose the correct lane as the obstacle arrives. Study mode pauses after each gate so
            you can read the explanation before the next prompt.
          </p>
        </div>

        <div className="mt-3 flex justify-center">
          <canvas
            ref={canvasRef}
            width={WIDTH}
            height={HEIGHT}
            className="game border border-brand-200"
            onClick={flap}
          />
        </div>

        <div className="mt-3 card border-brand-200 bg-brand-50/60 text-brand-900">{status}</div>

        {review ? (
          <div className="mt-4 card border-brand-300 bg-white">
            <div className="chip-blue mb-2">Gate review</div>
            <h3 className="text-xl font-extrabold text-brand-900">
              {review.question?.prompt ?? "Control review"}
            </h3>
            <p className="mt-2 text-sm text-slate-700">
              Your result:{" "}
              <span className={review.correct ? "font-semibold text-emerald-700" : "font-semibold text-rose-700"}>
                {review.correct ? `Correct - ${review.chosen}` : `Incorrect - ${review.chosen}`}
              </span>
            </p>
            {review.question ? (
              <>
                <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
                  <span className="font-semibold">Why the right answer works:</span>{" "}
                  {review.question.explanation}
                </div>
                <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
                  <span className="font-semibold">What students confuse here:</span>{" "}
                  {review.question.misconception}
                </div>
              </>
            ) : (
              <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
                {review.reason}
              </div>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              {!gameOver ? (
                <button className="btn-primary" onClick={continueAfterReview}>
                  Continue
                </button>
              ) : null}
              {review.question?.route ? (
                <Link to={review.question.route} className="btn-secondary">
                  Open related study page
                </Link>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
