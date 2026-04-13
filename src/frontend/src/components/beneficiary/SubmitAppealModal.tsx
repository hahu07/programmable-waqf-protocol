import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { AlertCircle, FileText, Loader2, Scale, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AppealGrounds } from "../../backend";
import type { Claim } from "../../backend";
import { useCreateAppeal } from "../../hooks/useAppeals";

interface SubmitAppealModalProps {
  open: boolean;
  onClose: () => void;
  claim: Claim | null;
}

const GROUNDS_OPTIONS: {
  value: AppealGrounds;
  label: string;
  description: string;
}[] = [
  {
    value: AppealGrounds.CalculationError,
    label: "Calculation Error",
    description:
      "The disbursement amount or yield calculation appears incorrect.",
  },
  {
    value: AppealGrounds.EligibilityDispute,
    label: "Eligibility Dispute",
    description: "I believe I was incorrectly excluded from eligibility.",
  },
  {
    value: AppealGrounds.DelayedPayment,
    label: "Delayed Payment",
    description:
      "An approved disbursement has not been released within the expected timeframe.",
  },
  {
    value: AppealGrounds.Other,
    label: "Other",
    description: "Other grounds not covered above.",
  },
];

const MIN_DESC = 100;
const MAX_DESC = 500;

export function SubmitAppealModal({
  open,
  onClose,
  claim,
}: SubmitAppealModalProps) {
  const [grounds, setGrounds] = useState<AppealGrounds | "">("");
  const [caseDescription, setCaseDescription] = useState("");
  const [supportingNotes, setSupportingNotes] = useState("");
  const [touched, setTouched] = useState(false);

  const { mutateAsync, isPending } = useCreateAppeal();

  const descLen = caseDescription.length;
  const descError =
    touched && descLen < MIN_DESC
      ? `Minimum ${MIN_DESC} characters (${MIN_DESC - descLen} more needed)`
      : touched && descLen > MAX_DESC
        ? `Maximum ${MAX_DESC} characters`
        : null;
  const groundsError =
    touched && !grounds ? "Please select appeal grounds" : null;
  const isValid = grounds && descLen >= MIN_DESC && descLen <= MAX_DESC;

  function handleClose() {
    if (isPending) return;
    setGrounds("");
    setCaseDescription("");
    setSupportingNotes("");
    setTouched(false);
    onClose();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!isValid || !claim) return;

    try {
      await mutateAsync({
        claimId: claim.id,
        grounds: grounds as AppealGrounds,
        caseDescription,
        supportingNotes: supportingNotes.trim() || undefined,
      });
      toast.success("Appeal submitted", {
        description:
          "Your appeal has been lodged and will be reviewed by the Admin.",
      });
      handleClose();
    } catch {
      toast.error("Failed to submit appeal", {
        description: "Please try again or contact support.",
      });
    }
  }

  const selectedGroundsInfo = GROUNDS_OPTIONS.find((g) => g.value === grounds);

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent className="max-w-lg" data-ocid="submit-appeal-modal">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="font-display text-base flex items-center gap-2">
              <Scale className="h-4 w-4 text-primary" />
              Submit Appeal
            </DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="h-7 w-7 p-0"
              aria-label="Close"
              disabled={isPending}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 pt-2" noValidate>
          {/* Claim reference */}
          {claim && (
            <div className="rounded-lg border border-border bg-muted/30 p-3 flex items-center gap-3">
              <FileText className="h-4 w-4 text-primary shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted-foreground">Appealing claim</p>
                <p className="text-sm font-mono font-semibold text-foreground">
                  #{claim.id.toString()} — {claim.currency}{" "}
                  {Number(claim.amount).toLocaleString()}
                </p>
              </div>
              <span
                className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  claim.status === "Rejected"
                    ? "bg-destructive/10 text-destructive"
                    : "bg-accent/15 text-accent"
                }`}
              >
                {claim.status}
              </span>
            </div>
          )}

          {/* Grounds */}
          <div className="space-y-1.5">
            <Label htmlFor="appeal-grounds" className="text-sm font-medium">
              Grounds for Appeal <span className="text-destructive">*</span>
            </Label>
            <Select
              value={grounds}
              onValueChange={(v) => setGrounds(v as AppealGrounds)}
            >
              <SelectTrigger
                id="appeal-grounds"
                className={groundsError ? "border-destructive" : ""}
                data-ocid="appeal-grounds-select"
              >
                <SelectValue placeholder="Select appeal grounds…" />
              </SelectTrigger>
              <SelectContent>
                {GROUNDS_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {groundsError && (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {groundsError}
              </p>
            )}
            {selectedGroundsInfo && (
              <p className="text-xs text-muted-foreground italic">
                {selectedGroundsInfo.description}
              </p>
            )}
          </div>

          {/* Case description */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-baseline">
              <Label htmlFor="case-description" className="text-sm font-medium">
                Case Description <span className="text-destructive">*</span>
              </Label>
              <span
                className={`text-xs ${
                  descLen > MAX_DESC
                    ? "text-destructive"
                    : descLen >= MIN_DESC
                      ? "text-primary"
                      : "text-muted-foreground"
                }`}
              >
                {descLen}/{MAX_DESC}
              </span>
            </div>
            <Textarea
              id="case-description"
              placeholder="Describe your case in detail. Include specific dates, amounts, and reasons why this decision should be reconsidered…"
              rows={5}
              value={caseDescription}
              onChange={(e) => setCaseDescription(e.target.value)}
              onBlur={() => setTouched(true)}
              className={descError ? "border-destructive" : ""}
              data-ocid="case-description-input"
            />
            {descError && (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {descError}
              </p>
            )}
          </div>

          {/* Supporting notes (optional) */}
          <div className="space-y-1.5">
            <Label htmlFor="supporting-notes" className="text-sm font-medium">
              Supporting Notes{" "}
              <span className="text-xs text-muted-foreground font-normal">
                (optional)
              </span>
            </Label>
            <Textarea
              id="supporting-notes"
              placeholder="Any additional evidence, references, or context…"
              rows={3}
              value={supportingNotes}
              onChange={(e) => setSupportingNotes(e.target.value)}
              data-ocid="supporting-notes-input"
            />
          </div>

          {/* Shariah compliance note */}
          <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 flex gap-2">
            <Scale className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              Appeals are reviewed in accordance with Shariah principles. The
              Admin reviews first; escalated cases proceed to the Shariah Board
              for a binding ruling. A successful ruling returns the claim for
              full re-signature.
            </p>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isPending}
              data-ocid="appeal-cancel-btn"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              data-ocid="appeal-submit-btn"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Submitting…
                </>
              ) : (
                "Submit Appeal"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
