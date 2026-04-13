import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Coins,
  GitBranch,
  Home,
  User,
  Users,
} from "lucide-react";
import { useState } from "react";
import { generateSampleSuccessionRules } from "../../lib/sampleData";
import { WaqfType } from "../../types";
import type { BeneficiaryEntry, Waqf } from "../../types";
import { StatusBadge } from "../StatusBadge";

// ─── Beneficiary helpers ──────────────────────────────────────────────────────

function getBeneficiaryLabel(entry: BeneficiaryEntry): string {
  if (entry.__kind__ === "Named") return entry.Named.name;
  return entry.Category.categoryName;
}

function getBeneficiaryPct(entry: BeneficiaryEntry): string {
  if (entry.__kind__ === "Named")
    return `${Number(entry.Named.allocationPct)}%`;
  return `${Number(entry.Category.allocationPercent)}%`;
}

function getTotalBeneficiaryCount(waqf: Waqf): number {
  const legacy = waqf.beneficiaries?.length ?? 0;
  const structured = waqf.beneficiaryEntries?.length ?? 0;
  // If structured entries exist, prefer them; otherwise fall back to legacy
  return structured > 0 ? structured : legacy;
}

const WAQF_TYPE_CONFIG: Record<
  WaqfType,
  { label: string; Icon: React.ElementType; className: string }
> = {
  [WaqfType.Personal]: {
    label: "Personal",
    Icon: User,
    className: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  },
  [WaqfType.Business]: {
    label: "Business",
    Icon: Briefcase,
    className: "bg-primary/10 text-primary border-primary/20",
  },
  [WaqfType.Family]: {
    label: "Family",
    Icon: Home,
    className: "bg-accent/10 text-accent border-accent/20",
  },
  [WaqfType.Joint]: {
    label: "Joint",
    Icon: Users,
    className: "bg-muted text-foreground/70 border-border",
  },
};

interface WaqfCardProps {
  waqf: Waqf;
  onClick: (waqf: Waqf) => void;
  className?: string;
}

function formatAmount(amount: bigint, currency: string): string {
  const symbols: Record<string, string> = {
    NGN: "₦",
    USD: "$",
    GBP: "£",
    EUR: "€",
  };
  const symbol = symbols[currency] ?? currency;
  const num = Number(amount);
  if (num >= 1_000_000_000)
    return `${symbol}${(num / 1_000_000_000).toFixed(1)}B`;
  if (num >= 1_000_000) return `${symbol}${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${symbol}${(num / 1_000).toFixed(1)}K`;
  return `${symbol}${num.toLocaleString()}`;
}

