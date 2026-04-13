import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { CalendarDays, TrendingUp, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useCreateDisbursement } from "../../hooks/useBeneficiary";
import { useDisbursementsByWaqf } from "../../hooks/useBeneficiary";
import {
  type Beneficiary,
  Currency,
  DisbursementStatus,
  type InvestmentEntry,
  type Waqf,
} from "../../types";
import { InstrumentBadge } from "./InstrumentBadge";

function formatCurrency(amount: bigint, currency: Currency): string {
  const num = Number(amount);
  const symbols: Record<Currency, string> = {
    [Currency.NGN]: "₦",
    [Currency.USD]: "$",
    [Currency.GBP]: "£",
    [Currency.EUR]: "€",
  };
  return `${symbols[currency] ?? ""}${num.toLocaleString()}`;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

interface PortfolioDetailModalProps {
  open: boolean;
  onClose: () => void;
  waqf: Waqf | null;
}

interface DisbursementRow {
  beneficiary: Beneficiary;
  amount: string;
}

export function PortfolioDetailModal({
  open,
  onClose,
  waqf,
}: PortfolioDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const createDisbursement = useCreateDisbursement();
  const { data: existingDisbursements, isLoading: disbLoading } =
    useDisbursementsByWaqf(waqf?.id ?? null);

  const [disbRows, setDisbRows] = useState<DisbursementRow[]>([]);

  useEffect(() => {
    if (open) {
      dialogRef.current?.showModal();
      if (waqf) {
        setDisbRows(
          waqf.beneficiaries.map((b) => ({ beneficiary: b, amount: "" })),
        );
      }
    } else {
      dialogRef.current?.close();
    }
  }, [open, waqf]);

  function updateAmount(idx: number, value: string) {
    setDisbRows((prev) =>
      prev.map((r, i) => (i === idx ? { ...r, amount: value } : r)),
    );
  }

  async function handleDistribute(row: DisbursementRow) {
    if (!waqf || !row.amount || Number(row.amount) <= 0) {
      toast.error("Enter a valid amount.");
      return;
    }
    const MOCK_PRINCIPAL = {
      toText: () => "aaaaa-aa",
      isAnonymous: () => false,
      toUint8Array: () => new Uint8Array(),
      compareTo: () => "eq" as const,
      toJSON: () => "aaaaa-aa",
      toString: () => "aaaaa-aa",
    } as unknown as import("@icp-sdk/core/principal").Principal;

    createDisbursement.mutate(
      {
        waqfId: waqf.id,
        beneficiaryPrincipal: MOCK_PRINCIPAL,
        amount: BigInt(Math.round(Number(row.amount) * 100)),
        currency: waqf.currency,
        notes: `Yield disbursement to ${row.beneficiary.name} (${row.beneficiary.relationship})`,
      },
      {
        onSuccess: () => {
          toast.success(`Disbursement created for ${row.beneficiary.name}.`);
          updateAmount(
            disbRows.findIndex((r) => r.beneficiary === row.beneficiary),
            "",
          );
        },
        onError: () => toast.error("Failed to create disbursement."),
      },
    );
  }

  if (!waqf) return null;

  const totalYield = waqf.portfolio.reduce(
    (sum, e) => sum + Number(e.yieldAccrued),
    0,
  );
  const totalValue = waqf.portfolio.reduce(
    (sum, e) => sum + Number(e.currentValue),
    0,
  );

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 z-50 m-auto w-full max-w-2xl rounded-2xl border border-border bg-card p-0 shadow-2xl backdrop:bg-black/50 max-h-[90vh] overflow-hidden flex flex-col"
      onClose={onClose}
      data-ocid="portfolio-detail-modal"
    >
      {/* Header */}
      <div className="flex items-start justify-between border-b border-border px-6 py-4 shrink-0">
        <div className="min-w-0">
          <h2 className="font-display text-lg font-bold text-foreground truncate">
            {waqf.name}
          </h2>
          <div className="flex items-center gap-2 mt-1">
            <Badge className="text-xs bg-primary/10 text-primary border-primary/20">
              {waqf.waqfType} Waqf
            </Badge>
            <span className="text-xs text-muted-foreground">
              {waqf.portfolio.length} instruments
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth shrink-0 ml-3"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="overflow-y-auto flex-1 p-6 space-y-6">
        {/* Summary stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-border bg-muted/30 p-3">
            <p className="text-xs text-muted-foreground">
              Total Portfolio Value
            </p>
            <p className="font-display font-bold text-foreground mt-0.5">
              {totalValue > 0
                ? formatCurrency(
                    BigInt(totalValue),
                    waqf.portfolio[0]?.currency ?? waqf.currency,
                  )
                : formatCurrency(waqf.corpusAmount, waqf.currency)}
            </p>
          </div>
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-3">
            <p className="text-xs text-muted-foreground">Total Yield Accrued</p>
            <p className="font-display font-bold text-primary mt-0.5">
              {totalYield > 0
                ? `+${formatCurrency(BigInt(totalYield), waqf.portfolio[0]?.currency ?? waqf.currency)}`
                : "Accruing…"}
            </p>
          </div>
        </div>

        {/* Investment entries */}
        <div>
          <h3 className="font-display font-semibold text-foreground text-sm mb-3 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            Portfolio Holdings
          </h3>
          {waqf.portfolio.length === 0 ? (
            <div className="rounded-xl border border-border bg-muted/20 py-8 text-center">
              <p className="text-sm text-muted-foreground">
                No portfolio entries yet.
              </p>
            </div>
          ) : (
            <div className="rounded-xl border border-border overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted/40 border-b border-border">
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                      Instrument
                    </th>
                    <th className="text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                      Invested
                    </th>
                    <th className="text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                      Current Value
                    </th>
                    <th className="text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                      Yield
                    </th>
                    <th className="text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground hidden sm:table-cell">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {waqf.portfolio.map((entry: InvestmentEntry, i: number) => (
                    <tr
                      key={`${entry.instrumentType}-${i}`}
                      className="border-b border-border last:border-0 hover:bg-muted/20"
                      data-ocid="portfolio-detail-row"
                    >
                      <td className="px-4 py-3">
                        <InstrumentBadge type={entry.instrumentType} />
                      </td>
                      <td className="px-4 py-3 text-right text-xs font-medium text-foreground">
                        {formatCurrency(entry.amountInvested, entry.currency)}
                      </td>
                      <td className="px-4 py-3 text-right text-xs text-foreground">
                        {formatCurrency(entry.currentValue, entry.currency)}
                      </td>
                      <td className="px-4 py-3 text-right text-xs font-semibold text-primary">
                        +{formatCurrency(entry.yieldAccrued, entry.currency)}
                      </td>
                      <td className="px-4 py-3 text-right text-xs text-muted-foreground hidden sm:table-cell">
                        <span className="inline-flex items-center gap-1">
                          <CalendarDays className="h-3 w-3" />
                          {formatDate(entry.dateInvested)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <Separator />

        {/* Yield Distribution */}
        <div>
          <h3 className="font-display font-semibold text-foreground text-sm mb-1 flex items-center gap-2">
            Distribute Yield to Beneficiaries
          </h3>
          <p className="text-xs text-muted-foreground mb-4">
            Yield distribution is a manual Admin action. Enter amounts and
            submit individually. No auto-triggering of beneficiary claims.
          </p>

          {/* Existing disbursements */}
          {disbLoading ? (
            <div className="space-y-2 mb-4">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-3/4" />
            </div>
          ) : existingDisbursements && existingDisbursements.length > 0 ? (
            <div className="mb-4 rounded-lg border border-border overflow-hidden">
              <div className="bg-muted/40 px-3 py-2 border-b border-border">
                <p className="text-xs font-semibold text-muted-foreground">
                  Recent Disbursements
                </p>
              </div>
              {existingDisbursements.slice(0, 3).map((d) => (
                <div
                  key={d.id.toString()}
                  className="flex items-center justify-between px-3 py-2 border-b border-border last:border-0"
                >
                  <span className="text-xs text-foreground truncate max-w-[60%]">
                    {d.notes ?? "Disbursement"}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-medium text-foreground">
                      {formatCurrency(d.amount, d.currency)}
                    </span>
                    <Badge
                      className={
                        d.status === DisbursementStatus.Completed
                          ? "text-xs bg-primary/10 text-primary border-primary/20"
                          : "text-xs bg-accent/15 text-accent-foreground border-accent/30"
                      }
                    >
                      {d.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          {/* Disbursement inputs */}
          {waqf.beneficiaries.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No beneficiaries configured for this waqf.
            </p>
          ) : (
            <div className="space-y-3">
              {disbRows.map((row, idx) => (
                <div
                  key={`disb-${row.beneficiary.name}-${idx}`}
                  className="rounded-lg border border-border bg-muted/20 p-3"
                  data-ocid="disbursement-row"
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {row.beneficiary.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {row.beneficiary.relationship} ·{" "}
                        {Number(row.beneficiary.allocationPct)}% allocation
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1">
                      <Label htmlFor={`disb-amount-${idx}`} className="sr-only">
                        Amount for {row.beneficiary.name}
                      </Label>
                      <input
                        id={`disb-amount-${idx}`}
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder={`Amount in ${waqf.currency}`}
                        value={row.amount}
                        onChange={(e) => updateAmount(idx, e.target.value)}
                        className="w-full rounded border border-input bg-background px-3 py-1.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        data-ocid="disbursement-amount-input"
                      />
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => handleDistribute(row)}
                      disabled={createDisbursement.isPending || !row.amount}
                      className="text-xs shrink-0"
                      data-ocid="disbursement-submit-btn"
                    >
                      Distribute
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border px-6 py-4 shrink-0 flex justify-end">
        <Button
          variant="outline"
          onClick={onClose}
          data-ocid="portfolio-modal-close"
        >
          Close
        </Button>
      </div>
    </dialog>
  );
}
