import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileText,
  Scale,
  Shield,
  User,
} from "lucide-react";
import { isEligibleForAppeal } from "../../hooks/useClaims";
import {
  type Appeal,
  AppealGrounds,
  type Claim,
  ClaimStatus,
  type Waqf,
} from "../../types";
import { formatCurrency, formatDate } from "../beneficiary/DisbursementRow";
import { CLAIM_STATUS_CONFIG, SignerProgress } from "./ClaimRow";

// Appeal grounds labels
const GROUNDS_LABELS: Record<AppealGrounds, string> = {
  [AppealGrounds.CalculationError]: "Calculation Error",
  [AppealGrounds.EligibilityDispute]: "Eligibility Dispute",
  [AppealGrounds.DelayedPayment]: "Delayed Payment",
  [AppealGrounds.Other]: "Other",
};

interface AuditItem {
  timestamp: bigint;
  actor: string;
  action: string;
  notes?: string;
}

function buildAuditTrail(claim: Claim): AuditItem[] {
  const items: AuditItem[] = [];

  // Submission
  items.push({
    timestamp: claim.submissionDate,
    actor: "Beneficiary",
    action: "Claim submitted",
    notes: undefined,
  });

  // Admin signature
  if (claim.adminSignature) {
    items.push({
      timestamp: claim.adminSignature.timestamp,
      actor: `Admin (${claim.adminSignature.signerPrincipal.toText().slice(0, 10)}…)`,
      action:
        claim.status === ClaimStatus.Rejected && !claim.shariahSignature
          ? "Rejected by Admin"
          : "Approved by Admin — forwarded to Shariah Board",
      notes: claim.adminSignature.notes || undefined,
    });
  }

  // Shariah signature
  if (claim.shariahSignature) {
    items.push({
      timestamp: claim.shariahSignature.timestamp,
      actor: `Shariah Board (${claim.shariahSignature.signerPrincipal.toText().slice(0, 10)}…)`,
      action:
        claim.status === ClaimStatus.Rejected
          ? "Rejected by Shariah Board"
          : "Approved by Shariah Board — claim finalised",
      notes: claim.shariahSignature.notes || undefined,
    });
  }

  return items.sort((a, b) => Number(b.timestamp - a.timestamp));
}

interface ClaimDetailModalProps {
  claim: Claim | null;
  waqf?: Waqf;
  relatedAppeal?: Appeal | null;
  open: boolean;
  onClose: () => void;
  onAppeal: (claim: Claim) => void;
}

