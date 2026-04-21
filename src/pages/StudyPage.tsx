import { Link, useParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import StudyCompanionPanel from "../components/StudyCompanionPanel";
import { chapters, chapterById } from "../data/exam2Content";
import { chapterCompanions } from "../data/resources";
import { markChapterStudied } from "../lib/scoring";
import { useState } from "react";

export default function StudyPage() {
  const { chapterId } = useParams();
  const [, force] = useState(0);

  if (!chapterId) {
    return (
      <div>
        <PageHeader
          title="Study by chapter"
          subtitle="Each chapter has overview, key terms, common mistakes, likely exam questions, and a 'why this matters' note."
          accent="blue"
        />
        <div className="grid md:grid-cols-2 gap-4">
          {chapters.map((c) => (
            <Link key={c.id} to={`/study/${c.id}`} className="card hover:shadow-pop transition">
              <div className="chip-blue mb-2">{c.id.toUpperCase()}</div>
              <h3 className="text-lg font-bold text-brand-900">{c.title}</h3>
              <p className="subtle mt-2">{c.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const ch = chapterById(chapterId);
  if (!ch) {
    return (
      <div>
        <p className="subtle">Unknown chapter.</p>
        <Link to="/study" className="btn-primary mt-3">Back</Link>
      </div>
    );
  }

  const companion = chapterCompanions[ch.id];

  return (
    <div>
      <PageHeader
        title={ch.title}
        subtitle={ch.summary}
        accent="blue"
        right={
          <button
            className="btn-secondary"
            onClick={() => {
              markChapterStudied(ch.id);
              force((n) => n + 1);
            }}
          >
            Mark as studied
          </button>
        }
      />

      {companion ? <StudyCompanionPanel pack={companion} /> : null}

      <section className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="card">
          <h3 className="font-extrabold text-brand-900 mb-2">Exam focus</h3>
          <ul className="list-disc pl-5 space-y-1 text-slate-800">
            {ch.examFocus.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>
        <div className="card bg-amber-50/40 border-amber-200">
          <h3 className="font-extrabold text-amber-900 mb-2">What students confuse here</h3>
          <ul className="list-disc pl-5 space-y-1 text-amber-900/90">
            {ch.commonMistakes.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="card mb-6">
        <h3 className="font-extrabold text-brand-900 mb-3">Key terms</h3>
        <div className="grid md:grid-cols-2 gap-3">
          {ch.keyTerms.map((t) => (
            <div key={t.term} className="rounded-xl border border-brand-100 p-3 bg-brand-50/40">
              <div className="font-bold text-brand-800">{t.term}</div>
              <div className="text-sm text-slate-700">{t.definition}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="card">
          <h3 className="font-extrabold text-brand-900 mb-2">Likely exam questions</h3>
          <ol className="list-decimal pl-5 space-y-1 text-slate-800">
            {ch.likelyQuestions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ol>
        </div>
        <div className="card bg-emerald-50/40 border-emerald-200">
          <h3 className="font-extrabold text-emerald-900 mb-2">Why this matters</h3>
          <p className="text-emerald-900/90">{ch.whyItMatters}</p>
        </div>
      </section>

      <section className="flex flex-wrap gap-3">
        <Link to={`/flashcards?chapter=${ch.id}`} className="btn-primary">
          Flashcards for this chapter
        </Link>
        <Link to={`/quiz?chapter=${ch.id}`} className="btn-secondary">
          Quiz on this chapter
        </Link>
        <Link to={`/explanation?chapter=${ch.id}`} className="btn-secondary">
          Explanation drills
        </Link>
      </section>
    </div>
  );
}
