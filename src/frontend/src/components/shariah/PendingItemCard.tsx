import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Building2,
  Calendar,
  ClipboardCheck,
  DollarSign,
  Users,
} from "lucide-react";
import type { Cause, Waqf } from "../../types";
import { CauseCategory, Currency } from "../../types";
import { StatusBadge } from "../StatusBadge";

function formatCurrency(amount: bigint, currency: Currency): string {
  const n = Number(amount);
  const symbols: Record<Currency, string> = {
    [Currency.NGN]: "₦",
    [Currency.USD]: "$",
    [Currency.GBP]: "£",
    [Currency.EUR]: "€",
  };
  if (n >= 1_000_000)
    return `${symbols[currency]}${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${symbols[currency]}${(n / 1_000).toFixed(0)}K`;
  return `${symbols[currency]}${n.toLocaleString()}`;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

const CATEGORY_LABELS: Record<CauseCategory, string> = {
  [CauseCategory.Education]: "Education",
  [CauseCategory.Healthcare]: "Healthcare",
  [CauseCategory.SMEFinancing]: "SME Financing",
  [CauseCategory.Other]: "Other",
};

interface WaqfPendingCardProps {
  waqf: Waqf;
  onReview: () => void;
}

export function WaqfPendingCard({ waqf, onReview }: WaqfPendingCardProps) {
  return (
    <div
      className="rounded-xl border-2 border-accent/30 bg-card p-5 hover:border-accent/50 hover:shadow-md transition-smooth geometric-accent-star space-y-4"
      data-ocid="pending-waqf-card"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/10 flex-shrink-0">
            <Building2 className="h-4 w-4 text-accent" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-0.5">
              <Badge
                variant="outline"
                className="text-xs bg-accent/10 text-accent border-accent/30 flex-shrink-0"
              >
                Waqf
              </Badge>
            </div>
            <h4 className="font-semibold text-sm text-foreground truncate">
              {waqf.name}
            </h4>
          </div>
        </div>
        <StatusBadge status={waqf.status} className="flex-shrink-0" />
      </div>

      {/* Description */}
      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed arabesque-border">
        {waqf.description}
      </p>

      {/* Meta grid */}
      <div className="grid grid-cols-2 gap-y-1.5 gap-x-4 text-xs">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <DollarSign className="h-3.5 w-3.5 text-accent flex-shrink-0" />
          <span className="font-medium text-foreground">
            {formatCurrency(waqf.corpusAmount, waqf.currency)}
          </span>
          <span>corpus</span>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Users className="h-3.5 w-3.5 text-primary flex-shrink-0" />
          <span className="font-medium text-foreground">
            {waqf.beneficiaries.length}
          </span>
          <span>
            {waqf.beneficiaries.length === 1 ? "beneficiary" : "beneficiaries"}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground col-span-2">
          <Calendar className="h-3.5 w-3.5 flex-shrink-0" />
          <span>Submitted {formatDate(waqf.createdAt)}</span>
          <span className="text-border">·</span>
          <span>Perpetual endowment</span>
        </div>
      </div>

      <Button
        size="sm"
        onClick={onReview}
        className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
        data-ocid="review-pending-btn"
      >
        <ClipboardCheck className="mr-1.5 h-3.5 w-3.5" />
        Review &amp; Decide
      </Button>
    </div>
  );
}

interface CausePendingCardProps {
  cause: Cause;
  onReview: () => void;
}

export function CausePendingCard({ cause, onReview }: CausePendingCardProps) {
  return (
    <div
      className="rounded-xl border-2 border-accent/30 bg-card p-5 hover:border-accent/50 hover:shadow-md transition-smooth geometric-accent-star space-y-4"
      data-ocid="pending-cause-card"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 flex-shrink-0">
            <BookOpen className="h-4 w-4 text-primary" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-0.5">
              <Badge
                variant="outline"
                className="text-xs bg-primary/10 text-primary border-primary/30 flex-shrink-0"
              >
                Cause
              </Badge>
            </div>
            <h4 className="font-semibold text-sm text-foreground truncate">
              {cause.name}
            </h4>
          </div>
        </div>
        <StatusBadge status={cause.status} className="flex-shrink-0" />
      </div>

      {/* Description */}
      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed arabesque-border">
        {cause.description}
      </p>

      {/* Meta grid */}
      <div className="grid grid-cols-2 gap-y-1.5 gap-x-4 text-xs">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Badge
            variant="outline"
            className="text-xs border-primary/30 text-primary"
          >
            {CATEGORY_LABELS[cause.category]}
          </Badge>
        </div>
        {cause.fundingTarget != null && (
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <DollarSign className="h-3.5 w-3.5 text-accent flex-shrink-0" />
            <span className="font-medium text-foreground">
              {formatCurrency(cause.fundingTarget, Currency.USD)}
            </span>
            <span>target</span>
          </div>
        )}
        <div className="flex items-center gap-1.5 text-muted-foreground col-span-2">
          <Calendar className="h-3.5 w-3.5 flex-shrink-0" />
          <span>Submitted {formatDate(cause.createdAt)}</span>
        </div>
      </div>

      <Button
        size="sm"
        onClick={onReview}
        className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
        data-ocid="review-pending-btn"
      >
        <ClipboardCheck className="mr-1.5 h-3.5 w-3.5" />
        Review &amp; Decide
      </Button>
    </div>
  );
}
