import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertTriangle,
  ArrowUpCircle,
  CheckCircle2,
  Clock,
  Loader2,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import type { Appeal } from "../../backend";
import { AppealDecision, AppealGrounds, Currency } from "../../backend";

const GROUNDS_LABELS: Record<AppealGrounds, string> = {
  [AppealGrounds.CalculationError]: "Calculation Error",
  [AppealGrounds.EligibilityDispute]: "Eligibility Dispute",
  [AppealGrounds.DelayedPayment]: "Delayed Payment",
  [AppealGrounds.Other]: "Other",
};

const GROUNDS_COLORS: Record<AppealGrounds, string> = {
  [AppealGrounds.CalculationError]:
    "border-destructive/30 text-destructive bg-destructive/5",
  [AppealGrounds.EligibilityDispute]:
    "border-accent/30 text-accent bg-accent/5",
  [AppealGrounds.DelayedPayment]: "border-primary/30 text-primary bg-primary/5",
  [AppealGrounds.Other]: "border-border text-muted-foreground bg-muted/30",
};

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

interface AppealReviewCardProps {
  appeal: Appeal;
  beneficiaryName?: string;
  claimAmount?: bigint;
  claimCurrency?: Currency;
  isBinding?: boolean;
  /** Whether to show the Escalate action (Admin only) */
  showEscalate?: boolean;
  onDecision: (
    appealId: bigint,
    decision: AppealDecision,
    notes: string,
  ) => Promise<void>;
  isPending?: boolean;
}

interface DecisionModalState {
  type: AppealDecision | null;
  notes: string;
  notesError: string;
}

const INITIAL_MODAL: DecisionModalState = {
  type: null,
  notes: "",
  notesError: "",
};

