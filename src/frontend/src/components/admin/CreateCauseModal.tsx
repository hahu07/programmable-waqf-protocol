import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { BookOpen, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCreateCause, useSubmitCause } from "../../hooks/useCauses";
import { CauseCategory } from "../../types";
import type { CreateCauseRequest, Currency, RiskProfile } from "../../types";

interface CreateCauseModalProps {
  open: boolean;
  onClose: () => void;
}

interface FormState {
  name: string;
  description: string;
  category: CauseCategory | "";
  fundingTarget: string;
  impactMetricsLabel: string;
  currency: Currency | "";
  riskProfile: RiskProfile | "";
  submitForReview: boolean;
}

interface FormErrors {
  name?: string;
  description?: string;
  category?: string;
  impactMetricsLabel?: string;
}

const CATEGORIES = [
  { value: CauseCategory.Education, label: "#Education" },
  { value: CauseCategory.Healthcare, label: "#Healthcare" },
  { value: CauseCategory.SMEFinancing, label: "#SMEFinancing" },
  { value: CauseCategory.Other, label: "#Other" },
];

const RISK_PROFILES: { value: string; label: string }[] = [
  { value: "Conservative", label: "Conservative" },
  { value: "Moderate", label: "Moderate" },
  { value: "Aggressive", label: "Aggressive" },
];

const CURRENCIES = ["USD", "GBP", "EUR", "NGN"];

