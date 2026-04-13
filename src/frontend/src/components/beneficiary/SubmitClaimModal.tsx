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
import { Loader2, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCreateClaim } from "../../hooks/useClaims";
import { useMyWaqfs } from "../../hooks/useWaqfs";
import { generateSampleWaqfs } from "../../lib/sampleData";
import { Currency, type Waqf } from "../../types";

const CURRENCY_OPTIONS: { value: Currency; label: string; symbol: string }[] = [
  { value: Currency.NGN, label: "NGN — Nigerian Naira", symbol: "₦" },
  { value: Currency.USD, label: "USD — US Dollar", symbol: "$" },
  { value: Currency.GBP, label: "GBP — British Pound", symbol: "£" },
  { value: Currency.EUR, label: "EUR — Euro", symbol: "€" },
];

interface SubmitClaimModalProps {
  open: boolean;
  onClose: () => void;
}

export function SubmitClaimModal({ open, onClose }: SubmitClaimModalProps) {
  const createClaim = useCreateClaim();
  const { data: backendWaqfs } = useMyWaqfs();
  const waqfs: Waqf[] =
    backendWaqfs && backendWaqfs.length > 0
      ? backendWaqfs
      : generateSampleWaqfs().slice(0, 4);

  const [waqfId, setWaqfId] = useState<string>("");
  const [amount, setAmount] = useState<string>("");
  const [currency, setCurrency] = useState<Currency>(Currency.NGN);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const selectedSymbol =
    CURRENCY_OPTIONS.find((c) => c.value === currency)?.symbol ?? "₦";

  function validate() {
    const errs: Record<string, string> = {};
    if (!waqfId) errs.waqfId = "Please select a waqf.";
    const amt = Number.parseFloat(amount);
    if (!amount || Number.isNaN(amt) || amt <= 0)
      errs.amount = "Enter a valid positive amount.";
    return errs;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    try {
      await createClaim.mutateAsync({
        waqfId: BigInt(waqfId),
        amount: BigInt(Math.round(Number.parseFloat(amount))),
        currency,
      });
      toast.success("Claim submitted successfully", {
        description:
          "Your claim has been submitted and will be reviewed by the Admin, then the Shariah Board.",
      });
      handleClose();
    } catch {
      toast.error("Failed to submit claim", {
        description: "Please try again or contact your waqf administrator.",
      });
    }
  }

  function handleClose() {
    setWaqfId("");
    setAmount("");
    setCurrency(Currency.NGN);
    setErrors({});
    onClose();
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent
        className="max-w-md"
        aria-describedby="submit-claim-desc"
        data-ocid="submit-claim-modal"
      >
        <DialogHeader>
          <DialogTitle className="font-display flex items-center gap-2 text-foreground">
            <ShieldCheck className="h-5 w-5 text-primary" />
            Submit New Claim
          </DialogTitle>
          <p
            id="submit-claim-desc"
            className="text-xs text-muted-foreground mt-1"
          >
            Claims follow a sequential 2-signature approval: Admin first, then
            Shariah Board.
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit} noValidate className="space-y-5 mt-2">
          {/* Waqf selector */}
          <div className="space-y-1.5">
            <Label htmlFor="claim-waqf" className="text-sm font-medium">
              Waqf <span className="text-destructive">*</span>
            </Label>
            <Select
              value={waqfId}
              onValueChange={(v) => {
                setWaqfId(v);
                setErrors((e) => ({ ...e, waqfId: "" }));
              }}
            >
              <SelectTrigger
                id="claim-waqf"
                className={errors.waqfId ? "border-destructive" : ""}
                data-ocid="claim-waqf-select"
              >
                <SelectValue placeholder="Select a waqf…" />
              </SelectTrigger>
              <SelectContent>
                {waqfs.map((w) => (
                  <SelectItem key={w.id.toString()} value={w.id.toString()}>
                    <span className="font-medium">{w.name}</span>
                    <span className="ml-1.5 text-muted-foreground text-xs">
                      ({w.waqfType})
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.waqfId && (
              <p className="text-xs text-destructive">{errors.waqfId}</p>
            )}
          </div>

          {/* Amount + Currency row */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5 col-span-1">
              <Label htmlFor="claim-amount" className="text-sm font-medium">
                Amount <span className="text-destructive">*</span>
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-mono">
                  {selectedSymbol}
                </span>
                <Input
                  id="claim-amount"
                  type="number"
                  min="1"
                  step="1"
                  placeholder="0"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    setErrors((err) => ({ ...err, amount: "" }));
                  }}
                  className={`pl-7 ${errors.amount ? "border-destructive" : ""}`}
                  data-ocid="claim-amount-input"
                />
              </div>
              {errors.amount && (
                <p className="text-xs text-destructive">{errors.amount}</p>
              )}
            </div>

            <div className="space-y-1.5 col-span-1">
              <Label htmlFor="claim-currency" className="text-sm font-medium">
                Currency
              </Label>
              <Select
                value={currency}
                onValueChange={(v) => setCurrency(v as Currency)}
              >
                <SelectTrigger
                  id="claim-currency"
                  data-ocid="claim-currency-select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CURRENCY_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Info callout */}
          <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs text-muted-foreground leading-relaxed">
            <span className="font-semibold text-foreground">
              Sequential approval process:
            </span>{" "}
            Admin reviews first. Upon approval, Shariah Board performs final
            review. Both signatures are required before disbursement.
          </div>

          <div className="flex gap-3 pt-1">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={handleClose}
              data-ocid="claim-cancel-btn"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-primary hover:bg-primary/90"
              disabled={createClaim.isPending}
              data-ocid="claim-submit-btn"
            >
              {createClaim.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Submitting…
                </>
              ) : (
                "Submit Claim"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
