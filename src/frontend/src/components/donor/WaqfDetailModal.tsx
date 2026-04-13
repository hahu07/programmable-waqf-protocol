import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Users } from "lucide-react";
import { useContributions } from "../../hooks/useWaqfs";
import { generateSampleContributions } from "../../lib/sampleData";
import type { BeneficiaryEntry, Cause, EntityId, Waqf } from "../../types";
import { StatusBadge } from "../StatusBadge";
import { ContributionForm } from "./ContributionForm";
import { ContributionTable } from "./ContributionTable";

interface WaqfDetailModalProps {
  waqf: Waqf | null;
  causes: Cause[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CURRENCY_SYMBOLS: Record<string, string> = {
  NGN: "₦",
  USD: "$",
  GBP: "£",
  EUR: "€",
};

function formatAmount(amount: bigint, currency: string): string {
  const sym = CURRENCY_SYMBOLS[currency] ?? currency;
  return `${sym}${Number(amount).toLocaleString()}`;
}

function formatDate(ts: bigint): string {
  const ms = Number(ts / BigInt(1_000_000));
  return new Date(ms).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function CauseName({
  causeId,
  causes,
}: { causeId: EntityId; causes: Cause[] }) {
  const cause = causes.find((c) => c.id === causeId);
  return <span>{cause?.name ?? `Cause #${causeId.toString()}`}</span>;
}

// ─── Beneficiary helpers ───────────────────────────────────────────────────────

interface NormalizedBeneficiary {
  key: string;
  name: string;
  relationship: string;
  allocationPct: string;
}

function normalizeBeneficiaries(waqf: Waqf): NormalizedBeneficiary[] {
  // Prefer structured beneficiaryEntries if available
  const entries: BeneficiaryEntry[] = waqf.beneficiaryEntries ?? [];
  if (entries.length > 0) {
    return entries.map((entry, i) => {
      if (entry.__kind__ === "Named") {
        return {
          key: `named-${entry.Named.name}-${i}`,
          name: entry.Named.name,
          relationship: entry.Named.relationship ?? "—",
          allocationPct: `${Number(entry.Named.allocationPct)}%`,
        };
      }
      return {
        key: `cat-${entry.Category.categoryName}-${i}`,
        name: entry.Category.categoryName,
        relationship: "Category",
        allocationPct: `${Number(entry.Category.allocationPercent)}%`,
      };
    });
  }

  // Fall back to legacy beneficiaries array
  return (waqf.beneficiaries ?? []).map((b, i) => ({
    key: `legacy-${b.name}-${i}`,
    name: b.name,
    relationship: b.relationship ?? "—",
    allocationPct: `${Number(b.allocationPct)}%`,
  }));
}

// ─── Component ────────────────────────────────────────────────────────────────

export function WaqfDetailModal({
  waqf,
  causes,
  open,
  onOpenChange,
}: WaqfDetailModalProps) {
  const waqfId = waqf?.id ?? null;
  const { data: contributions, isLoading: contribLoading } =
    useContributions(waqfId);

  const displayContributions =
    contributions && contributions.length > 0
      ? contributions
      : generateSampleContributions().filter(
          (c) => waqf && c.waqfId === waqf.id,
        );

  if (!waqf) return null;

  const beneficiaryRows = normalizeBeneficiaries(waqf);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-3xl max-h-[90vh] overflow-y-auto"
        data-ocid="waqf-detail-modal"
      >
        {/* Islamic accent bar */}
        <div className="absolute top-0 left-0 right-0 h-1 rounded-t-lg bg-gradient-to-r from-primary via-accent to-primary/40" />

        <DialogHeader className="pt-2">
          <div className="flex items-start justify-between gap-3">
            <DialogTitle className="text-heading text-xl font-bold pr-8">
              {waqf.name}
            </DialogTitle>
            <StatusBadge status={waqf.status} className="shrink-0 mt-0.5" />
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {waqf.description}
          </p>
        </DialogHeader>

        {/* Key details */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-1">
          {[
            {
              label: "Corpus",
              value: formatAmount(waqf.corpusAmount, waqf.currency),
            },
            { label: "Currency", value: waqf.currency },
            {
              label: "Endowment",
              value: "Perpetual (No End Date)",
            },
            { label: "Created", value: formatDate(waqf.createdAt) },
          ].map(({ label, value }) => (
            <div key={label} className="rounded-md bg-muted/40 px-3 py-2">
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="text-sm font-semibold text-foreground mt-0.5 truncate font-mono">
                {value}
              </p>
            </div>
          ))}
        </div>

        <Separator className="my-1" />

        {/* Beneficiaries */}
        <div>
          <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
            <Users className="h-4 w-4 text-primary" />
            Beneficiaries ({beneficiaryRows.length})
          </h4>
          {beneficiaryRows.length === 0 ? (
            <p className="text-sm text-muted-foreground italic">
              No beneficiaries specified.
            </p>
          ) : (
            <div className="rounded-lg border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/40 hover:bg-muted/40">
                    <TableHead className="text-xs uppercase tracking-wide text-muted-foreground">
                      Name / Category
                    </TableHead>
                    <TableHead className="text-xs uppercase tracking-wide text-muted-foreground">
                      Type
                    </TableHead>
                    <TableHead className="text-xs uppercase tracking-wide text-muted-foreground text-right">
                      Allocation %
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {beneficiaryRows.map((b) => (
                    <TableRow key={b.key} className="hover:bg-muted/20">
                      <TableCell className="font-medium">{b.name}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {b.relationship}
                      </TableCell>
                      <TableCell className="text-right font-mono font-semibold text-primary">
                        {b.allocationPct}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </div>

        {/* Cause Allocations */}
        {waqf.causeAllocations.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-2">
              Cause Allocations
            </h4>
            <div className="flex flex-wrap gap-2">
              {waqf.causeAllocations.map((ca) => (
                <Badge
                  key={ca.causeId.toString()}
                  variant="secondary"
                  className="gap-1.5 px-3 py-1 text-xs"
                >
                  <CauseName causeId={ca.causeId} causes={causes} />
                  <span className="font-mono font-bold text-accent">
                    {ca.percentage.toString()}%
                  </span>
                </Badge>
              ))}
            </div>
          </div>
        )}

        <Separator className="my-1" />

        {/* Contribution History */}
        <div>
          <h4 className="text-sm font-semibold text-foreground mb-2">
            Contribution History
          </h4>
          {contribLoading ? (
            <Skeleton className="h-24 w-full" />
          ) : (
            <ContributionTable contributions={displayContributions} />
          )}
        </div>

        {/* Add Contribution Form */}
        <ContributionForm waqfId={waqf.id} defaultCurrency={waqf.currency} />
      </DialogContent>
    </Dialog>
  );
}
