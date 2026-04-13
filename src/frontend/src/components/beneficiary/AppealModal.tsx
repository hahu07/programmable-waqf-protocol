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
import { AlertCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCreateAppeal } from "../../hooks/useClaims";
import { AppealGrounds, type Claim } from "../../types";

const GROUNDS_OPTIONS: {
  value: AppealGrounds;
  label: string;
  description: string;
}[] = [
  {
    value: AppealGrounds.CalculationError,
    label: "Calculation Error",
    description: "The claim amount was calculated incorrectly.",
  },
  {
    value: AppealGrounds.EligibilityDispute,
    label: "Eligibility Dispute",
    description: "I believe I am eligible for this disbursement.",
  },
  {
    value: AppealGrounds.DelayedPayment,
    label: "Delayed Payment",
    description: "Payment was approved but never released.",
  },
  {
    value: AppealGrounds.Other,
    label: "Other",
    description: "Other grounds for appeal.",
  },
];

interface AppealModalProps {
  claim: Claim | null;
  open: boolean;
  onClose: () => void;
}

export function AppealModal({ claim, open, onClose }: AppealModalProps) {
  const createAppeal = useCreateAppeal();
  const [grounds, setGrounds] = useState<AppealGrounds>(AppealGrounds.Other);
  const [caseDescription, setCaseDescription] = useState("");
  const [supportingNotes, setSupportingNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const errs: Record<string, string> = {};
    if (!caseDescription.trim() || caseDescription.trim().length < 20)
      errs.caseDescription =
        "Please provide a detailed description (at least 20 characters).";
    return errs;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!claim) return;
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    try {
      await createAppeal.mutateAsync({
        claimId: claim.id,
        grounds,
        caseDescription: caseDescription.trim(),
        supportingNotes: supportingNotes.trim() || undefined,
      });
      toast.success("Appeal submitted", {
        description:
          "Your appeal has been filed and will be reviewed by the Admin, then escalated to the Shariah Board if needed.",
      });
      handleClose();
    } catch {
      toast.error("Failed to submit appeal", {
        description: "Please try again.",
      });
    }
  }

  function handleClose() {
    setGrounds(AppealGrounds.Other);
    setCaseDescription("");
    setSupportingNotes("");
    setErrors({});
    onClose();
  }

  const selectedGroundsMeta = GROUNDS_OPTIONS.find((g) => g.value === grounds);

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent
        className="max-w-md"
        aria-describedby="appeal-modal-desc"
        data-ocid="appeal-modal"
      >
        <DialogHeader>
          <DialogTitle className="font-display flex items-center gap-2 text-foreground">
            <AlertCircle className="h-5 w-5 text-destructive" />
            File an Appeal
          </DialogTitle>
          <p
            id="appeal-modal-desc"
            className="text-xs text-muted-foreground mt-1"
          >
            {claim
              ? `Appealing Claim #${claim.id.toString()} — ${claim.status}`
              : "Submit a formal appeal for review."}
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit} noValidate className="space-y-5 mt-2">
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
                data-ocid="appeal-grounds-select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {GROUNDS_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedGroundsMeta && (
              <p className="text-xs text-muted-foreground">
                {selectedGroundsMeta.description}
              </p>
            )}
          </div>

          {/* Case description */}
          <div className="space-y-1.5">
            <Label htmlFor="appeal-case" className="text-sm font-medium">
              Case Description <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="appeal-case"
              placeholder="Describe your grounds for appeal in detail. Include relevant dates, amounts, and any evidence you can reference."
              value={caseDescription}
              onChange={(e) => {
                setCaseDescription(e.target.value);
                setErrors((err) => ({ ...err, caseDescription: "" }));
              }}
              rows={4}
              className={errors.caseDescription ? "border-destructive" : ""}
              data-ocid="appeal-case-textarea"
            />
            {errors.caseDescription && (
              <p className="text-xs text-destructive">
                {errors.caseDescription}
              </p>
            )}
          </div>

          {/* Supporting notes (optional) */}
          <div className="space-y-1.5">
            <Label htmlFor="appeal-notes" className="text-sm font-medium">
              Supporting Notes{" "}
              <span className="text-muted-foreground font-normal">
                (optional)
              </span>
            </Label>
            <Textarea
              id="appeal-notes"
              placeholder="Any additional context, references, or notes to support your appeal."
              value={supportingNotes}
              onChange={(e) => setSupportingNotes(e.target.value)}
              rows={2}
              data-ocid="appeal-notes-textarea"
            />
          </div>

          {/* Info callout */}
          <div className="rounded-lg border border-yellow-400/30 bg-yellow-500/5 p-3 text-xs text-muted-foreground leading-relaxed">
            <span className="font-semibold text-foreground">
              Appeal workflow:
            </span>{" "}
            Admin reviews first. If escalated, the Shariah Board issues a
            binding ruling and the claim returns to the approval queue for
            re-signature.
          </div>

          <div className="flex gap-3 pt-1">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={handleClose}
              data-ocid="appeal-cancel-btn"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-destructive hover:bg-destructive/90 text-destructive-foreground"
              disabled={createAppeal.isPending}
              data-ocid="appeal-submit-btn"
            >
              {createAppeal.isPending ? (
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
