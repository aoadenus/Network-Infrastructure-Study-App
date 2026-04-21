interface Props {
  label: string;
  value: string | number;
  hint?: string;
  color?: "blue" | "pink" | "green" | "yellow" | "purple";
}

const colorMap = {
  blue: "bg-brand-50 text-brand-800 border-brand-100",
  pink: "bg-pink-50 text-pink-800 border-pink-100",
  green: "bg-emerald-50 text-emerald-800 border-emerald-100",
  yellow: "bg-amber-50 text-amber-800 border-amber-100",
  purple: "bg-violet-50 text-violet-800 border-violet-100",
};

export default function StatTile({ label, value, hint, color = "blue" }: Props) {
  return (
    <div className={`rounded-2xl border p-4 ${colorMap[color]}`}>
      <div className="text-xs uppercase tracking-wider font-bold opacity-80">{label}</div>
      <div className="text-3xl font-extrabold mt-1">{value}</div>
      {hint ? <div className="text-xs mt-1 opacity-80">{hint}</div> : null}
    </div>
  );
}
