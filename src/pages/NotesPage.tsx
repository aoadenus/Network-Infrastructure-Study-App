import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import { chapters } from "../data/exam2Content";
import { repairModules } from "../data/foundationsRepair";
import { load, save } from "../lib/storage";

type NotesMap = Record<string, string>;

const tabs = [
  { id: "missing", label: "Things I keep missing", placeholder: "Write the patterns of mistakes you keep making — these become the highest-leverage cards to drill." },
  { id: "general", label: "General notes", placeholder: "Anything that didn't fit into a chapter — exam strategy, test-day reminders, etc." },
  ...chapters.map((c) => ({ id: c.id, label: c.title, placeholder: `Notes for ${c.title}` })),
  ...repairModules.map((r) => ({ id: r.id, label: `Repair · ${r.title}`, placeholder: `Notes for ${r.title}` })),
];

const KEY = "notes";

export default function NotesPage() {
  const [active, setActive] = useState<string>(tabs[0].id);
  const [notes, setNotes] = useState<NotesMap>(() => load<NotesMap>(KEY, {}));

  useEffect(() => {
    save(KEY, notes);
  }, [notes]);

  const tab = tabs.find((t) => t.id === active)!;
  const value = notes[active] ?? "";

  return (
    <div>
      <PageHeader
        title="Notes"
        subtitle="Per-chapter and per-weak-area notes. Saved to your browser only."
        accent="green"
      />
      <div className="grid md:grid-cols-[260px,1fr] gap-4">
        <aside className="card max-h-[70vh] overflow-y-auto">
          <ul className="space-y-1">
            {tabs.map((t) => {
              const has = (notes[t.id] ?? "").trim().length > 0;
              return (
                <li key={t.id}>
                  <button
                    className={`w-full text-left px-3 py-2 rounded-lg font-semibold transition ${
                      active === t.id ? "bg-brand-500 text-white" : "hover:bg-brand-50 text-brand-800"
                    }`}
                    onClick={() => setActive(t.id)}
                  >
                    <span className="flex items-center justify-between">
                      <span>{t.label}</span>
                      {has ? <span className="w-2 h-2 rounded-full bg-emerald-500" /> : null}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>
        <div className="card">
          <h3 className="text-lg font-bold text-brand-900 mb-2">{tab.label}</h3>
          <textarea
            className="w-full min-h-[60vh] rounded-xl border border-slate-200 p-3 leading-relaxed font-mono text-sm"
            placeholder={tab.placeholder}
            value={value}
            onChange={(e) => setNotes({ ...notes, [active]: e.target.value })}
          />
          <div className="mt-2 text-xs subtle">
            Auto-saved to localStorage · {value.length} chars
          </div>
        </div>
      </div>
    </div>
  );
}
