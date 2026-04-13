import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  BookOpen,
  Building2,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../../contexts/AuthContext";
import { useApproveCause, useRejectCause } from "../../hooks/useCauses";
import { useApproveWaqf, useRejectWaqf } from "../../hooks/useWaqfs";
import type { Cause, Waqf } from "../../types";
import { Currency, Role } from "../../types";
import { StatusBadge } from "../StatusBadge";

type ReviewEntity =
  | { type: "cause"; entity: Cause }
  | { type: "waqf"; entity: Waqf };

interface ApprovalReviewModalProps {
  subject: ReviewEntity | null;
  open: boolean;
  onClose: () => void;
}

const SHARIAH_CHECKLIST = [
  {
    id: "capital-preservation",
    label: "Capital preservation — corpus is never distributed",
  },
  {
    id: "no-riba",
    label: "No Riba — no interest-based instruments or returns",
  },
  {
    id: "permitted-instruments",
    label: "Permitted instruments — Murabaha, Sukuk, Ijara, Musharakah only",
  },
  {
    id: "beneficiary-clarity",
    label: "Beneficiary clarity — recipients clearly identified and eligible",
  },
];

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  [Currency.NGN]: "₦",
  [Currency.USD]: "$",
  [Currency.GBP]: "£",
  [Currency.EUR]: "€",
};

