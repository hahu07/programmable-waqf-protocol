import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  BookOpen,
  Building2,
  CheckCircle,
  Shield,
  X,
  XCircle,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Cause, Waqf } from "../../types";
import { CauseCategory, Currency } from "../../types";
import {
  CAUSE_CHECKLIST,
  ComplianceChecklist,
  WAQF_CHECKLIST,
} from "./ComplianceChecklist";

interface ReviewModalProps {
  target: { type: "waqf"; entity: Waqf } | { type: "cause"; entity: Cause };
  onApprove: (notes: string) => void;
  onReject: (notes: string) => void;
  onClose: () => void;
  isPending?: boolean;
}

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

const CATEGORY_LABELS: Record<CauseCategory, string> = {
  [CauseCategory.Education]: "Education",
  [CauseCategory.Healthcare]: "Healthcare",
  [CauseCategory.SMEFinancing]: "SME Financing",
  [CauseCategory.Other]: "Other",
};

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3 py-1.5 text-xs">
      <span className="text-muted-foreground flex-shrink-0">{label}</span>
      <span className="font-medium text-foreground text-right break-words min-w-0">
        {value}
      </span>
    </div>
  );
}

export function ReviewModal({
  target,
  onApprove,
  onReject,
  onClose,
  isPending = false,
}: ReviewModalProps) {
  const [notes, setNotes] = useState("");
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  const isWaqf = target.type === "waqf";
  const entity = target.entity;
  const checklist = isWaqf ? WAQF_CHECKLIST : CAUSE_CHECKLIST;
  const allChecked = checked.size === checklist.length;

  function toggleItem(id: string) {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  const canApprove = allChecked;
  const canReject = notes.trim().length > 0;

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") onClose();
  }

  return (
    <dialog
      aria-labelledby="review-modal-title"
      open
      className="fixed inset-0 z-50 m-0 flex h-full w-full max-h-none max-w-none items-center justify-center border-none bg-foreground/40 p-4 backdrop-blur-sm"
      onKeyDown={handleKeyDown}
    >
      <div
        className="bg-card rounded-2xl border border-border shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
        data-ocid="review-modal"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 p-5 border-b border-border sticky top-0 bg-card z-10">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-full flex-shrink-0 ${isWaqf ? "bg-accent/10" : "bg-primary/10"}`}
            >
              {isWaqf ? (
                <Building2 className="h-4 w-4 text-accent" />
              ) : (
                <BookOpen className="h-4 w-4 text-primary" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">
                Reviewing {isWaqf ? "Waqf" : "Cause"}
              </p>
              <h3
                id="review-modal-title"
                className="font-display font-bold text-sm text-foreground truncate"
              >
                {entity.name}
              </h3>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth flex-shrink-0"
            aria-label="Close review modal"
            data-ocid="review-modal-close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Entity Details */}
          <section>
            <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">
              Entity Details
            </h4>
            <div className="rounded-xl bg-muted/30 border border-border px-4 py-1 divide-y divide-border/50">
              <DetailRow label="Name" value={entity.name} />
              <DetailRow label="Description" value={entity.description} />
              {isWaqf && target.type === "waqf" ? (
                <>
                  <DetailRow
                    label="Corpus Amount"
                    value={formatCurrency(
                      target.entity.corpusAmount,
                      target.entity.currency,
                    )}
                  />
                  <DetailRow label="Duration" value="Perpetual (No End Date)" />
                  <DetailRow
                    label="Beneficiaries"
                    value={`${target.entity.beneficiaryEntries.length} entries`}
                  />
                  <DetailRow
                    label="Cause Allocations"
                    value={`${target.entity.causeAllocations.length} cause(s)`}
                  />
                </>
              ) : !isWaqf && target.type === "cause" ? (
                <>
                  <DetailRow
                    label="Category"
                    value={CATEGORY_LABELS[target.entity.category]}
                  />
                  <DetailRow
                    label="Impact Metric"
                    value={target.entity.impactMetricsLabel}
                  />
                  {target.entity.fundingTarget && (
                    <DetailRow
                      label="Funding Target"
                      value={formatCurrency(
                        target.entity.fundingTarget,
                        Currency.USD,
                      )}
                    />
                  )}
                </>
              ) : null}
            </div>
          </section>

          <Separator />

          {/* Compliance Checklist */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Shield className="h-4 w-4 text-primary" />
              <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider">
                Shariah Compliance Checklist
              </h4>
              <span className="ml-auto text-xs text-muted-foreground">
                {checked.size}/{checklist.length} confirmed
              </span>
            </div>
            <ComplianceChecklist
              items={checklist}
              checked={checked}
              onToggle={toggleItem}
            />
            {!allChecked && (
              <p className="text-xs text-muted-foreground mt-2 italic">
                All items must be confirmed before approving.
              </p>
            )}
          </section>

          <Separator />

          {/* Notes */}
          <section>
            <Label
              htmlFor="review-notes-input"
              className="block text-xs font-semibold text-foreground uppercase tracking-wider mb-2"
            >
              Reviewer Notes{" "}
              <span className="text-destructive font-normal normal-case">
                (required for rejection)
              </span>
            </Label>
            <textarea
              id="review-notes-input"
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              rows={3}
              placeholder="e.g. Compliant with AAOIFI standards. Capital preservation confirmed. Approved unanimously."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              data-ocid="review-notes"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Required for rejection — becomes part of the immutable audit
              trail.
            </p>
          </section>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <Button
              variant="outline"
              className="flex-none"
              onClick={onClose}
              disabled={isPending}
              data-ocid="review-cancel-btn"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              className="flex-1"
              disabled={!canReject || isPending}
              onClick={() => onReject(notes)}
              data-ocid="reject-btn"
            >
              <XCircle className="mr-1.5 h-4 w-4" />
              {isPending ? "Processing…" : "Reject"}
            </Button>
            <Button
              className="flex-1 bg-primary hover:bg-primary/90"
              disabled={!canApprove || isPending}
              onClick={() => onApprove(notes)}
              data-ocid="approve-btn"
            >
              <CheckCircle className="mr-1.5 h-4 w-4" />
              {isPending ? "Processing…" : "Approve"}
            </Button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
