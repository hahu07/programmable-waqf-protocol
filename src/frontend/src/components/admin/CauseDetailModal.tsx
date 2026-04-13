import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  Calendar,
  CheckCircle,
  Clock,
  Loader2,
  Target,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../../contexts/AuthContext";
import { useAuditLog } from "../../hooks/useAuditLog";
import { useSubmitCause } from "../../hooks/useCauses";
import type { Cause } from "../../types";
import {
  ActionType,
  CauseCategory,
  CauseStatus,
  EntityType,
  Role,
} from "../../types";
import { StatusBadge } from "../StatusBadge";

const CATEGORY_LABELS: Record<CauseCategory, string> = {
  [CauseCategory.Education]: "Education",
  [CauseCategory.Healthcare]: "Healthcare",
  [CauseCategory.SMEFinancing]: "SME Financing",
  [CauseCategory.Other]: "Other",
};

interface CauseDetailModalProps {
  cause: Cause | null;
  open: boolean;
  onClose: () => void;
  onRequestApprovalModal?: (cause: Cause) => void;
}

export function CauseDetailModal({
  cause,
  open,
  onClose,
  onRequestApprovalModal,
}: CauseDetailModalProps) {
  const { profile } = useAuth();
  const { mutateAsync: submitCause, isPending } = useSubmitCause();
  const { data: allAudit } = useAuditLog();
  const [justSubmitted, setJustSubmitted] = useState(false);

  const isShariahBoard = profile?.role === Role.ShariahBoard;
  const isDraft = cause?.status === CauseStatus.Draft;
  const isUnderReview = cause?.status === CauseStatus.UnderReview;

  // Timeline: filter audit entries for this cause, sort ascending
  const causeTimeline = cause
    ? (allAudit ?? [])
        .filter(
          (e) => e.entityType === EntityType.Cause && e.entityId === cause.id,
        )
        .sort((a, b) => Number(a.timestamp - b.timestamp))
    : [];

  async function handleSubmitForReview() {
    if (!cause) return;
    try {
      await submitCause(cause.id);
      setJustSubmitted(true);
      toast.success("Cause submitted for review", {
        description: "The Shariah Board will review this cause shortly.",
      });
    } catch {
      toast.error("Submission failed", {
        description: "Could not submit cause for review. Please try again.",
      });
    }
  }

  function handleClose() {
    setJustSubmitted(false);
    onClose();
  }

  if (!cause) return null;

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent
        className="max-w-xl w-full max-h-[90vh] overflow-y-auto"
        data-ocid="cause-detail-modal"
      >
        <DialogHeader>
          <DialogTitle className="text-heading flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary flex-shrink-0" />
            <span className="truncate">{cause.name}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          {/* Status + category row */}
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge
              status={justSubmitted ? CauseStatus.UnderReview : cause.status}
            />
            <Badge variant="outline" className="text-xs">
              {CATEGORY_LABELS[cause.category]}
            </Badge>
          </div>

          {/* Description */}
          <div className="arabesque-border">
            <p className="text-sm text-foreground leading-relaxed">
              {cause.description}
            </p>
          </div>

          <Separator />

          {/* Details grid */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            {cause.fundingTarget && (
              <div>
                <p className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
                  <Target className="h-3 w-3" /> Funding Target
                </p>
                <p className="font-semibold text-foreground">
                  {Number(cause.fundingTarget).toLocaleString()}
                </p>
              </div>
            )}
            <div>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
                <CheckCircle className="h-3 w-3" /> Impact Metric
              </p>
              <p className="font-medium text-foreground">
                {cause.impactMetricsLabel}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
                <Calendar className="h-3 w-3" /> Created
              </p>
              <p className="font-medium text-foreground">
                {new Date(
                  Number(cause.createdAt) / 1_000_000,
                ).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>

          {/* Reviewer notes */}
          {cause.reviewNotes && (
            <>
              <Separator />
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                  Reviewer Notes
                </p>
                <div className="rounded-lg border-l-4 border-primary/40 bg-primary/5 px-3 py-2">
                  <p className="text-sm text-foreground italic leading-relaxed">
                    "{cause.reviewNotes}"
                  </p>
                </div>
              </div>
            </>
          )}

          {/* Status timeline from audit log */}
          {causeTimeline.length > 0 && (
            <>
              <Separator />
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-accent" />
                  Status Timeline
                </p>
                <ol className="relative border-l border-primary/20 ml-3 space-y-4">
                  {causeTimeline.map((entry) => {
                    const ts = new Date(
                      Number(entry.timestamp / BigInt(1_000_000)),
                    );
                    const isApproved = entry.action === ActionType.Approved;
                    const isRejected = entry.action === ActionType.Rejected;
                    return (
                      <li key={entry.id.toString()} className="pl-5 relative">
                        <div
                          className={cn(
                            "absolute -left-1.5 top-1 h-3 w-3 rounded-full border-2 border-background",
                            isApproved
                              ? "bg-primary"
                              : isRejected
                                ? "bg-destructive"
                                : "bg-accent",
                          )}
                        />
                        <p className="text-xs font-semibold text-foreground">
                          {entry.action}
                          <span className="ml-2 font-normal text-muted-foreground">
                            by {entry.actorRole}
                          </span>
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {ts.toLocaleString("en-GB", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                        {entry.notes && (
                          <p className="text-xs text-muted-foreground/80 mt-0.5 italic">
                            {entry.notes}
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>
            </>
          )}

          <Separator />

          {/* Actions */}
          <div className="flex flex-wrap gap-2 pt-1">
            {isDraft && !justSubmitted && (
              <Button
                onClick={handleSubmitForReview}
                disabled={isPending}
                className="flex-1"
                data-ocid="submit-for-review-btn"
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting…
                  </>
                ) : (
                  "Submit for Review"
                )}
              </Button>
            )}
            {isUnderReview && isShariahBoard && onRequestApprovalModal && (
              <Button
                onClick={() => onRequestApprovalModal(cause)}
                className="flex-1"
                data-ocid="open-approval-modal-btn"
              >
                Review & Decide
              </Button>
            )}
            <Button
              variant="outline"
              onClick={handleClose}
              className={isDraft && !justSubmitted ? "" : "flex-1"}
              data-ocid="close-cause-detail-btn"
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
