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
  CheckCircle2,
  Clock,
  Loader2,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import type { Claim } from "../../backend";
import { ClaimDecision, Currency } from "../../backend";

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  [Currency.NGN]: "₦",
  [Currency.USD]: "$",
  [Currency.GBP]: "£",
  [Currency.EUR]: "€",
};

function formatAmount(amount: bigint, currency: Currency): string {
  const n = Number(amount);
  const sym = CURRENCY_SYMBOLS[currency] ?? "";
  if (n >= 1_000_000) return `${sym}${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${sym}${(n / 1_000).toFixed(0)}K`;
  return `${sym}${n.toLocaleString()}`;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

interface ClaimReviewCardProps {
  claim: Claim;
  /** Shown beneficiary name (fallback to truncated principal) */
  beneficiaryName?: string;
  /** Shown waqf name */
  waqfName?: string;
  isBinding?: boolean;
  onApprove: (claimId: bigint, notes: string) => Promise<void>;
  onReject: (claimId: bigint, notes: string) => Promise<void>;
  isPending?: boolean;
}

export function ClaimReviewCard({
  claim,
  beneficiaryName,
  waqfName,
  isBinding = false,
  onApprove,
  onReject,
  isPending = false,
}: ClaimReviewCardProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [notes, setNotes] = useState("");
  const [notesError, setNotesError] = useState("");
  const [approveNotes, setApproveNotes] = useState("");
  const [approveNotesError, setApproveNotesError] = useState("");
  const [busy, setBusy] = useState(false);

  const displayName =
    beneficiaryName ?? `${claim.beneficiaryId.toText().slice(0, 12)}…`;
  const displayWaqf = waqfName ?? `Waqf #${claim.waqfId.toString()}`;

  async function handleApproveConfirm() {
    if (!approveNotes.trim()) {
      setApproveNotesError("Notes are required before approving.");
      return;
    }
    setBusy(true);
    try {
      await onApprove(claim.id, approveNotes.trim());
      setConfirmOpen(false);
      setApproveNotes("");
      setApproveNotesError("");
    } finally {
      setBusy(false);
    }
  }

  async function handleRejectConfirm() {
    if (!notes.trim()) {
      setNotesError("Rejection notes are required.");
      return;
    }
    setBusy(true);
    try {
      await onReject(claim.id, notes.trim());
      setRejectOpen(false);
      setNotes("");
      setNotesError("");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Card className="card-elevated" data-ocid="claim-review-card">
        <CardContent className="p-4 space-y-3">
          {/* Header row */}
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-sm text-foreground truncate">
                {displayName}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {displayWaqf}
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
                className="text-xs font-semibold border-accent/40 bg-accent/8 text-accent"
              >
                {formatAmount(claim.amount, claim.currency)}
              </Badge>
            </div>
          </div>

          {/* Meta row */}
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {formatDate(claim.submissionDate)}
            </span>
            <span className="text-border">·</span>
            <span>Claim #{claim.id.toString()}</span>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-1">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 border-destructive/30 text-destructive hover:bg-destructive/8 hover:border-destructive/50"
              onClick={() => setRejectOpen(true)}
              disabled={isPending || busy}
              data-ocid="reject-claim-btn"
            >
              <XCircle className="mr-1.5 h-3.5 w-3.5" />
              Reject
            </Button>
            <Button
              size="sm"
              className="flex-1 bg-primary hover:bg-primary/90"
              onClick={() => setConfirmOpen(true)}
              disabled={isPending || busy}
              data-ocid="approve-claim-btn"
            >
              <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
              {isBinding ? "Approve (Binding)" : "Approve"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Approve confirmation dialog */}
      <Dialog
        open={confirmOpen}
        onOpenChange={(o) => {
          if (!busy) {
            setConfirmOpen(o);
            if (!o) {
              setApproveNotes("");
              setApproveNotesError("");
            }
          }
        }}
      >
        <DialogContent
          className="max-w-md"
          data-ocid="approve-claim-confirm-dialog"
        >
          <DialogHeader>
            <DialogTitle className="text-heading flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              Confirm Approval
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            {isBinding && (
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 flex gap-2">
                <ShieldCheck className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-xs text-primary leading-relaxed">
                  This will return the claim to the approval queue for full
                  re-signature. This action is binding and permanent.
                </p>
              </div>
            )}
            <p className="text-sm text-muted-foreground">
              You are about to approve the claim of{" "}
              <span className="font-semibold text-foreground">
                {formatAmount(claim.amount, claim.currency)}
              </span>{" "}
              for{" "}
              <span className="font-semibold text-foreground">
                {displayName}
              </span>
              .
            </p>
            <div className="space-y-1.5">
              <Label htmlFor="approve-notes">
                Decision Notes <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="approve-notes"
                rows={2}
                placeholder="Add notes for this approval decision..."
                value={approveNotes}
                onChange={(e) => {
                  setApproveNotes(e.target.value);
                  if (e.target.value.trim()) setApproveNotesError("");
                }}
                onBlur={() => {
                  if (!approveNotes.trim())
                    setApproveNotesError("Notes are required.");
                }}
                aria-invalid={!!approveNotesError}
                data-ocid="approve-notes-input"
              />
              {approveNotesError && (
                <p className="text-xs text-destructive" role="alert">
                  {approveNotesError}
                </p>
              )}
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setConfirmOpen(false);
                setApproveNotes("");
                setApproveNotesError("");
              }}
              disabled={busy}
              data-ocid="cancel-approve-btn"
            >
              Cancel
            </Button>
            <Button
              onClick={handleApproveConfirm}
              disabled={busy}
              data-ocid="confirm-approve-btn"
            >
              {busy ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <CheckCircle2 className="mr-2 h-4 w-4" />
              )}
              Confirm Approval
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject modal with required notes */}
      <Dialog
        open={rejectOpen}
        onOpenChange={(o) => {
          if (!busy) {
            setRejectOpen(o);
            if (!o) {
              setNotes("");
              setNotesError("");
            }
          }
        }}
      >
        <DialogContent className="max-w-md" data-ocid="reject-claim-dialog">
          <DialogHeader>
            <DialogTitle className="text-heading flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              Reject Claim
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <p className="text-sm text-muted-foreground">
              You are rejecting the claim of{" "}
              <span className="font-semibold text-foreground">
                {formatAmount(claim.amount, claim.currency)}
              </span>{" "}
              from{" "}
              <span className="font-semibold text-foreground">
                {displayName}
              </span>
              . Provide detailed notes — this becomes an immutable audit record.
            </p>
            <div className="space-y-1.5">
              <Label htmlFor="reject-notes">
                Rejection Notes <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="reject-notes"
                rows={3}
                placeholder="Explain the reason for rejection clearly..."
                value={notes}
                onChange={(e) => {
                  setNotes(e.target.value);
                  if (e.target.value.trim()) setNotesError("");
                }}
                onBlur={() => {
                  if (!notes.trim())
                    setNotesError("Rejection notes are required.");
                }}
                aria-invalid={!!notesError}
                data-ocid="reject-notes-input"
              />
              {notesError && (
                <p className="text-xs text-destructive" role="alert">
                  {notesError}
                </p>
              )}
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setRejectOpen(false);
                setNotes("");
                setNotesError("");
              }}
              disabled={busy}
              data-ocid="cancel-reject-btn"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleRejectConfirm}
              disabled={busy}
              data-ocid="confirm-reject-btn"
            >
              {busy ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <XCircle className="mr-2 h-4 w-4" />
              )}
              Confirm Rejection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