export function CreateCauseModal({ open, onClose }: CreateCauseModalProps) {
  const { mutateAsync: createCause, isPending: isCreating } = useCreateCause();
  const { mutateAsync: submitCause, isPending: isSubmitting } =
    useSubmitCause();
  const isPending = isCreating || isSubmitting;

  const [form, setForm] = useState<FormState>({
    name: "",
    description: "",
    category: "",
    fundingTarget: "",
    impactMetricsLabel: "",
    currency: "",
    riskProfile: "",
    submitForReview: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});

  function validate(): boolean {
    const errs: FormErrors = {};
    if (!form.name.trim()) errs.name = "Cause name is required";
    else if (form.name.trim().length < 4)
      errs.name = "Name must be at least 4 characters";
    if (!form.description.trim()) errs.description = "Description is required";
    else if (form.description.trim().length < 20)
      errs.description = "Description must be at least 20 characters";
    if (!form.category) errs.category = "Select a category";
    if (!form.impactMetricsLabel.trim())
      errs.impactMetricsLabel = "Impact metric label is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleFieldBlur(field: keyof FormErrors) {
    setErrors((prev) => {
      const errs = { ...prev };
      if (field === "name") {
        if (!form.name.trim()) errs.name = "Cause name is required";
        else if (form.name.trim().length < 4)
          errs.name = "Name must be at least 4 characters";
        else errs.name = undefined;
      }
      if (field === "description") {
        if (!form.description.trim())
          errs.description = "Description is required";
        else if (form.description.trim().length < 20)
          errs.description = "Description must be at least 20 characters";
        else errs.description = undefined;
      }
      if (field === "category") {
        errs.category = !form.category ? "Select a category" : undefined;
      }
      if (field === "impactMetricsLabel") {
        errs.impactMetricsLabel = !form.impactMetricsLabel.trim()
          ? "Impact metric label is required"
          : undefined;
      }
      return errs;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const req: CreateCauseRequest = {
      name: form.name.trim(),
      description: form.description.trim(),
      category: form.category as CauseCategory,
      impactMetricsLabel: form.impactMetricsLabel.trim(),
      currency: (form.currency || "USD") as Currency,
      riskProfile: (form.riskProfile || "Moderate") as RiskProfile,
      ...(form.fundingTarget
        ? {
            fundingTarget: BigInt(
              Math.round(Number.parseFloat(form.fundingTarget)),
            ),
          }
        : {}),
    };

    try {
      const cause = await createCause(req);
      if (form.submitForReview) {
        await submitCause(cause.id);
        toast.success("Cause created & submitted for review", {
          description: `"${req.name}" is now Under Review by the Shariah Board.`,
        });
      } else {
        toast.success("Cause created successfully", {
          description: `"${req.name}" has been saved as a Draft cause.`,
        });
      }
      handleClose();
    } catch {
      toast.error("Failed to create cause", {
        description: "Please try again or check your connection.",
      });
    }
  }

  function handleClose() {
    setForm({
      name: "",
      description: "",
      category: "",
      fundingTarget: "",
      impactMetricsLabel: "",
      currency: "",
      riskProfile: "",
      submitForReview: false,
    });
    setErrors({});
    onClose();
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent
        className="max-w-lg w-full max-h-[90vh] overflow-y-auto"
        data-ocid="create-cause-modal"
      >
        <DialogHeader>
          <DialogTitle className="text-heading flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            Create New Cause
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2" noValidate>
          {/* Name */}
          <div className="space-y-1.5">
            <Label htmlFor="cause-name">
              Cause Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="cause-name"
              placeholder="e.g. Islamic Education Scholarships"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              onBlur={() => handleFieldBlur("name")}
              aria-invalid={!!errors.name}
              data-ocid="cause-name-input"
            />
            {errors.name && (
              <p className="text-xs text-destructive" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label htmlFor="cause-desc">
              Description <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="cause-desc"
              placeholder="Describe the cause's purpose, target beneficiaries, and expected impact..."
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
              onBlur={() => handleFieldBlur("description")}
              aria-invalid={!!errors.description}
              data-ocid="cause-desc-input"
            />
            {errors.description && (
              <p className="text-xs text-destructive" role="alert">
                {errors.description}
              </p>
            )}
          </div>

          {/* Category + Currency + Risk Profile */}
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="cause-category">
                Category <span className="text-destructive">*</span>
              </Label>
              <Select
                value={form.category}
                onValueChange={(v) => {
                  setForm((f) => ({ ...f, category: v as CauseCategory }));
                  setErrors((e) => ({ ...e, category: undefined }));
                }}
              >
                <SelectTrigger
                  id="cause-category"
                  aria-invalid={!!errors.category}
                  data-ocid="cause-category-select"
                >
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c.value} value={c.value}>
                      {c.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.category && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.category}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="cause-currency">Currency</Label>
              <Select
                value={form.currency}
                onValueChange={(v) =>
                  setForm((f) => ({ ...f, currency: v as Currency }))
                }
              >
                <SelectTrigger
                  id="cause-currency"
                  data-ocid="cause-currency-select"
                >
                  <SelectValue placeholder="USD" />
                </SelectTrigger>
                <SelectContent>
                  {CURRENCIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="cause-risk">Risk Profile</Label>
              <Select
                value={form.riskProfile}
                onValueChange={(v) =>
                  setForm((f) => ({ ...f, riskProfile: v as RiskProfile }))
                }
              >
                <SelectTrigger id="cause-risk" data-ocid="cause-risk-select">
                  <SelectValue placeholder="Select risk" />
                </SelectTrigger>
                <SelectContent>
                  {RISK_PROFILES.map((r) => (
                    <SelectItem key={r.value} value={r.value}>
                      {r.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Funding target */}
          <div className="space-y-1.5">
            <Label htmlFor="cause-target">Funding Target (optional)</Label>
            <Input
              id="cause-target"
              type="number"
              placeholder="e.g. 500000"
              min="0"
              value={form.fundingTarget}
              onChange={(e) =>
                setForm((f) => ({ ...f, fundingTarget: e.target.value }))
              }
              data-ocid="cause-target-input"
            />
            <p className="text-xs text-muted-foreground">
              Leave blank if no specific funding target is set
            </p>
          </div>

          {/* Impact metrics */}
          <div className="space-y-1.5">
            <Label htmlFor="cause-metric">
              Impact Metrics Label <span className="text-destructive">*</span>
            </Label>
            <Input
              id="cause-metric"
              placeholder="e.g. Scholars Funded per Year"
              value={form.impactMetricsLabel}
              onChange={(e) =>
                setForm((f) => ({ ...f, impactMetricsLabel: e.target.value }))
              }
              onBlur={() => handleFieldBlur("impactMetricsLabel")}
              aria-invalid={!!errors.impactMetricsLabel}
              data-ocid="cause-metric-input"
            />
            {errors.impactMetricsLabel && (
              <p className="text-xs text-destructive" role="alert">
                {errors.impactMetricsLabel}
              </p>
            )}
          </div>

          {/* Submit for review toggle */}
          <div className="flex items-center gap-3 rounded-lg bg-muted/40 border border-border p-3">
            <input
              type="checkbox"
              id="submit-review"
              checked={form.submitForReview}
              onChange={(e) =>
                setForm((f) => ({ ...f, submitForReview: e.target.checked }))
              }
              className="h-4 w-4 rounded border-border accent-primary"
              data-ocid="submit-for-review-checkbox"
            />
            <Label
              htmlFor="submit-review"
              className="cursor-pointer text-sm font-normal"
            >
              Submit for Shariah Board review immediately after creation
            </Label>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={handleClose}
              data-ocid="cancel-create-cause-btn"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={isPending}
              data-ocid="submit-create-cause-btn"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {form.submitForReview
                    ? "Creating & Submitting…"
                    : "Creating…"}
                </>
              ) : form.submitForReview ? (
                "Create & Submit for Review"
              ) : (
                "Create Cause"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