export function ApprovalReviewModal({
  subject,
  open,
  onClose,
}: ApprovalReviewModalProps) {
  const { profile } = useAuth();
  const isShariahBoard = profile?.role === Role.ShariahBoard;

  const approveCause = useApproveCause();
  const rejectCause = useRejectCause();
  const approveWaqf = useApproveWaqf();
  const rejectWaqf = useRejectWaqf();

  const [notes, setNotes] = useState("");
  const [notesError, setNotesError] = useState("");
  const [checklist, setChecklist] = useState<Record<string, boolean>>({});

  const isPendingApprove = approveCause.isPending || approveWaqf.isPending;
  const isPendingReject = rejectCause.isPending || rejectWaqf.isPending;
  const isBusy = isPendingApprove || isPendingReject;

  function toggleCheck(id: string) {
    setChecklist((c) => ({ ...c, [id]: !c[id] }));
  }

  function validateNotes() {
    if (!notes.trim()) {
      setNotesError("Decision notes are required");
      return false;
    }
    setNotesError("");
    return true;
  }

  async function handleApprove() {
    if (!subject || !validateNotes()) return;
    try {
      if (subject.type === "cause") {
        await approveCause.mutateAsync({
          id: subject.entity.id,
          notes: notes.trim(),
        });
      } else {
        await approveWaqf.mutateAsync({
          id: subject.entity.id,
          notes: notes.trim(),
        });
      }
      toast.success(`${subject.type === "cause" ? "Cause" : "Waqf"} approved`, {
        description: `"${subject.entity.name}" has been approved and is now active.`,
      });
      handleClose();
    } catch {
      toast.error("Approval failed", { description: "Please try again." });
    }
  }

  async function handleReject() {
    if (!subject || !validateNotes()) return;
    try {
      if (subject.type === "cause") {
        await rejectCause.mutateAsync({
          id: subject.entity.id,
          notes: notes.trim(),
        });
      } else {
        await rejectWaqf.mutateAsync({
          id: subject.entity.id,
          notes: notes.trim(),
        });
      }
      toast.success(`${subject.type === "cause" ? "Cause" : "Waqf"} rejected`, {
        description: `"${subject.entity.name}" has been rejected.`,
      });
      handleClose();
    } catch {
      toast.error("Rejection failed", { description: "Please try again." });
    }
  }

  function handleClose() {
    setNotes("");
    setNotesError("");
    setChecklist({});
    onClose();
  }

  if (!subject) return null;

  const entity = subject.entity;
  const isCause = subject.type === "cause";
  const isWaqf = subject.type === "waqf";

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent
        className="max-w-xl w-full max-h-[90vh] overflow-y-auto"
        data-ocid="approval-review-modal"
      >
        <DialogHeader>
          <DialogTitle className="text-heading flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-primary flex-shrink-0" />
            <span className="truncate">Review: {entity.name}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5 mt-2">
          {/* Entity type + status */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className="text-xs flex items-center gap-1"
            >
              {isCause ? (
                <BookOpen className="h-3 w-3" />
              ) : (
                <Building2 className="h-3 w-3" />
              )}
              {isCause ? "Cause" : "Waqf"}
            </Badge>
            <StatusBadge status={entity.status} />
          </div>

          {/* Entity details */}
          <div className="rounded-lg bg-muted/40 border border-border p-4 space-y-3">
            <p className="text-sm font-semibold text-foreground">
              {entity.name}
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {entity.description}
            </p>
            {isWaqf && "corpusAmount" in entity && (
              <div className="flex gap-4 text-xs">
                <div>
                  <span className="text-muted-foreground">Corpus: </span>
                  <span className="font-semibold text-foreground">
                    {CURRENCY_SYMBOLS[entity.currency]}
                    {Number(entity.corpusAmount).toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Duration: </span>
                  <span className="font-semibold text-foreground text-primary">
                    Perpetual Endowment
                  </span>
                </div>
              </div>
            )}
            {isCause && "fundingTarget" in entity && entity.fundingTarget && (
              <p className="text-xs">
                <span className="text-muted-foreground">Funding Target: </span>
                <span className="font-semibold text-foreground">
                  {Number(entity.fundingTarget).toLocaleString()}
                </span>
              </p>
            )}
            <p className="text-xs text-muted-foreground">
              Submitted{" "}
              {new Date(
                Number(entity.createdAt) / 1_000_000,
              ).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </p>
          </div>

          {/* Shariah compliance checklist — Shariah Board only */}
          {isShariahBoard && (
            <>
              <Separator />
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  Shariah Compliance Checklist
                </p>
                <div className="space-y-3">
                  {SHARIAH_CHECKLIST.map((item) => (
                    <div key={item.id} className="flex items-start gap-3">
                      <Checkbox
                        id={item.id}
                        checked={!!checklist[item.id]}
                        onCheckedChange={() => toggleCheck(item.id)}
                        data-ocid={`checklist-${item.id}`}
                        className="mt-0.5"
                      />
                      <Label
                        htmlFor={item.id}
                        className="text-sm text-foreground leading-snug cursor-pointer"
                      >
                        {item.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          <Separator />

          {/* Decision notes */}
          <div className="space-y-1.5">
            <Label htmlFor="decision-notes">
              Decision Notes <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="decision-notes"
              placeholder="Provide your review notes, compliance observations, or rejection reason..."
              rows={3}
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                if (e.target.value.trim()) setNotesError("");
              }}
              onBlur={validateNotes}
              aria-invalid={!!notesError}
              data-ocid="decision-notes-input"
            />
            {notesError && (
              <p className="text-xs text-destructive" role="alert">
                {notesError}
              </p>
            )}
          </div>

          {/* Action buttons — only for Shariah Board */}
          {isShariahBoard ? (
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 border-destructive/40 text-destructive hover:bg-destructive/10"
                onClick={handleReject}
                disabled={isBusy}
                data-ocid="reject-btn"
              >
                {isPendingReject ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <XCircle className="mr-1.5 h-4 w-4" />
                    Reject
                  </>
                )}
              </Button>
              <Button
                className="flex-1"
                onClick={handleApprove}
                disabled={isBusy}
                data-ocid="approve-btn"
              >
                {isPendingApprove ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <CheckCircle2 className="mr-1.5 h-4 w-4" />
                    Approve
                  </>
                )}
              </Button>
            </div>
          ) : (
            <Button
              variant="outline"
              className="w-full"
              onClick={handleClose}
              data-ocid="close-review-modal-btn"
            >
              Close
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