function formatDate(ts: bigint): string {
  const ms = Number(ts / BigInt(1_000_000));
  return new Date(ms).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function WaqfCard({ waqf, onClick, className }: WaqfCardProps) {
  const [expanded, setExpanded] = useState(false);

  const lastContributed = waqf.lastContributedAt
    ? formatDate(waqf.lastContributedAt)
    : "No contributions yet";

  const typeConfig =
    WAQF_TYPE_CONFIG[waqf.waqfType] ?? WAQF_TYPE_CONFIG[WaqfType.Business];
  const TypeIcon = typeConfig.Icon;

  const isFamily = waqf.waqfType === WaqfType.Family;
  const allRules = generateSampleSuccessionRules();
  const successionRules = isFamily
    ? allRules.find((r) => r.waqfId === waqf.id)
    : null;
  const hasSuccessionRules = isFamily && !!successionRules?.primaryHeir;

  // Only show expand toggle if description is long enough to be truncated
  const descriptionLong = waqf.description && waqf.description.length > 80;

  return (
    <Card
      className={cn(
        "card-elevated cursor-pointer group hover:border-primary/40 transition-smooth overflow-hidden",
        className,
      )}
      onClick={() => onClick(waqf)}
      data-ocid="waqf-card"
    >
      {/* Islamic geometric header accent */}
      <div className="h-1 w-full rounded-t-lg bg-gradient-to-r from-primary/60 via-accent/60 to-primary/30" />

      <CardHeader className="pb-3 pt-4">
        <div className="flex items-start justify-between gap-2 min-w-0">
          <div className="min-w-0 flex-1 overflow-hidden">
            <h3 className="text-heading truncate text-base font-bold leading-tight text-foreground group-hover:text-primary transition-smooth">
              {waqf.name}
            </h3>
            <p
              className={cn(
                "mt-1 text-xs text-muted-foreground w-full min-w-0 break-words overflow-hidden",
                expanded ? "whitespace-normal" : "line-clamp-2",
              )}
            >
              {waqf.description}
            </p>
            {descriptionLong && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setExpanded((v) => !v);
                }}
                className="mt-1 flex items-center gap-0.5 text-xs font-medium text-primary hover:text-primary/80 transition-colors"
                data-ocid="waqf-card-expand-toggle"
                aria-expanded={expanded}
              >
                {expanded ? "Hide details" : "View details"}
                <ChevronDown
                  className={cn(
                    "h-3 w-3 transition-transform duration-200",
                    expanded && "rotate-180",
                  )}
                />
              </button>
            )}
          </div>
          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <StatusBadge status={waqf.status} className="text-xs" />
            <Badge
              variant="outline"
              className={cn(
                "gap-1 text-xs px-2 py-0.5 h-5 border",
                typeConfig.className,
              )}
              data-ocid="waqf-type-badge"
            >
              <TypeIcon className="h-2.5 w-2.5" />
              {typeConfig.label}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pb-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-md bg-muted/50 px-3 py-2">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Coins className="h-3 w-3" />
              <span>Corpus</span>
            </div>
            <p className="mt-0.5 font-mono text-sm font-bold text-foreground">
              {formatAmount(waqf.corpusAmount, waqf.currency)}
            </p>
            <Badge variant="outline" className="mt-1 text-xs px-1.5 py-0 h-4">
              {waqf.currency}
            </Badge>
          </div>

          <div className="rounded-md bg-muted/50 px-3 py-2">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span>Endowment</span>
            </div>
            <p className="mt-0.5 text-sm font-semibold text-primary">
              Perpetual
            </p>
            {(() => {
              const count = getTotalBeneficiaryCount(waqf);
              return (
                <p className="text-xs text-muted-foreground">
                  {count} beneficiar{count === 1 ? "y" : "ies"}
                </p>
              );
            })()}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>Created {formatDate(waqf.createdAt)}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <span>Last: {lastContributed}</span>
            <ChevronRight className="h-3.5 w-3.5 text-primary opacity-0 group-hover:opacity-100 transition-smooth" />
          </div>
        </div>

        {/* Beneficiaries expanded section */}
        {expanded && (
          <div
            className="mt-3 pt-3 border-t border-border"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          >
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2 flex items-center gap-1">
              <Users className="h-3 w-3" />
              Beneficiaries
            </p>
            {(() => {
              const entries = waqf.beneficiaryEntries?.length
                ? waqf.beneficiaryEntries
                : null;
              const legacy = waqf.beneficiaries ?? [];

              if (entries && entries.length > 0) {
                return (
                  <div className="space-y-1">
                    {entries.map((entry, i) => (
                      <div
                        key={`entry-${getBeneficiaryLabel(entry)}-${i}`}
                        className="flex items-center justify-between rounded-md bg-muted/40 px-2.5 py-1.5"
                      >
                        <span className="text-xs text-foreground font-medium truncate">
                          {getBeneficiaryLabel(entry)}
                        </span>
                        <span className="text-xs font-mono font-bold text-primary ml-2 shrink-0">
                          {getBeneficiaryPct(entry)}
                        </span>
                      </div>
                    ))}
                  </div>
                );
              }
              if (legacy.length > 0) {
                return (
                  <div className="space-y-1">
                    {legacy.map((b, i) => (
                      <div
                        key={`legacy-${b.name}-${i}`}
                        className="flex items-center justify-between rounded-md bg-muted/40 px-2.5 py-1.5"
                      >
                        <span className="text-xs text-foreground font-medium truncate">
                          {b.name}
                        </span>
                        <span className="text-xs font-mono font-bold text-primary ml-2 shrink-0">
                          {Number(b.allocationPct)}%
                        </span>
                      </div>
                    ))}
                  </div>
                );
              }
              return (
                <p className="text-xs text-muted-foreground italic">
                  No beneficiaries specified.
                </p>
              );
            })()}
          </div>
        )}

        {/* Family Waqf succession section */}
        {isFamily && (
          <div
            className="mt-3 pt-3 border-t border-border flex items-center justify-between gap-2"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-1.5">
              {hasSuccessionRules ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                  <span
                    className="text-xs text-primary font-medium"
                    data-ocid="succession-rules-set-indicator"
                  >
                    Succession rules set
                  </span>
                </>
              ) : (
                <>
                  <AlertTriangle className="h-3.5 w-3.5 text-[#f59e0b]" />
                  <span
                    className="text-xs text-[#f59e0b] font-medium"
                    data-ocid="succession-rules-unset-indicator"
                  >
                    No succession rules
                  </span>
                </>
              )}
            </div>
            <Link
              to="/donor/waqfs/$waqfId/succession"
              params={{ waqfId: waqf.id.toString() }}
            >
              <Button
                size="sm"
                variant="outline"
                className="h-6 text-xs gap-1 border-primary/30 text-primary hover:bg-primary/5"
                data-ocid="manage-succession-btn"
              >
                <GitBranch className="h-3 w-3" />
                Manage Succession
              </Button>
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
