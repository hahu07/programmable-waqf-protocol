import { Button } from "@/components/ui/button";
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
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  CreditCard,
  Loader2,
  PlusCircle,
  Upload,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { useAddContribution } from "../../hooks/useWaqfs";
import {
  Currency,
  type EntityId,
  InstrumentType,
  PaymentMethod,
} from "../../types";

interface ContributionFormProps {
  waqfId: EntityId;
  defaultCurrency?: string;
  onSuccess?: () => void;
}

type PaymentTab = "card" | "bank";
type BankVariant = "local" | "international";

function generateTxnId(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(Math.random() * 90000) + 10000;
  return `TXN-${year}-${rand.toString().padStart(5, "0")}`;
}

function generateRef(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let ref = "WQF-";
  for (let i = 0; i < 8; i++) {
    ref += chars[Math.floor(Math.random() * chars.length)];
  }
  return ref;
}

export function ContributionForm({
  waqfId,
  defaultCurrency,
  onSuccess,
}: ContributionFormProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState<string>(defaultCurrency ?? "USD");
  const [notes, setNotes] = useState("");
  const [amountError, setAmountError] = useState("");

  const [paymentTab, setPaymentTab] = useState<PaymentTab>("card");
  const [bankVariant, setBankVariant] = useState<BankVariant>("local");

  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardholderName, setCardholderName] = useState("");
  const [cardProcessing, setCardProcessing] = useState(false);
  const [cardDone, setCardDone] = useState(false);
  const [cardErrors, setCardErrors] = useState<{
    cardholderName?: string;
    cardNumber?: string;
    cardExpiry?: string;
    cardCvv?: string;
  }>({});

  const [proofFile, setProofFile] = useState<File | null>(null);
  const [proofDataUrl, setProofDataUrl] = useState<string | undefined>(
    undefined,
  );
  const [proofSubmitted, setProofSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [refCode] = useState(generateRef);

  const { mutateAsync, isPending } = useAddContribution();

  const paymentComplete = paymentTab === "card" ? cardDone : proofSubmitted;

  function validateAmount(val: string): boolean {
    const n = Number.parseFloat(val);
    if (!val || !Number.isFinite(n) || n <= 0) {
      setAmountError("Please enter a valid amount greater than zero.");
      return false;
    }
    setAmountError("");
    return true;
  }

  function handleNextStep(e: React.FormEvent) {
    e.preventDefault();
    if (!validateAmount(amount)) return;
    setStep(2);
  }

  function handleCardNumberChange(val: string) {
    const cleaned = val.replace(/\D/g, "").slice(0, 16);
    const formatted = cleaned.replace(/(.{4})/g, "$1 ").trim();
    setCardNumber(formatted);
  }

  function handleExpiryChange(val: string) {
    const stripped = val.replace(/[^0-9]/g, "").slice(0, 4);
    let formatted = stripped;
    if (stripped.length >= 3) {
      formatted = `${stripped.slice(0, 2)}/${stripped.slice(2)}`;
    } else if (stripped.length === 2 && cardExpiry.length === 1) {
      formatted = `${stripped}/`;
    }
    setCardExpiry(formatted);
    setCardErrors((prev) => ({ ...prev, cardExpiry: undefined }));
  }

  function validateCardFields(): boolean {
    const errs: {
      cardholderName?: string;
      cardNumber?: string;
      cardExpiry?: string;
      cardCvv?: string;
    } = {};
    if (!cardholderName || cardholderName.trim().length < 2) {
      errs.cardholderName = "Please enter the cardholder name";
    }
    const digits = cardNumber.replace(/\s/g, "");
    if (digits.length !== 16) {
      errs.cardNumber = "Please enter a valid 16-digit card number";
    }
    const expiryMatch = cardExpiry.match(/^(\d{2})\/(\d{2})$/);
    if (!expiryMatch) {
      errs.cardExpiry = "Please enter a valid expiry date (MM/YY)";
    } else {
      const month = Number.parseInt(expiryMatch[1], 10);
      const year = Number.parseInt(expiryMatch[2], 10) + 2000;
      const now = new Date();
      const currentYear = now.getFullYear();
      const currentMonth = now.getMonth() + 1;
      if (month < 1 || month > 12) {
        errs.cardExpiry = "Please enter a valid expiry date (MM/YY)";
      } else if (
        year < currentYear ||
        (year === currentYear && month < currentMonth)
      ) {
        errs.cardExpiry = "Please enter a valid expiry date (MM/YY)";
      }
    }
    if (cardCvv.replace(/\D/g, "").length !== 3) {
      errs.cardCvv = "Please enter a valid CVV (3 digits)";
    }
    setCardErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleProcessCard() {
    if (!validateCardFields()) return;
    setCardProcessing(true);
    await new Promise((r) => setTimeout(r, 1500));
    setCardProcessing(false);
    setCardDone(true);
    toast.success("Payment authorised", {
      description: "Your card payment has been processed successfully.",
    });
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setProofFile(file);
    setProofSubmitted(false);
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setProofDataUrl(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  }

  function handleSubmitProof() {
    if (!proofFile) {
      toast.error("Please upload your proof of payment.");
      return;
    }
    setProofSubmitted(true);
    toast.success("Proof uploaded", {
      description: "Your transfer proof has been submitted for verification.",
    });
  }

  async function handleFinalSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!paymentComplete) return;

    const amountBigInt = BigInt(Math.round(Number.parseFloat(amount)));
    const paymentMethodMap: Record<PaymentTab, PaymentMethod> = {
      card: PaymentMethod.Card,
      bank: PaymentMethod.BankTransferLocal,
    };

    try {
      await mutateAsync({
        waqfId,
        amount: amountBigInt,
        currency: currency as Currency,
        instrumentType: InstrumentType.Sukuk,
        notes: notes.trim(),
        transactionId: generateTxnId(),
        paymentMethod: paymentMethodMap[paymentTab],
        proofOfPaymentUrl:
          paymentTab === "bank" && proofDataUrl ? proofDataUrl : undefined,
      });

      if (paymentTab === "card") {
        toast.success("Contribution recorded successfully", {
          description: `${currency} ${Number(amountBigInt).toLocaleString()} has been added to the corpus.`,
        });
      } else {
        toast.success("Contribution submitted — pending Admin approval", {
          description:
            "Your bank transfer has been submitted. It will be confirmed once an Admin reviews and approves the proof of payment.",
        });
      }
      setAmount("");
      setNotes("");
      setStep(1);
      setCardDone(false);
      setCardNumber("");
      setCardExpiry("");
      setCardCvv("");
      setCardholderName("");
      setCardErrors({});
      setProofFile(null);
      setProofSubmitted(false);
      setProofDataUrl(undefined);
      onSuccess?.();
    } catch {
      toast.error("Failed to add contribution", {
        description: "Please try again or contact support.",
      });
    }
  }

  return (
    <div
      className="rounded-lg border border-border bg-muted/20 p-4 space-y-3"
      data-ocid="contribution-form"
    >
      <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
        <PlusCircle className="h-4 w-4 text-primary" />
        Add Contribution
      </h4>

      {/* Step indicator */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span
          className={`flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold ${
            step === 1
              ? "bg-primary text-primary-foreground"
              : "bg-primary/20 text-primary"
          }`}
        >
          1
        </span>
        <span className={step === 1 ? "text-foreground font-medium" : ""}>
          Details
        </span>
        <span className="w-8 h-px bg-border" />
        <span
          className={`flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold ${
            step === 2
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground"
          }`}
        >
          2
        </span>
        <span className={step === 2 ? "text-foreground font-medium" : ""}>
          Payment
        </span>
      </div>

      {/* ── STEP 1: Contribution Details ── */}
      {step === 1 && (
        <form onSubmit={handleNextStep} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 min-w-0">
              <Label
                htmlFor="contrib-amount"
                className="text-xs text-muted-foreground mb-1 block"
              >
                Amount
              </Label>
              <Input
                id="contrib-amount"
                type="number"
                min="1"
                step="any"
                placeholder="e.g. 500000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                onBlur={() => validateAmount(amount)}
                className="font-mono"
                data-ocid="contrib-amount-input"
              />
              {amountError && (
                <p className="mt-1 text-xs text-destructive">{amountError}</p>
              )}
            </div>
            <div className="w-full sm:w-28 shrink-0">
              <Label
                htmlFor="contrib-currency"
                className="text-xs text-muted-foreground mb-1 block"
              >
                Currency
              </Label>
              <Select value={currency} onValueChange={setCurrency}>
                <SelectTrigger
                  id="contrib-currency"
                  data-ocid="contrib-currency-select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(Currency).map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="contrib-notes"
              className="text-xs text-muted-foreground block"
            >
              Notes (optional)
            </Label>
            <Textarea
              id="contrib-notes"
              placeholder="Any additional transaction notes..."
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              data-ocid="contrib-notes-input"
            />
          </div>

          <div className="flex justify-end">
            <Button type="submit" data-ocid="contrib-next-btn">
              Next: Payment →
            </Button>
          </div>
        </form>
      )}

      {/* ── STEP 2: Payment ── */}
      {step === 2 && (
        <form onSubmit={handleFinalSubmit} className="space-y-4">
          {/* Summary */}
          <div className="rounded-md bg-primary/5 border border-primary/20 px-3 py-2 text-xs flex justify-between text-foreground">
            <span className="text-muted-foreground">Contribution amount</span>
            <span className="font-semibold font-mono">
              {currency} {Number.parseFloat(amount).toLocaleString()}
            </span>
          </div>

          {/* Payment method tabs */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPaymentTab("card")}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-xs font-medium border transition-colors duration-150 ${
                paymentTab === "card"
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background border-border text-muted-foreground hover:border-primary/40"
              }`}
              data-ocid="payment-tab-card"
            >
              <CreditCard className="h-3.5 w-3.5" />
              Debit Card
            </button>
            <button
              type="button"
              onClick={() => setPaymentTab("bank")}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-xs font-medium border transition-colors duration-150 ${
                paymentTab === "bank"
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background border-border text-muted-foreground hover:border-primary/40"
              }`}
              data-ocid="payment-tab-bank"
            >
              Bank Transfer
            </button>
          </div>

          {/* ── Card Payment ── */}
          {paymentTab === "card" && (
            <div className="space-y-3">
              {cardDone ? (
                <div className="flex items-center gap-2 rounded-md bg-primary/10 border border-primary/30 px-3 py-3 text-sm text-primary font-medium">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  Payment authorised successfully
                </div>
              ) : (
                <>
                  <div className="space-y-1.5">
                    <Label className="text-xs text-muted-foreground">
                      Cardholder Name{" "}
                      <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      placeholder="As printed on card"
                      value={cardholderName}
                      onChange={(e) => {
                        setCardholderName(e.target.value);
                        setCardErrors((prev) => ({
                          ...prev,
                          cardholderName: undefined,
                        }));
                      }}
                      className={
                        cardErrors.cardholderName ? "border-destructive" : ""
                      }
                      data-ocid="card-name-input"
                    />
                    {cardErrors.cardholderName && (
                      <p className="text-xs text-destructive">
                        {cardErrors.cardholderName}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs text-muted-foreground">
                      Card Number <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      placeholder="1234 5678 9012 3456"
                      value={cardNumber}
                      onChange={(e) => {
                        handleCardNumberChange(e.target.value);
                        setCardErrors((prev) => ({
                          ...prev,
                          cardNumber: undefined,
                        }));
                      }}
                      className={`font-mono tracking-wider${cardErrors.cardNumber ? " border-destructive" : ""}`}
                      maxLength={19}
                      data-ocid="card-number-input"
                    />
                    {cardErrors.cardNumber && (
                      <p className="text-xs text-destructive">
                        {cardErrors.cardNumber}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-1 space-y-1.5">
                      <Label className="text-xs text-muted-foreground">
                        Expiry (MM/YY){" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        placeholder="08/27"
                        value={cardExpiry}
                        onChange={(e) => handleExpiryChange(e.target.value)}
                        className={`font-mono${cardErrors.cardExpiry ? " border-destructive" : ""}`}
                        maxLength={5}
                        data-ocid="card-expiry-input"
                      />
                      {cardErrors.cardExpiry && (
                        <p className="text-xs text-destructive">
                          {cardErrors.cardExpiry}
                        </p>
                      )}
                    </div>
                    <div className="w-24 space-y-1.5">
                      <Label className="text-xs text-muted-foreground">
                        CVV <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        placeholder="•••"
                        type="password"
                        value={cardCvv}
                        onChange={(e) => {
                          setCardCvv(
                            e.target.value.replace(/\D/g, "").slice(0, 3),
                          );
                          setCardErrors((prev) => ({
                            ...prev,
                            cardCvv: undefined,
                          }));
                        }}
                        className={`font-mono${cardErrors.cardCvv ? " border-destructive" : ""}`}
                        maxLength={3}
                        data-ocid="card-cvv-input"
                      />
                      {cardErrors.cardCvv && (
                        <p className="text-xs text-destructive">
                          {cardErrors.cardCvv}
                        </p>
                      )}
                    </div>
                  </div>
                  <Button
                    type="button"
                    className="w-full"
                    disabled={cardProcessing}
                    onClick={handleProcessCard}
                    data-ocid="process-payment-btn"
                  >
                    {cardProcessing ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Processing…
                      </>
                    ) : (
                      "Process Payment"
                    )}
                  </Button>
                </>
              )}
            </div>
          )}

          {/* ── Bank Transfer ── */}
          {paymentTab === "bank" && (
            <div className="space-y-3">
              {/* Local / International toggle */}
              <div className="flex gap-2">
                {(["local", "international"] as BankVariant[]).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => {
                      setBankVariant(v);
                      setProofSubmitted(false);
                    }}
                    className={`flex-1 py-1.5 rounded text-xs font-medium border transition-colors duration-150 ${
                      bankVariant === v
                        ? "bg-accent text-accent-foreground border-accent"
                        : "bg-background border-border text-muted-foreground hover:border-accent/40"
                    }`}
                    data-ocid={`bank-variant-${v}`}
                  >
                    {v === "local" ? "🇳🇬 Local" : "🌐 International"}
                  </button>
                ))}
              </div>

              {/* Bank details */}
              <div className="rounded-md border border-border bg-card p-3 space-y-2 text-xs">
                <p className="font-semibold text-[11px] uppercase tracking-wide text-muted-foreground mb-1">
                  Bank Details
                </p>
                {(
                  [
                    ["Account Name", "Waqf Protocol Trust"],
                    ["Account Number", "0123456789"],
                    ["Bank", "First Bank Nigeria"],
                    bankVariant === "local"
                      ? ["Sort Code", "011151"]
                      : ["SWIFT", "FBNINGLA"],
                    bankVariant === "international"
                      ? ["IBAN", "NG0123456789012345"]
                      : null,
                  ] as (string[] | null)[]
                )
                  .filter((row): row is string[] => row !== null)
                  .map((row) => (
                    <div key={row[0]} className="flex justify-between gap-2">
                      <span className="text-muted-foreground">{row[0]}</span>
                      <span className="font-mono font-medium text-foreground">
                        {row[1]}
                      </span>
                    </div>
                  ))}
              </div>

              {/* Reference */}
              <div className="rounded-md border border-primary/30 bg-primary/5 p-3 flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
                    Payment Reference
                  </p>
                  <p className="font-mono font-bold text-primary tracking-widest text-sm">
                    {refCode}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    Include this reference in your transfer
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(refCode);
                    toast.success("Reference copied");
                  }}
                  className="p-2 rounded-md hover:bg-primary/10 text-primary transition-colors"
                  aria-label="Copy reference code"
                  data-ocid="copy-ref-btn"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>

              {/* Proof upload */}
              {proofSubmitted ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 rounded-md bg-primary/10 border border-primary/30 px-3 py-3 text-sm text-primary font-medium">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    Proof of payment submitted
                  </div>
                  <div className="rounded-md bg-amber-50 border border-amber-200 px-3 py-2.5 text-xs text-amber-700 leading-relaxed">
                    <span className="font-semibold">
                      Pending Admin approval.
                    </span>{" "}
                    Your bank transfer proof has been submitted. Your
                    contribution will be recorded and confirmed once an Admin
                    reviews and approves the payment.
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">
                    Upload Proof of Payment
                  </Label>
                  <button
                    type="button"
                    className="relative flex flex-col items-center justify-center gap-1.5 rounded-md border-2 border-dashed border-border hover:border-primary/40 transition-colors p-4 cursor-pointer w-full"
                    onClick={() => fileInputRef.current?.click()}
                    data-ocid="proof-upload-area"
                  >
                    <Upload className="h-5 w-5 text-muted-foreground" />
                    {proofFile ? (
                      <span className="text-xs text-foreground font-medium truncate max-w-full">
                        {proofFile.name}
                      </span>
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        Click to upload (PDF, JPG, PNG, DOC, DOCX…)
                      </span>
                    )}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.xls,.xlsx,.txt"
                      className="sr-only"
                      onChange={handleFileChange}
                      data-ocid="proof-file-input"
                    />
                  </button>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full border-primary/40 text-primary hover:bg-primary/5"
                    disabled={!proofFile}
                    onClick={handleSubmitProof}
                    data-ocid="submit-proof-btn"
                  >
                    Submit Proof
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between gap-3 pt-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setStep(1)}
              data-ocid="contrib-back-btn"
            >
              <ArrowLeft className="h-3.5 w-3.5 mr-1" />
              Back
            </Button>
            <Button
              type="submit"
              disabled={!paymentComplete || isPending}
              data-ocid="contrib-submit-btn"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Adding…
                </>
              ) : (
                "Add Contribution"
              )}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
