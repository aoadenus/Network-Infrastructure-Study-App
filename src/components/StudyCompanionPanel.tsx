import { useMemo, useState } from "react";
import type { StudyCompanion } from "../data/resources";
import { assetPath } from "../lib/assets";

interface StudyCompanionPanelProps {
  pack: StudyCompanion;
}

export default function StudyCompanionPanel({ pack }: StudyCompanionPanelProps) {
  const [activeId, setActiveId] = useState(pack.resources[0]?.id ?? "");

  const activeResource = useMemo(
    () => pack.resources.find((resource) => resource.id === activeId) ?? pack.resources[0],
    [activeId, pack.resources],
  );

  if (!activeResource) return null;

  return (
    <section className="card mb-6 border-brand-200 bg-brand-50/35">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
        <div className="lg:w-[320px] lg:shrink-0">
          <div className="chip-blue mb-2">Study companion</div>
          <h3 className="text-xl font-extrabold text-brand-900">{pack.title}</h3>
          <p className="mt-2 text-sm text-slate-700">{pack.summary}</p>

          <div className="mt-4 space-y-2">
            {pack.resources.map((resource) => (
              <button
                key={resource.id}
                className={`w-full rounded-xl border p-3 text-left transition ${
                  resource.id === activeResource.id
                    ? "border-brand-400 bg-white shadow-sm"
                    : "border-brand-100 bg-white/70 hover:border-brand-300"
                }`}
                onClick={() => setActiveId(resource.id)}
              >
                <div className="font-semibold text-brand-900">{resource.title}</div>
                <div className="mt-1 text-xs text-slate-600">{resource.description}</div>
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border border-brand-100 bg-white p-4">
            <div className="text-sm font-bold text-brand-900">How to use this pack</div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
              {pack.tips.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={assetPath(activeResource.href)}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              Open PDF
            </a>
            {pack.notebookUrl ? (
              <a
                href={pack.notebookUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                Open NotebookLM
              </a>
            ) : null}
          </div>
        </div>

        <div className="flex-1">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <div className="font-bold text-brand-900">{activeResource.title}</div>
              <div className="text-sm text-slate-600">{activeResource.description}</div>
            </div>
            <span className="chip-slate">Embedded PDF</span>
          </div>

          <iframe
            title={activeResource.title}
            src={assetPath(activeResource.href)}
            className="h-[560px] w-full rounded-2xl border border-brand-100 bg-white"
          />

          <p className="mt-2 text-xs text-slate-500">
            If your browser blocks embedded PDF viewing, use the "Open PDF" button above.
          </p>
        </div>
      </div>
    </section>
  );
}