export function ClaimDetailModal({
  claim,
  waqf,
  relatedAppeal,
  open,
  onClose,
  onAppeal,
}: ClaimDetailModalProps) {
  if (!claim) return null;

  const statusCfg =
    CLAIM_STATUS_CONFIG[claim.status] ??
    CLAIM_STATUS_CONFIG[ClaimStatus.Submitted];
  const adminSigned = !!claim.adminSignature;
  const shariahSigned = !!claim.shariahSignature;
  const auditTrail = buildAuditTrail(claim);

  const canAppeal = isEligibleForAppeal(claim);

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="max-w-lg max-h-[90vh] overflow-y-auto"
        aria-describedby="claim-detail-desc"
        data-ocid="claim-detail-modal"
      >
        <DialogHeader>
          <DialogTitle className="font-display flex items-center gap-2 text-foreground">
            <FileText className="h-5 w-5 text-primary" />
            Claim Details
          </DialogTitle>
          <p id="claim-detail-desc" className="text-xs text-muted-foreground">
            Claim #{claim.id.toString()} — full record including signatures and
            audit trail.
          </p>
        </DialogHeader>

        <div className="space-y-5 mt-2">
          {/* Status + amount row */}
          <div className="flex items-center justify-between gap-3 rounded-lg bg-muted/30 p-3">
            <div>
              <p className="text-xs text-muted-foreground mb-0.5">Amount</p>
              <p className="font-display font-bold text-xl text-foreground">
                {formatCurrency(claim.amount, claim.currency)}
              </p>
            </div>
            <Badge className={`${statusCfg.className} text-sm px-3 py-1`}>
              {statusCfg.label}
            </Badge>
          </div>

          {/* Claim metadata */}
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Waqf</p>
              <p className="font-medium text-foreground mt-0.5 line-clamp-2">
                {waqf?.name ?? `Waqf #${claim.waqfId.toString()}`}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Submitted</p>
              <p className="font-medium text-foreground mt-0.5">
                {formatDate(claim.submissionDate)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Currency</p>
              <Badge variant="outline" className="mt-0.5 text-xs font-mono">
                {claim.currency}
              </Badge>
            </div>
            {claim.disbursementId && (
              <div>
                <p className="text-xs text-muted-foreground">Disbursement ID</p>
                <p className="font-medium text-foreground mt-0.5">
                  #{claim.disbursementId.toString()}
                </p>
              </div>
            )}
          </div>

          {/* Rejection notes */}
          {claim.rejectionNotes && (
            <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 flex gap-2">
              <AlertTriangle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-destructive mb-0.5">
                  Rejection Reason
                </p>
                <p className="text-xs text-foreground">
                  {claim.rejectionNotes}
                </p>
              </div>
            </div>
          )}

          <Separator />

          {/* Signer progress */}
          <div>
            <h4 className="text-sm font-display font-bold text-foreground mb-3 flex items-center gap-1.5">
              <Shield className="h-4 w-4 text-primary" />
              Signature Progress
            </h4>
            <div className="space-y-3">
              {/* Admin signature */}
              <div
                className={`rounded-lg border p-3 ${adminSigned ? "border-primary/30 bg-primary/5" : "border-border bg-muted/20"}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">
                      Admin Review
                    </span>
                    <Badge className="text-xs bg-yellow-500/10 text-yellow-700 border-yellow-400/30">
                      Step 1
                    </Badge>
                  </div>
                  {adminSigned ? (
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                  ) : (
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
                {claim.adminSignature ? (
                  <div className="text-xs text-muted-foreground space-y-0.5">
                    <p>
                      Signed by:{" "}
                      <span className="font-mono text-foreground">
                        {claim.adminSignature.signerPrincipal
                          .toText()
                          .slice(0, 20)}
                        …
                      </span>
                    </p>
                    <p>On: {formatDate(claim.adminSignature.timestamp)}</p>
                    {claim.adminSignature.notes && (
                      <p className="italic">"{claim.adminSignature.notes}"</p>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    Awaiting admin review…
                  </p>
                )}
              </div>

              {/* Shariah signature */}
              <div
                className={`rounded-lg border p-3 ${shariahSigned ? "border-primary/30 bg-primary/5" : "border-border bg-muted/20"}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <Scale className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">
                      Shariah Board Review
                    </span>
                    <Badge className="text-xs bg-blue-500/10 text-blue-700 border-blue-400/30">
                      Step 2
                    </Badge>
                  </div>
                  {shariahSigned ? (
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                  ) : (
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
                {claim.shariahSignature ? (
                  <div className="text-xs text-muted-foreground space-y-0.5">
                    <p>
                      Signed by:{" "}
                      <span className="font-mono text-foreground">
                        {claim.shariahSignature.signerPrincipal
                          .toText()
                          .slice(0, 20)}
                        …
                      </span>
                    </p>
                    <p>On: {formatDate(claim.shariahSignature.timestamp)}</p>
                    {claim.shariahSignature.notes && (
                      <p className="italic">"{claim.shariahSignature.notes}"</p>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    {adminSigned
                      ? "Awaiting Shariah Board review…"
                      : "Unlocks after Admin approval."}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-2 flex items-center justify-center">
              <SignerProgress
                adminSigned={adminSigned}
                shariahSigned={shariahSigned}
              />
            </div>
          </div>

          {/* Related appeal */}
          {relatedAppeal && (
            <>
              <Separator />
              <div className="rounded-lg border border-yellow-400/30 bg-yellow-500/5 p-3">
                <p className="text-xs font-semibold text-yellow-700 mb-1 flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Appeal Filed — {relatedAppeal.status}
                </p>
                <p className="text-xs text-foreground">
                  {GROUNDS_LABELS[relatedAppeal.grounds]}:{" "}
                  {relatedAppeal.caseDescription}
                </p>
                {relatedAppeal.decisionNotes && (
                  <p className="text-xs text-muted-foreground mt-1 italic">
                    "{relatedAppeal.decisionNotes}"
                  </p>
                )}
              </div>
            </>
          )}

          <Separator />

          {/* Audit trail */}
          <div>
            <h4 className="text-sm font-display font-bold text-foreground mb-3 flex items-center gap-1.5">
              <FileText className="h-4 w-4 text-primary" />
              Audit Trail
            </h4>
            <div className="space-y-2">
              {auditTrail.map((item, idx) => (
                <div
                  key={`${item.timestamp.toString()}-${item.actor}`}
                  className="flex gap-3 text-xs"
                  data-ocid="audit-trail-item"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-2 h-2 rounded-full bg-primary mt-1 shrink-0" />
                    {idx < auditTrail.length - 1 && (
                      <div className="w-px flex-1 bg-border mt-1" />
                    )}
                  </div>
                  <div className="pb-3 min-w-0">
                    <p className="font-medium text-foreground">{item.action}</p>
                    <p className="text-muted-foreground mt-0.5">
                      {item.actor} · {formatDate(item.timestamp)}
                    </p>
                    {item.notes && (
                      <p className="text-muted-foreground italic mt-0.5">
                        "{item.notes}"
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <Button
              variant="outline"
              className="flex-1"
              onClick={onClose}
              data-ocid="claim-detail-close-btn"
            >
              Close
            </Button>
            {canAppeal && !relatedAppeal && (
              <Button
                variant="default"
                className="flex-1 bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                onClick={() => {
                  onClose();
                  onAppeal(claim);
                }}
                data-ocid="claim-detail-appeal-btn"
              >
                <AlertCircle className="h-4 w-4 mr-2" />
                File Appeal
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
