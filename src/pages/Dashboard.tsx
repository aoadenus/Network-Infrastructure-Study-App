import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import StatTile from "../components/StatTile";
import ProgressBar from "../components/ProgressBar";
import { chapters } from "../data/exam2Content";
import { getProgress } from "../lib/scoring";
import { computeWeakAreas, chapterProgressPct, lastStudiedLabel } from "../lib/studyHelpers";

export default function Dashboard() {
  const p = getProgress();
  const weak = computeWeakAreas(p);
  const totalAttempts = p.quizLog.length;
  const totalCorrect = p.quizLog.filter((a) => a.correct).length;
  const acc = totalAttempts === 0 ? 0 : Math.round((totalCorrect / totalAttempts) * 100);
  const last = lastStudiedLabel(p);

  return (
    <div>
      <PageHeader
        title="Welcome back. Let's beat Exam 2."
        subtitle="Coverage: Chapters 6, 7, 8, 9, 11 + foundations repair from earlier chapters. Goal: clean up the gaps from Exam 1 (subnetting, devices, MTA vs MUA, written explanations) and turn the games into reps."
        accent="blue"
        right={
          <Link to="/exam" className="btn-secondary">
            Start Timed Exam
          </Link>
        }
      />

      <section className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        <StatTile label="Quiz attempts" value={totalAttempts} color="blue" />
        <StatTile label="Quiz accuracy" value={`${acc}%`} color="green" />
        <StatTile label="Subnet drills" value={p.subnetDrill.attempts} hint={`Best streak: ${p.subnetDrill.bestStreak}`} color="yellow" />
        <StatTile label="Missed pending" value={p.missedQuestionIds.length} hint="Re-do them in Quiz mode" color="pink" />
      </section>

      <section className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="card md:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="section-title">Chapter progress</h2>
            <span className="subtle">Updated as you study and quiz</span>
          </div>
          <div className="space-y-3">
            {chapters.map((c) => {
              const pct = chapterProgressPct(p, c.id);
              return (
                <div key={c.id}>
                  <div className="flex items-center justify-between mb-1">
                    <Link to={`/study/${c.id}`} className="font-semibold text-brand-800 hover:underline">
                      {c.title}
                    </Link>
                    <span className="subtle">{pct}%</span>
                  </div>
                  <ProgressBar value={pct} color={pct < 40 ? "pink" : pct < 75 ? "yellow" : "green"} />
                </div>
              );
            })}
          </div>
        </div>

        <div className="card bg-gradient-to-br from-brand-50 to-white">
          <h2 className="section-title">Last studied</h2>
          <div className="mt-3 text-brand-800 font-semibold text-lg">
            {last ?? "Nothing yet — open a chapter."}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link to="/flashcards" className="btn-secondary">Flashcards</Link>
            <Link to="/quiz" className="btn-secondary">Quiz</Link>
            <Link to="/subnetting" className="btn-secondary">Subnet drill</Link>
            <Link to="/games" className="btn-primary">Play games</Link>
          </div>
        </div>
      </section>

      <section className="card mb-8 border-pink-200 bg-pink-50/40">
        <h2 className="section-title flex items-center gap-2">
          <span className="chip-red">Repair</span> Weak areas to attack first
        </h2>
        {weak.length === 0 ? (
          <p className="subtle mt-2">No weak areas yet. Take a quiz or run subnet drills and check back.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {weak.map((w) => (
              <li key={w.id} className="flex items-start gap-3">
                <span className="mt-1 w-2 h-2 rounded-full bg-pink-500" />
                <div className="flex-1">
                  <div className="font-semibold text-pink-900">{w.label}</div>
                  <div className="text-sm text-pink-800/80">{w.reason}</div>
                </div>
                <Link to={w.cta} className="btn bg-pink-600 text-white hover:bg-pink-700 text-sm">
                  Fix it
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="grid md:grid-cols-3 gap-4">
        <Link to="/repair" className="card hover:shadow-pop transition">
          <div className="chip-purple">Foundations Repair</div>
          <h3 className="font-extrabold mt-2 text-brand-900">MTA vs MUA, OSI, Subnetting basics</h3>
          <p className="subtle mt-1">Direct attack on Exam 1 weak spots.</p>
        </Link>
        <Link to="/explanation" className="card hover:shadow-pop transition">
          <div className="chip-yellow">Explanation Lab</div>
          <h3 className="font-extrabold mt-2 text-brand-900">Train written answers</h3>
          <p className="subtle mt-1">Compare weak vs strong answers and grader rubric.</p>
        </Link>
        <Link to="/games" className="card hover:shadow-pop transition">
          <div className="chip-green">Real Games</div>
          <h3 className="font-extrabold mt-2 text-brand-900">Pac-Man + Flappy Bird</h3>
          <p className="subtle mt-1">Reps that don't feel like reps.</p>
        </Link>
      </section>
    </div>
  );
}
