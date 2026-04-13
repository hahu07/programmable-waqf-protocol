import { cn } from "@/lib/utils";
import { Calendar, Target } from "lucide-react";
import type { Cause } from "../../types";
import { CauseCategory } from "../../types";
import { StatusBadge } from "../StatusBadge";

const CATEGORY_COLORS: Record<CauseCategory, string> = {
  [CauseCategory.Education]: "bg-primary/10 text-primary border-primary/20",
  [CauseCategory.Healthcare]: "bg-accent/10 text-accent border-accent/20",
  [CauseCategory.SMEFinancing]:
    "bg-secondary/10 text-secondary border-secondary/20",
  [CauseCategory.Other]: "bg-muted text-muted-foreground border-border",
};

function categoryLabel(cat: CauseCategory): string {
  return cat === CauseCategory.SMEFinancing ? "#SMEFinancing" : `#${cat}`;
}

function formatFunding(amount: bigint | undefined): string {
  if (!amount) return "Open-ended";
  const n = Number(amount);
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
  return n.toLocaleString();
}

interface CauseCardProps {
  cause: Cause;
  onClick: (cause: Cause) => void;
}

export function CauseCard({ cause, onClick }: CauseCardProps) {
  const createdDate = new Date(
    Number(cause.createdAt) / 1_000_000,
  ).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <button
      type="button"
      className="group relative w-full text-left"
      data-ocid="cause-card"
      onClick={() => onClick(cause)}
      aria-label={`View cause: ${cause.name}`}
    >
      {/* Gold geometric corner accent */}
      <span
        className="absolute top-3 right-3 text-accent/40 text-base leading-none select-none pointer-events-none z-10"
        aria-hidden
      >
        ◆
      </span>

      <div className="rounded-xl border-2 border-primary/15 bg-card p-5 shadow-sm hover:border-accent/40 hover:shadow-md transition-smooth h-full flex flex-col">
        {/* Header: name + status */}
        <div className="flex items-start gap-2 mb-2 pr-5">
          <h3 className="flex-1 font-display font-semibold text-sm text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors">
            {cause.name}
          </h3>
          <StatusBadge status={cause.status} className="shrink-0 mt-0.5" />
        </div>

        {/* Category badge */}
        <span
          className={cn(
            "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border mb-3 w-fit",
            CATEGORY_COLORS[cause.category],
          )}
        >
          {categoryLabel(cause.category)}
        </span>

        {/* Description */}
        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed mb-4 flex-1">
          {cause.description}
        </p>

        {/* Meta row */}
        <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-border pt-3">
          <div className="flex items-center gap-1">
            <Target className="h-3 w-3 text-accent" />
            <span>{formatFunding(cause.fundingTarget)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span>{createdDate}</span>
          </div>
        </div>

        {/* Impact metric */}
        {cause.impactMetricsLabel && (
          <p className="mt-1.5 text-xs text-muted-foreground/70 italic">
            Impact: {cause.impactMetricsLabel}
          </p>
        )}
      </div>
    </button>
  );
}
