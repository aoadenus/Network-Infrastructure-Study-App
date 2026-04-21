import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import StudyCompanionPanel from "../components/StudyCompanionPanel";
import { repairById, repairModules } from "../data/foundationsRepair";
import { repairCompanions } from "../data/resources";
import { markChapterStudied } from "../lib/scoring";
import { load, save } from "../lib/storage";

export default function FoundationsRepairPage() {
  const { repairId } = useParams();

  if (!repairId) {
    return (
      <div>
        <PageHeader
          title="Foundations Repair"
          subtitle="Direct attack on the Exam 1 weak spots. Each module is short: a teaching note, a worked example, quick checks, a challenge, and a confidence rating saved locally."
          accent="purple"
        />

        <div className="grid gap-4 md:grid-cols-2">
          {repairModules.map((module) => (
            <Link
              key={module.id}
              to={`/repair/${module.id}`}
              className="card transition hover:shadow-pop"
            >
              <div className="chip-purple mb-2">Repair</div>
              <h3 className="text-lg font-bold text-brand-900">{module.title}</h3>
              <p className="subtle mt-2">{module.teaching}</p>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const module = repairById(repairId);
  if (!module) {
    return (
      <div>
        <p className="subtle">Unknown repair module.</p>
        <Link to="/repair" className="btn-primary mt-3">
          Back
        </Link>
      </div>
    );
  }

  return <RepairDetail key={module.id} />;
}

function RepairDetail() {
  const { repairId } = useParams();
  const module = repairById(repairId!)!;
  const companion = repairCompanions[module.id];
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [confidence, setConfidence] = useState<number | null>(() => {
    const ratings = load<Record<string, number>>("repair-confidence", {});
    return ratings[module.id] ?? null;
  });
  const [challengeShown, setChallengeShown] = useState(false);
  const [, forceRefresh] = useState(0);

  useEffect(() => {
    if (confidence == null) return;
    const ratings = load<Record<string, number>>("repair-confidence", {});
    save("repair-confidence", { ...ratings, [module.id]: confidence });
  }, [confidence, module.id]);

  return (
    <div>
      <PageHeader
        title={module.title}
        accent="purple"
        right={
          <button
            className="btn-secondary"
            onClick={() => {
              markChapterStudied(module.id);
              forceRefresh((count) => count + 1);
            }}
          >
            Mark studied
          </button>
        }
      />

      {companion ? <StudyCompanionPanel pack={companion} /> : null}

      <section className="card mb-6">
        <h3 className="mb-2 font-extrabold text-brand-900">Teaching</h3>
        <p className="leading-relaxed text-slate-800">{module.teaching}</p>
      </section>

      <section className="card mb-6 border-amber-200 bg-amber-50/40">
        <h3 className="mb-2 font-extrabold text-amber-900">Worked example</h3>
        <p className="leading-relaxed text-amber-900/90">{module.workedExample}</p>
      </section>

      <section className="card mb-6">
        <h3 className="mb-3 font-extrabold text-brand-900">Quick checks</h3>
        <ol className="space-y-3">
          {module.quickChecks.map((check, index) => (
            <li
              key={index}
              className="rounded-xl border border-brand-100 bg-brand-50/30 p-3"
            >
              <div className="font-semibold text-brand-900">
                {index + 1}. {check.q}
              </div>
              {revealed[index] ? (
                <div className="mt-2 rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-emerald-800">
                  {check.a}
                </div>
              ) : (
                <button
                  className="btn-ghost mt-2 text-sm"
                  onClick={() => setRevealed((state) => ({ ...state, [index]: true }))}
                >
                  Reveal answer
                </button>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="card mb-6 border-pink-200 bg-pink-50/40">
        <h3 className="mb-2 font-extrabold text-pink-900">Challenge</h3>
        <div className="font-semibold text-pink-900">{module.challenge.q}</div>
        {challengeShown ? (
          <div className="mt-3 rounded-xl border border-pink-200 bg-white p-3 text-slate-800">
            {module.challenge.a}
          </div>
        ) : (
          <button
            className="btn mt-3 bg-pink-600 text-white hover:bg-pink-700"
            onClick={() => setChallengeShown(true)}
          >
            Reveal model answer
          </button>
        )}
      </section>

      <section className="card">
        <h3 className="mb-2 font-extrabold text-brand-900">Confidence rating</h3>
        <p className="subtle mb-3">How well did you know this before studying it just now?</p>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((rating) => (
            <button
              key={rating}
              className={`btn ${confidence === rating ? "btn-primary" : "btn-secondary"}`}
              onClick={() => setConfidence(rating)}
            >
              {rating}
            </button>
          ))}
        </div>
        {confidence != null ? (
          <p className="mt-3 text-sm text-slate-700">
            Saved your self-rating ({confidence}/5) to localStorage. Come back later and re-rate.
          </p>
        ) : null}
      </section>
    </div>
  );
}
