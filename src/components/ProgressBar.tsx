interface ProgressBarProps {
  value: number; // 0-100
  label?: string;
  color?: "blue" | "green" | "pink" | "yellow";
}

const colorMap = {
  blue: "bg-brand-500",
  green: "bg-accent-green",
  pink: "bg-accent-pink",
  yellow: "bg-accent-yellow",
};

export default function ProgressBar({ value, label, color = "blue" }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div>
      {label ? (
        <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
          <span>{label}</span>
          <span>{pct}%</span>
        </div>
      ) : null}
      <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
        <div
          className={`h-full ${colorMap[color]} transition-all`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
