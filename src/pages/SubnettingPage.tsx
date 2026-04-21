import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import { generateDrill, isCorrect, type SubnetDrill, type SubnetDrillType } from "../data/subnetting";
import { getProgress, recordSubnetDrill } from "../lib/scoring";
import StatTile from "../components/StatTile";

const typeOptions: { value: SubnetDrillType | "mixed"; label: string }[] = [
  { value: "mixed", label: "Mixed (recommended)" },
  { value: "hostsFromPrefix", label: "Hosts from prefix" },
  { value: "prefixFromHosts", label: "Prefix from hosts needed" },
  { value: "subnetsFromBorrowed", label: "# subnets from borrowed bits" },
  { value: "maskFromPrefix", label: "Mask from prefix" },
  { value: "prefixFromMask", label: "Prefix from mask" },
  { value: "binToDec", label: "Binary → decimal octet" },
  { value: "decToBin", label: "Decimal → binary octet" },
];

export default function SubnettingPage() {
  const [type, setType] = useState<SubnetDrillType | "mixed">("mixed");
  const [drill, setDrill] = useState<SubnetDrill>(() => generateDrill());
  const [answer, setAnswer] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [streak, setStreak] = useState(0);
  const [timed, setTimed] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [timedScore, setTimedScore] = useState(0);
  const [progressTick, setProgressTick] = useState(0);

  useEffect(() => {
    if (!timed) return;
    if (secondsLeft <= 0) return;
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timed, secondsLeft]);

  function newDrill() {
    setDrill(generateDrill(type === "mixed" ? undefined : type));
    setAnswer("");
    setRevealed(false);
  }

  function submit() {
    if (!answer.trim()) return;
    const ok = isCorrect(drill, answer);
    if (ok) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      recordSubnetDrill(true, newStreak);
      if (timed) setTimedScore((s) => s + 1);
    } else {
      setStreak(0);
      recordSubnetDrill(false, 0);
    }
    setRevealed(true);
    setProgressTick((n) => n + 1);
  }

  function nextAfterReveal() {
    if (timed && secondsLeft > 0) newDrill();
    else if (!timed) newDrill();
  }

  function startTimed() {
    setTimed(true);
    setSecondsLeft(60);
    setTimedScore(0);
    setStreak(0);
    newDrill();
  }
  function endTimed() {
    setTimed(false);
  }

  const p = getProgress();
  const acc = p.subnetDrill.attempts === 0 ? 0 : Math.round((p.subnetDrill.correct / p.subnetDrill.attempts) * 100);
  void progressTick;

  return (
    <div>
      <PageHeader
        title="Subnetting drill"
        subtitle="Generate fresh problems on demand. Mix in binary/decimal conversion. The drill remembers your accuracy and best streak."
        accent="yellow"
        right={
          timed ? (
            <div className="text-right">
              <div className="text-3xl font-extrabold">{secondsLeft}s</div>
              <div className="text-xs uppercase tracking-wider opacity-90">Score: {timedScore}</div>
            </div>
          ) : (
            <button className="btn-secondary" onClick={startTimed}>
              60-second timed run
            </button>
          )
        }
      />

      <section className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <StatTile label="Lifetime attempts" value={p.subnetDrill.attempts} color="blue" />
        <StatTile label="Lifetime accuracy" value={`${acc}%`} color="green" />
        <StatTile label="Best streak" value={p.subnetDrill.bestStreak} color="yellow" />
        <StatTile label="Current streak" value={streak} color="pink" />
      </section>

      <div className="card mb-4 flex flex-wrap items-end gap-3">
        <div>
          <label className="text-xs font-bold text-slate-600">Drill type</label>
          <select
            value={type}
            onChange={(e) => {
              setType(e.target.value as SubnetDrillType | "mixed");
            }}
            className="block mt-1 px-3 py-2 rounded-lg border border-brand-200 bg-white"
            disabled={timed}
          >
            {typeOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <button className="btn-secondary" onClick={newDrill} disabled={timed && secondsLeft > 0}>
          Skip / new problem
        </button>
        {timed ? (
          <button className="btn bg-rose-600 text-white hover:bg-rose-700 ml-auto" onClick={endTimed}>
            End timed run
          </button>
        ) : null}
      </div>

      <div className="card">
        <div className="text-xs uppercase tracking-wider text-amber-700 font-bold">{drill.type}</div>
        <h3 className="text-xl font-bold text-brand-900 mt-1">{drill.prompt}</h3>

        <div className="mt-4 flex gap-2">
          <input
            className="flex-1 px-3 py-2 rounded-lg border border-slate-200 font-mono"
            placeholder="Your answer (e.g., 192, /27, 11000000)"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            disabled={revealed}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                if (!revealed) submit();
                else nextAfterReveal();
              }
            }}
          />
          {!revealed ? (
            <button className="btn-primary" onClick={submit} disabled={!answer.trim()}>
              Check
            </button>
          ) : (
            <button className="btn-primary" onClick={nextAfterReveal}>
              Next
            </button>
          )}
        </div>

        {revealed ? (
          <div
            className={`mt-4 rounded-xl border p-3 ${
              isCorrect(drill, answer)
                ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                : "bg-rose-50 border-rose-200 text-rose-900"
            }`}
          >
            <div className="font-bold">
              {isCorrect(drill, answer) ? "Correct ✅" : `Not quite. Answer: ${drill.answer}`}
            </div>
            <div className="mt-1 text-sm">{drill.explanation}</div>
          </div>
        ) : null}
      </div>

      {timed && secondsLeft <= 0 ? (
        <div className="card mt-4 bg-amber-50 border-amber-200">
          <h3 className="font-extrabold text-amber-900">Time's up!</h3>
          <p className="text-amber-900/90 mt-1">You scored {timedScore} in 60 seconds.</p>
          <div className="flex gap-2 mt-3">
            <button className="btn-primary" onClick={startTimed}>
              Run again
            </button>
            <button className="btn-secondary" onClick={endTimed}>
              Back to untimed
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
