import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { chapters } from "../data/exam2Content";
import { explanationPrompts } from "../data/explanationPrompts";
import { repairModules } from "../data/foundationsRepair";

const filterOptions = [
  { value: "all", label: "All topics" },
  ...chapters.map((chapter) => ({ value: chapter.id, label: chapter.title })),
  ...repairModules.map((module) => ({ value: module.id, label: `Repair - ${module.title}` })),
];

export default function ExplanationLabPage() {
  const [params, setParams] = useSearchParams();
  const [filter, setFilter] = useState<string>(params.get("chapter") ?? "all");
  const [index, setIndex] = useState(0);
  const [draft, setDraft] = useState("");
  const [shown, setShown] = useState({
    weak: false,
    strong: false,
    rubric: false,
  });

  const list = useMemo(() => {
    if (filter === "all") return explanationPrompts;
    return explanationPrompts.filter((prompt) => prompt.chapter === filter);
  }, [filter]);

  const item = list[index % Math.max(list.length, 1)];

  function nextPrompt() {
    setIndex((value) => (value + 1) % Math.max(list.length, 1));
    setShown({ weak: false, strong: false, rubric: false });
    setDraft("");
  }

  return (
    <div>
      <PageHeader
        title="Explanation Lab"
        subtitle="The exact thing that cost points on Exam 1: written explanations. Draft your answer, then compare against a weak answer, a strong answer, and the grader's rubric."
        accent="yellow"
        right={
          <select
            value={filter}
            onChange={(event) => {
              const nextParams = new URLSearchParams(params);
              const nextFilter = event.target.value;

              setFilter(nextFilter);
              setIndex(0);

              if (nextFilter === "all") nextParams.delete("chapter");
              else nextParams.set("chapter", nextFilter);

              setParams(nextParams);
            }}
            className="rounded-lg bg-white px-3 py-2 font-semibold text-brand-800"
          >
            {filterOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        }
      />

      {!item ? (
        <div className="card subtle">No prompts match this filter.</div>
      ) : (
        <div className="space-y-4">
          <div className="card">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700">Prompt</div>
            <h3 className="mt-1 text-xl font-bold text-brand-900">{item.question}</h3>
            <textarea
              className="mt-3 min-h-[160px] w-full rounded-xl border border-slate-200 p-3"
              placeholder="Draft your answer first, before peeking at the weak or strong samples."
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="card border-rose-200 bg-rose-50/40">
              <div className="flex items-center justify-between">
                <div className="chip-red">Weak answer</div>
                <button
                  className="text-xs font-semibold text-rose-800 hover:underline"
                  onClick={() => setShown((state) => ({ ...state, weak: !state.weak }))}
                >
                  {shown.weak ? "Hide" : "Reveal"}
                </button>
              </div>
              {shown.weak ? (
                <p className="mt-3 text-rose-900/90">{item.weakAnswer}</p>
              ) : (
                <p className="mt-3 subtle">Write yours first, then compare.</p>
              )}
            </div>

            <div className="card border-emerald-200 bg-emerald-50/40">
              <div className="flex items-center justify-between">
                <div className="chip-green">Strong answer</div>
                <button
                  className="text-xs font-semibold text-emerald-800 hover:underline"
                  onClick={() => setShown((state) => ({ ...state, strong: !state.strong }))}
                >
                  {shown.strong ? "Hide" : "Reveal"}
                </button>
              </div>
              {shown.strong ? (
                <p className="mt-3 text-emerald-900/90">{item.strongAnswer}</p>
              ) : (
                <p className="mt-3 subtle">Write yours first, then compare.</p>
              )}
            </div>
          </div>

          <div className="card border-violet-200 bg-violet-50/40">
            <div className="flex items-center justify-between">
              <div className="chip-purple">Rubric - what graders look for</div>
              <button
                className="text-xs font-semibold text-violet-800 hover:underline"
                onClick={() => setShown((state) => ({ ...state, rubric: !state.rubric }))}
              >
                {shown.rubric ? "Hide" : "Reveal"}
              </button>
            </div>
            {shown.rubric ? (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-violet-900/90">
                {item.rubric.map((row, rowIndex) => (
                  <li key={rowIndex}>{row}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 subtle">The rubric tells you what is required for full credit.</p>
            )}
          </div>

          <div className="flex justify-between">
            <span className="subtle">
              Prompt {index + 1} / {list.length}
            </span>
            <button className="btn-primary" onClick={nextPrompt}>
              Next prompt
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
