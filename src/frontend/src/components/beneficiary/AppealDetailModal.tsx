import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Calendar,
  CheckCircle2,
  FileText,
  MessageSquare,
  Scale,
  Shield,
  User,
  X,
} from "lucide-react";
import { AppealDecision, AppealStatus } from "../../backend";
import type { Appeal } from "../../backend";
import {
  AppealDecisionBadge,
  AppealStatusBadge,
  formatTimestamp,
  groundsLabel,
  resolvedDecision,
} from "./AppealRow";

interface AppealDetailModalProps {
  appeal: Appeal | null;
  open: boolean;
  onClose: () => void;
}

// Single audit event in the timeline
interface AuditEvent {
  timestamp: bigint;
  actor: string;
  action: string;
  notes: string;
  icon: React.ReactNode;
  color: string;
}

function buildAuditTrail(appeal: Appeal): AuditEvent[] {
  const events: AuditEvent[] = [];

  events.push({
    timestamp: appeal.submissionDate,
    actor: "Beneficiary",
    action: "Appeal Submitted",
    notes: appeal.caseDescription,
    icon: <FileText className="h-3.5 w-3.5" />,
    color: "text-muted-foreground bg-muted",
  });

  if (appeal.adminDecision) {
    const d = appeal.adminDecision;
    const label =
      d.decision === AppealDecision.Accept
        ? "Admin Accepted"
        : d.decision === AppealDecision.Reject
          ? "Admin Rejected"
          : "Admin Escalated to Shariah Board";
    events.push({
      timestamp: d.timestamp,
      actor: "Administrator",
      action: label,
      notes: d.notes,
      icon: <Shield className="h-3.5 w-3.5" />,
      color:
        d.decision === AppealDecision.Accept
          ? "text-primary bg-primary/10"
          : d.decision === AppealDecision.Reject
            ? "text-destructive bg-destructive/10"
            : "text-blue-600 bg-blue-500/10",
    });
  }

  if (appeal.shariahDecision) {
    const d = appeal.shariahDecision;
    const label =
      d.decision === AppealDecision.Accept
        ? "Shariah Board Accepted — Claim Returned for Re-Signature"
        : "Shariah Board Rejected";
    events.push({
      timestamp: d.timestamp,
      actor: "Shariah Board",
      action: label,
      notes: d.notes,
      icon: <Scale className="h-3.5 w-3.5" />,
      color:
        d.decision === AppealDecision.Accept
          ? "text-primary bg-primary/10"
          : "text-destructive bg-destructive/10",
    });
  }

  // Sort descending (newest first)
  return events.sort((a, b) => Number(b.timestamp - a.timestamp));
}

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3 items-start">
      <span className="text-xs font-medium text-muted-foreground min-w-[120px] pt-0.5">
        {label}
      </span>
      <span className="text-sm text-foreground flex-1 min-w-0">{children}</span>
    </div>
  );
}

export function AppealDetailModal({
  appeal,
  open,
  onClose,
}: AppealDetailModalProps) {
  if (!appeal && !open) return null;

  const auditTrail = appeal ? buildAuditTrail(appeal) : [];
  const decision = appeal ? resolvedDecision(appeal) : undefined;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="max-w-lg max-h-[90vh] overflow-y-auto"
        data-ocid="appeal-detail-modal"
      >
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="font-display text-base">
              Appeal Details
            </DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-7 w-7 p-0"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        {!appeal ? (
          <div className="space-y-3 py-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-8 w-full" />
            ))}
          </div>
        ) : (
          <div className="space-y-5 pt-2">
            {/* Status bar */}
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/40 border border-border">
              <AppealStatusBadge status={appeal.status} />
              {appeal.status === AppealStatus.Resolved && (
                <>
                  <span className="text-xs text-muted-foreground">—</span>
                  <AppealDecisionBadge decision={decision} />
                </>
              )}
              <span className="flex-1" />
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {formatTimestamp(appeal.submissionDate)}
              </span>
            </div>

            {/* Core details */}
            <section className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5" />
                Case Information
              </h3>
              <div className="space-y-2.5 arabesque-border">
                <DetailRow label="Claim Reference">
                  <span className="font-mono text-xs">
                    #{appeal.claimId.toString()}
                  </span>
                </DetailRow>
                <DetailRow label="Grounds">
                  {groundsLabel(appeal.grounds)}
                </DetailRow>
                <DetailRow label="Case Description">
                  <p className="leading-relaxed text-sm">
                    {appeal.caseDescription}
                  </p>
                </DetailRow>
                {appeal.supportingNotes && (
                  <DetailRow label="Supporting Notes">
                    <p className="leading-relaxed text-sm italic text-muted-foreground">
                      {appeal.supportingNotes}
                    </p>
                  </DetailRow>
                )}
              </div>
            </section>

            {/* Reviewer notes (if resolved) */}
            {appeal.decisionNotes && (
              <>
                <Separator />
                <section>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 mb-3">
                    <MessageSquare className="h-3.5 w-3.5" />
                    Reviewer Notes
                  </h3>
                  <div className="rounded-lg border border-border p-3 bg-muted/20">
                    <p className="text-sm text-foreground leading-relaxed">
                      {appeal.decisionNotes}
                    </p>
                    {appeal.decisionDate && (
                      <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatTimestamp(appeal.decisionDate)}
                      </p>
                    )}
                  </div>
                </section>
              </>
            )}

            {/* Shariah binding ruling note */}
            {appeal.shariahDecision?.decision === AppealDecision.Accept && (
              <div className="rounded-lg border border-primary/30 bg-primary/5 p-3 flex gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <p className="text-xs text-foreground leading-relaxed">
                  <span className="font-semibold">Shariah Binding Ruling:</span>{" "}
                  The Shariah Board has accepted this appeal. The original claim
                  has been returned to the approval queue for a full
                  re-signature by Admin and Shariah Board.
                </p>
              </div>
            )}

            <Separator />

            {/* Audit timeline */}
            <section>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 mb-4">
                <Scale className="h-3.5 w-3.5" />
                Appeal Audit Trail
              </h3>
              <ol className="relative border-l border-border space-y-5 ml-3">
                {auditTrail.map((evt) => (
                  <li
                    key={`${evt.action}-${evt.timestamp.toString()}`}
                    className="ml-4"
                  >
                    <span
                      className={`absolute -left-[9px] flex h-4.5 w-4.5 items-center justify-center rounded-full p-0.5 ${evt.color} border border-current/20`}
                    >
                      {evt.icon}
                    </span>
                    <div className="pb-1">
                      <p className="text-xs font-semibold text-foreground">
                        {evt.action}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <User className="h-2.5 w-2.5" />
                          {evt.actor}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          · {formatTimestamp(evt.timestamp)}
                        </span>
                      </div>
                      {evt.notes && (
                        <p className="text-xs text-muted-foreground mt-1 italic line-clamp-3">
                          {evt.notes}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