export function AppealReviewCard({
  appeal,
  beneficiaryName,
  claimAmount,
  claimCurrency,
  isBinding = false,
  showEscalate = false,
  onDecision,
  isPending = false,
}: AppealReviewCardProps) {
  const [modal, setModal] = useState<DecisionModalState>(INITIAL_MODAL);
  const [busy, setBusy] = useState(false);

  const displayName =
    beneficiaryName ?? `${appeal.beneficiaryId.toText().slice(0, 12)}…`;

  function openModal(type: AppealDecision) {
    setModal({ type, notes: "", notesError: "" });
  }

  function closeModal() {
    if (!busy) setModal(INITIAL_MODAL);
  }

  async function handleConfirm() {
    if (!modal.type) return;
    if (!modal.notes.trim()) {
      setModal((m) => ({ ...m, notesError: "Notes are required." }));
      return;
    }
    setBusy(true);
    try {
      await onDecision(appeal.id, modal.type, modal.notes.trim());
      setModal(INITIAL_MODAL);
    } finally {
      setBusy(false);
    }
  }

  const groundsLabel = GROUNDS_LABELS[appeal.grounds];
  const groundsColor = GROUNDS_COLORS[appeal.grounds];
  const isAccept = modal.type === AppealDecision.Accept;
  const isEscalate = modal.type === AppealDecision.Escalate;

  return (
    <>
      <Card className="card-elevated" data-ocid="appeal-review-card">
        <CardContent className="p-4 space-y-3">
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-sm text-foreground truncate">
                {displayName}
              </p>
              <p className="text-xs text-muted-foreground">
                Appeal #{appeal.id.toString()} · Claim #
                {appeal.claimId.toString()}
              </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              {isBinding && (
                <Badge
                  variant="outline"
                  className="text-xs border-primary/40 text-primary bg-primary/5 flex items-center gap-1"
                  data-ocid="binding-badge"
                >
                  <ShieldCheck className="h-3 w-3" />
                  Binding
                </Badge>
              )}
              <Badge
                variant="outline"
                className={`text-xs font-semibold ${groundsColor}`}
                data-ocid="grounds-badge"
              >
                {groundsLabel}
              </Badge>
            </div>
          </div>

          {/* Case description preview */}
          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
            {appeal.caseDescription}
          </p>

          {/* Meta */}
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {formatDate(appeal.submissionDate)}
            </span>
            {claimAmount !== undefined && claimCurrency !== undefined && (
              <>
                <span className="text-border">·</span>
                <span className="font-medium text-foreground">
                  {claimCurrency === Currency.NGN
                    ? "₦"
                    : claimCurrency === Currency.USD
                      ? "$"
                      : claimCurrency === Currency.GBP
                        ? "£"
                        : "€"}
                  {Number(claimAmount).toLocaleString()}
                </span>
              </>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-1 flex-wrap">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 border-destructive/30 text-destructive hover:bg-destructive/8 hover:border-destructive/50 min-w-[80px]"
              onClick={() => openModal(AppealDecision.Reject)}
              disabled={isPending || busy}
              data-ocid="reject-appeal-btn"
            >
              <XCircle className="mr-1.5 h-3.5 w-3.5" />
              Reject
            </Button>
            {showEscalate && (
              <Button
                variant="outline"
                size="sm"
                className="flex-1 border-accent/30 text-accent hover:bg-accent/8 hover:border-accent/50 min-w-[100px]"
                onClick={() => openModal(AppealDecision.Escalate)}
                disabled={isPending || busy}
                data-ocid="escalate-appeal-btn"
              >
                <ArrowUpCircle className="mr-1.5 h-3.5 w-3.5" />
                Escalate
              </Button>
            )}
            <Button
              size="sm"
              className="flex-1 bg-primary hover:bg-primary/90 min-w-[80px]"
              onClick={() => openModal(AppealDecision.Accept)}
              disabled={isPending || busy}
              data-ocid="accept-appeal-btn"
            >
              <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
              {isBinding ? "Accept (Binding)" : "Accept"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Decision confirmation dialog */}
      <Dialog
        open={modal.type !== null}
        onOpenChange={(o) => !o && closeModal()}
      >
        <DialogContent className="max-w-md" data-ocid="appeal-decision-dialog">
          <DialogHeader>
            <DialogTitle className="text-heading flex items-center gap-2">
              {isAccept ? (
                <CheckCircle2 className="h-5 w-5 text-primary" />
              ) : isEscalate ? (
                <ArrowUpCircle className="h-5 w-5 text-accent" />
              ) : (
                <AlertTriangle className="h-5 w-5 text-destructive" />
              )}
              {isAccept
                ? isBinding
                  ? "Accept Appeal (Binding Ruling)"
                  : "Accept Appeal"
                : isEscalate
                  ? "Escalate to Shariah Board"
                  : "Reject Appeal"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {/* Binding ruling warning */}
            {isBinding && isAccept && (
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 flex gap-2">
                <ShieldCheck className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-xs text-primary leading-relaxed">
                  This will return the claim to the approval queue for full
                  re-signature. This action is binding and permanent.
                </p>
              </div>
            )}

            {/* Escalate note */}
            {isEscalate && (
              <div className="rounded-lg border border-accent/20 bg-accent/5 p-3 flex gap-2">
                <ArrowUpCircle className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                <p className="text-xs text-accent-foreground/80 leading-relaxed">
                  This appeal will be escalated to the Shariah Board for a
                  binding ruling.
                </p>
              </div>
            )}

            <p className="text-sm text-muted-foreground">
              You are{" "}
              {isAccept ? "accepting" : isEscalate ? "escalating" : "rejecting"}{" "}
              the appeal from{" "}
              <span className="font-semibold text-foreground">
                {displayName}
              </span>
              .
            </p>

            <div className="space-y-1.5">
              <Label htmlFor="decision-notes-appeal">
                Decision Notes <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="decision-notes-appeal"
                rows={3}
                placeholder={
                  isAccept
                    ? "Provide reasoning for accepting this appeal..."
                    : isEscalate
                      ? "Provide context for escalation to the Shariah Board..."
                      : "Provide the reason for rejecting this appeal..."
                }
                value={modal.notes}
                onChange={(e) => {
                  setModal((m) => ({
                    ...m,
                    notes: e.target.value,
                    notesError: e.target.value.trim() ? "" : m.notesError,
                  }));
                }}
                onBlur={() => {
                  if (!modal.notes.trim())
                    setModal((m) => ({
                      ...m,
                      notesError: "Notes are required.",
                    }));
                }}
                aria-invalid={!!modal.notesError}
                data-ocid="appeal-decision-notes-input"
              />
              {modal.notesError && (
                <p className="text-xs text-destructive" role="alert">
                  {modal.notesError}
                </p>
              )}
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={closeModal}
              disabled={busy}
              data-ocid="cancel-decision-btn"
            >
              Cancel
            </Button>
            <Button
              variant={
                isAccept ? "default" : isEscalate ? "outline" : "destructive"
              }
              className={
                isAccept
                  ? "bg-primary hover:bg-primary/90"
                  : isEscalate
                    ? "border-accent text-accent hover:bg-accent/10"
                    : ""
              }
              onClick={handleConfirm}
              disabled={busy}
              data-ocid="confirm-decision-btn"
            >
              {busy ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : isAccept ? (
                <CheckCircle2 className="mr-2 h-4 w-4" />
              ) : isEscalate ? (
                <ArrowUpCircle className="mr-2 h-4 w-4" />
              ) : (
                <XCircle className="mr-2 h-4 w-4" />
              )}
              {isAccept
                ? "Confirm Accept"
                : isEscalate
                  ? "Confirm Escalation"
                  : "Confirm Rejection"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
