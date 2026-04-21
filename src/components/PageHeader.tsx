import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  accent?: "blue" | "pink" | "yellow" | "green" | "purple";
  right?: ReactNode;
}

const accentMap = {
  blue: "from-brand-500 to-brand-700",
  pink: "from-accent-pink to-accent-purple",
  yellow: "from-accent-yellow to-accent-orange",
  green: "from-accent-green to-brand-500",
  purple: "from-accent-purple to-brand-700",
};

export default function PageHeader({
  title,
  subtitle,
  accent = "blue",
  right,
}: PageHeaderProps) {
  return (
    <div className="mb-6">
      <div
        className={`rounded-3xl bg-gradient-to-br p-6 text-white shadow-pop md:p-8 ${accentMap[accent]}`}
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-start">
          <div className="flex-1">
            <h1 className="text-2xl font-extrabold md:text-4xl">{title}</h1>
            {subtitle ? (
              <p className="mt-2 max-w-3xl text-sm text-white/90 md:text-base">{subtitle}</p>
            ) : null}
          </div>
          {right ? <div className="shrink-0 md:pt-1">{right}</div> : null}
        </div>
      </div>
    </div>
  );
}
