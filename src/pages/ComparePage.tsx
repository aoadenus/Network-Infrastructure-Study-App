import { Link, useParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { comparisons, compareById } from "../data/comparisons";

export default function ComparePage() {
  const { compareId } = useParams();

  if (!compareId) {
    return (
      <div>
        <PageHeader
          title="Compare mode"
          subtitle="Side-by-side panels for the comparisons that show up most on Exam 2."
          accent="purple"
        />
        <div className="grid md:grid-cols-2 gap-4">
          {comparisons.map((c) => (
            <Link key={c.id} to={`/compare/${c.id}`} className="card hover:shadow-pop transition">
              <div className="chip-purple mb-2">Compare</div>
              <h3 className="text-lg font-bold text-brand-900">{c.title}</h3>
              <p className="subtle mt-2">{c.bottomLine}</p>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const c = compareById(compareId);
  if (!c) return <p className="subtle">Unknown comparison.</p>;

  return (
    <div>
      <PageHeader title={c.title} accent="purple" />

      <div className="card mb-6 overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs uppercase tracking-wider text-slate-500">
              <th className="py-2 pr-4">Attribute</th>
              <th className="py-2 pr-4 text-brand-700">{c.leftLabel}</th>
              <th className="py-2 text-pink-700">{c.rightLabel}</th>
            </tr>
          </thead>
          <tbody>
            {c.rows.map((r, i) => (
              <tr key={i} className="border-t border-slate-100">
                <td className="py-3 pr-4 font-semibold text-slate-700 align-top">{r.attribute}</td>
                <td className="py-3 pr-4 align-top">{r.left || <span className="subtle">—</span>}</td>
                <td className="py-3 align-top">{r.right || <span className="subtle">—</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card bg-emerald-50/40 border-emerald-200">
        <h3 className="font-extrabold text-emerald-900">Bottom line</h3>
        <p className="text-emerald-900/90 mt-1">{c.bottomLine}</p>
      </div>

      <div className="mt-4">
        <Link to="/compare" className="btn-secondary">← All comparisons</Link>
      </div>
    </div>
  );
}
