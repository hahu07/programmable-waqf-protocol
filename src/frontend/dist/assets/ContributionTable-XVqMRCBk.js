import { r as reactExports, j as jsxRuntimeExports, C as Currency, b as ue, P as PaymentMethod, I as InstrumentType } from "./index-NLdnOD_h.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { I as Input } from "./input-BIbW73hK.js";
import { L as Label } from "./label-BC6NFawe.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DyCn8EmA.js";
import { T as Textarea } from "./textarea-DN6e-g49.js";
import { c as useAddContribution } from "./useWaqfs-mm6f_p4O.js";
import { C as CirclePlus } from "./circle-plus-CyEjPzZC.js";
import { C as CreditCard } from "./Layout-Bty2-QRa.js";
import { C as CircleCheck } from "./circle-check-Cp1A7dip.js";
import { L as LoaderCircle } from "./loader-circle-C5j-HC5B.js";
import { c as createLucideIcon } from "./x-BokeXKHc.js";
import { U as Upload } from "./upload-B7SZYnjn.js";
import { A as ArrowLeft } from "./arrow-left-D-igSowD.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-CYm2ED7u.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M17 7 7 17", key: "15tmo1" }],
  ["path", { d: "M17 17H7V7", key: "1org7z" }]
];
const ArrowDownLeft = createLucideIcon("arrow-down-left", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode);
function generateTxnId() {
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  const rand = Math.floor(Math.random() * 9e4) + 1e4;
  return `TXN-${year}-${rand.toString().padStart(5, "0")}`;
}
function generateRef() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let ref = "WQF-";
  for (let i = 0; i < 8; i++) {
    ref += chars[Math.floor(Math.random() * chars.length)];
  }
  return ref;
}
function ContributionForm({
  waqfId,
  defaultCurrency,
  onSuccess
}) {
  const [step, setStep] = reactExports.useState(1);
  const [amount, setAmount] = reactExports.useState("");
  const [currency, setCurrency] = reactExports.useState(defaultCurrency ?? "USD");
  const [notes, setNotes] = reactExports.useState("");
  const [amountError, setAmountError] = reactExports.useState("");
  const [paymentTab, setPaymentTab] = reactExports.useState("card");
  const [bankVariant, setBankVariant] = reactExports.useState("local");
  const [cardNumber, setCardNumber] = reactExports.useState("");
  const [cardExpiry, setCardExpiry] = reactExports.useState("");
  const [cardCvv, setCardCvv] = reactExports.useState("");
  const [cardholderName, setCardholderName] = reactExports.useState("");
  const [cardProcessing, setCardProcessing] = reactExports.useState(false);
  const [cardDone, setCardDone] = reactExports.useState(false);
  const [cardErrors, setCardErrors] = reactExports.useState({});
  const [proofFile, setProofFile] = reactExports.useState(null);
  const [proofDataUrl, setProofDataUrl] = reactExports.useState(
    void 0
  );
  const [proofSubmitted, setProofSubmitted] = reactExports.useState(false);
  const fileInputRef = reactExports.useRef(null);
  const [refCode] = reactExports.useState(generateRef);
  const { mutateAsync, isPending } = useAddContribution();
  const paymentComplete = paymentTab === "card" ? cardDone : proofSubmitted;
  function validateAmount(val) {
    const n = Number.parseFloat(val);
    if (!val || !Number.isFinite(n) || n <= 0) {
      setAmountError("Please enter a valid amount greater than zero.");
      return false;
    }
    setAmountError("");
    return true;
  }
  function handleNextStep(e) {
    e.preventDefault();
    if (!validateAmount(amount)) return;
    setStep(2);
  }
  function handleCardNumberChange(val) {
    const cleaned = val.replace(/\D/g, "").slice(0, 16);
    const formatted = cleaned.replace(/(.{4})/g, "$1 ").trim();
    setCardNumber(formatted);
  }
  function handleExpiryChange(val) {
    const stripped = val.replace(/[^0-9]/g, "").slice(0, 4);
    let formatted = stripped;
    if (stripped.length >= 3) {
      formatted = `${stripped.slice(0, 2)}/${stripped.slice(2)}`;
    } else if (stripped.length === 2 && cardExpiry.length === 1) {
      formatted = `${stripped}/`;
    }
    setCardExpiry(formatted);
    setCardErrors((prev) => ({ ...prev, cardExpiry: void 0 }));
  }
  function validateCardFields() {
    const errs = {};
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
      const year = Number.parseInt(expiryMatch[2], 10) + 2e3;
      const now = /* @__PURE__ */ new Date();
      const currentYear = now.getFullYear();
      const currentMonth = now.getMonth() + 1;
      if (month < 1 || month > 12) {
        errs.cardExpiry = "Please enter a valid expiry date (MM/YY)";
      } else if (year < currentYear || year === currentYear && month < currentMonth) {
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
    ue.success("Payment authorised", {
      description: "Your card payment has been processed successfully."
    });
  }
  function handleFileChange(e) {
    var _a;
    const file = ((_a = e.target.files) == null ? void 0 : _a[0]) ?? null;
    setProofFile(file);
    setProofSubmitted(false);
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        var _a2;
        return setProofDataUrl((_a2 = ev.target) == null ? void 0 : _a2.result);
      };
      reader.readAsDataURL(file);
    }
  }
  function handleSubmitProof() {
    if (!proofFile) {
      ue.error("Please upload your proof of payment.");
      return;
    }
    setProofSubmitted(true);
    ue.success("Proof uploaded", {
      description: "Your transfer proof has been submitted for verification."
    });
  }
  async function handleFinalSubmit(e) {
    e.preventDefault();
    if (!paymentComplete) return;
    const amountBigInt = BigInt(Math.round(Number.parseFloat(amount)));
    const paymentMethodMap = {
      card: PaymentMethod.Card,
      bank: PaymentMethod.BankTransferLocal
    };
    try {
      await mutateAsync({
        waqfId,
        amount: amountBigInt,
        currency,
        instrumentType: InstrumentType.Sukuk,
        notes: notes.trim(),
        transactionId: generateTxnId(),
        paymentMethod: paymentMethodMap[paymentTab],
        proofOfPaymentUrl: paymentTab === "bank" && proofDataUrl ? proofDataUrl : void 0
      });
      if (paymentTab === "card") {
        ue.success("Contribution recorded successfully", {
          description: `${currency} ${Number(amountBigInt).toLocaleString()} has been added to the corpus.`
        });
      } else {
        ue.success("Contribution submitted — pending Admin approval", {
          description: "Your bank transfer has been submitted. It will be confirmed once an Admin reviews and approves the proof of payment."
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
      setProofDataUrl(void 0);
      onSuccess == null ? void 0 : onSuccess();
    } catch {
      ue.error("Failed to add contribution", {
        description: "Please try again or contact support."
      });
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-lg border border-border bg-muted/20 p-4 space-y-3",
      "data-ocid": "contribution-form",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h4", { className: "text-sm font-semibold text-foreground flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-4 w-4 text-primary" }),
          "Add Contribution"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold ${step === 1 ? "bg-primary text-primary-foreground" : "bg-primary/20 text-primary"}`,
              children: "1"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: step === 1 ? "text-foreground font-medium" : "", children: "Details" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-8 h-px bg-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold ${step === 2 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`,
              children: "2"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: step === 2 ? "text-foreground font-medium" : "", children: "Payment" })
        ] }),
        step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleNextStep, className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "contrib-amount",
                  className: "text-xs text-muted-foreground mb-1 block",
                  children: "Amount"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "contrib-amount",
                  type: "number",
                  min: "1",
                  step: "any",
                  placeholder: "e.g. 500000",
                  value: amount,
                  onChange: (e) => setAmount(e.target.value),
                  onBlur: () => validateAmount(amount),
                  className: "font-mono",
                  "data-ocid": "contrib-amount-input"
                }
              ),
              amountError && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-destructive", children: amountError })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full sm:w-28 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "contrib-currency",
                  className: "text-xs text-muted-foreground mb-1 block",
                  children: "Currency"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: currency, onValueChange: setCurrency, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    id: "contrib-currency",
                    "data-ocid": "contrib-currency-select",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: Object.values(Currency).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: c }, c)) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "contrib-notes",
                className: "text-xs text-muted-foreground block",
                children: "Notes (optional)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "contrib-notes",
                placeholder: "Any additional transaction notes...",
                rows: 2,
                value: notes,
                onChange: (e) => setNotes(e.target.value),
                "data-ocid": "contrib-notes-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", "data-ocid": "contrib-next-btn", children: "Next: Payment →" }) })
        ] }),
        step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleFinalSubmit, className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md bg-primary/5 border border-primary/20 px-3 py-2 text-xs flex justify-between text-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Contribution amount" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold font-mono", children: [
              currency,
              " ",
              Number.parseFloat(amount).toLocaleString()
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setPaymentTab("card"),
                className: `flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-xs font-medium border transition-colors duration-150 ${paymentTab === "card" ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border text-muted-foreground hover:border-primary/40"}`,
                "data-ocid": "payment-tab-card",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-3.5 w-3.5" }),
                  "Debit Card"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setPaymentTab("bank"),
                className: `flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-xs font-medium border transition-colors duration-150 ${paymentTab === "bank" ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border text-muted-foreground hover:border-primary/40"}`,
                "data-ocid": "payment-tab-bank",
                children: "Bank Transfer"
              }
            )
          ] }),
          paymentTab === "card" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: cardDone ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-md bg-primary/10 border border-primary/30 px-3 py-3 text-sm text-primary font-medium", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-5 w-5 shrink-0" }),
            "Payment authorised successfully"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs text-muted-foreground", children: [
                "Cardholder Name",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: "As printed on card",
                  value: cardholderName,
                  onChange: (e) => {
                    setCardholderName(e.target.value);
                    setCardErrors((prev) => ({
                      ...prev,
                      cardholderName: void 0
                    }));
                  },
                  className: cardErrors.cardholderName ? "border-destructive" : "",
                  "data-ocid": "card-name-input"
                }
              ),
              cardErrors.cardholderName && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: cardErrors.cardholderName })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs text-muted-foreground", children: [
                "Card Number ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: "1234 5678 9012 3456",
                  value: cardNumber,
                  onChange: (e) => {
                    handleCardNumberChange(e.target.value);
                    setCardErrors((prev) => ({
                      ...prev,
                      cardNumber: void 0
                    }));
                  },
                  className: `font-mono tracking-wider${cardErrors.cardNumber ? " border-destructive" : ""}`,
                  maxLength: 19,
                  "data-ocid": "card-number-input"
                }
              ),
              cardErrors.cardNumber && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: cardErrors.cardNumber })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs text-muted-foreground", children: [
                  "Expiry (MM/YY)",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    placeholder: "08/27",
                    value: cardExpiry,
                    onChange: (e) => handleExpiryChange(e.target.value),
                    className: `font-mono${cardErrors.cardExpiry ? " border-destructive" : ""}`,
                    maxLength: 5,
                    "data-ocid": "card-expiry-input"
                  }
                ),
                cardErrors.cardExpiry && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: cardErrors.cardExpiry })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-24 space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs text-muted-foreground", children: [
                  "CVV ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    placeholder: "•••",
                    type: "password",
                    value: cardCvv,
                    onChange: (e) => {
                      setCardCvv(
                        e.target.value.replace(/\D/g, "").slice(0, 3)
                      );
                      setCardErrors((prev) => ({
                        ...prev,
                        cardCvv: void 0
                      }));
                    },
                    className: `font-mono${cardErrors.cardCvv ? " border-destructive" : ""}`,
                    maxLength: 3,
                    "data-ocid": "card-cvv-input"
                  }
                ),
                cardErrors.cardCvv && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: cardErrors.cardCvv })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                className: "w-full",
                disabled: cardProcessing,
                onClick: handleProcessCard,
                "data-ocid": "process-payment-btn",
                children: cardProcessing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }),
                  "Processing…"
                ] }) : "Process Payment"
              }
            )
          ] }) }),
          paymentTab === "bank" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: ["local", "international"].map((v) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  setBankVariant(v);
                  setProofSubmitted(false);
                },
                className: `flex-1 py-1.5 rounded text-xs font-medium border transition-colors duration-150 ${bankVariant === v ? "bg-accent text-accent-foreground border-accent" : "bg-background border-border text-muted-foreground hover:border-accent/40"}`,
                "data-ocid": `bank-variant-${v}`,
                children: v === "local" ? "🇳🇬 Local" : "🌐 International"
              },
              v
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border border-border bg-card p-3 space-y-2 text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-[11px] uppercase tracking-wide text-muted-foreground mb-1", children: "Bank Details" }),
              [
                ["Account Name", "Waqf Protocol Trust"],
                ["Account Number", "0123456789"],
                ["Bank", "First Bank Nigeria"],
                bankVariant === "local" ? ["Sort Code", "011151"] : ["SWIFT", "FBNINGLA"],
                bankVariant === "international" ? ["IBAN", "NG0123456789012345"] : null
              ].filter((row) => row !== null).map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: row[0] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-medium text-foreground", children: row[1] })
              ] }, row[0]))
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border border-primary/30 bg-primary/5 p-3 flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wide", children: "Payment Reference" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-primary tracking-widest text-sm", children: refCode }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mt-0.5", children: "Include this reference in your transfer" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    navigator.clipboard.writeText(refCode);
                    ue.success("Reference copied");
                  },
                  className: "p-2 rounded-md hover:bg-primary/10 text-primary transition-colors",
                  "aria-label": "Copy reference code",
                  "data-ocid": "copy-ref-btn",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "h-4 w-4" })
                }
              )
            ] }),
            proofSubmitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-md bg-primary/10 border border-primary/30 px-3 py-3 text-sm text-primary font-medium", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-5 w-5 shrink-0" }),
                "Proof of payment submitted"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md bg-amber-50 border border-amber-200 px-3 py-2.5 text-xs text-amber-700 leading-relaxed", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "Pending Admin approval." }),
                " ",
                "Your bank transfer proof has been submitted. Your contribution will be recorded and confirmed once an Admin reviews and approves the payment."
              ] })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Upload Proof of Payment" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "relative flex flex-col items-center justify-center gap-1.5 rounded-md border-2 border-dashed border-border hover:border-primary/40 transition-colors p-4 cursor-pointer w-full",
                  onClick: () => {
                    var _a;
                    return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                  },
                  "data-ocid": "proof-upload-area",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-5 w-5 text-muted-foreground" }),
                    proofFile ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-foreground font-medium truncate max-w-full", children: proofFile.name }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Click to upload (PDF, JPG, PNG, DOC, DOCX…)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        ref: fileInputRef,
                        type: "file",
                        accept: ".pdf,.jpg,.jpeg,.png,.doc,.docx,.xls,.xlsx,.txt",
                        className: "sr-only",
                        onChange: handleFileChange,
                        "data-ocid": "proof-file-input"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  className: "w-full border-primary/40 text-primary hover:bg-primary/5",
                  disabled: !proofFile,
                  onClick: handleSubmitProof,
                  "data-ocid": "submit-proof-btn",
                  children: "Submit Proof"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "ghost",
                size: "sm",
                onClick: () => setStep(1),
                "data-ocid": "contrib-back-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-3.5 w-3.5 mr-1" }),
                  "Back"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: !paymentComplete || isPending,
                "data-ocid": "contrib-submit-btn",
                children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }),
                  "Adding…"
                ] }) : "Add Contribution"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const CURRENCY_SYMBOLS = {
  NGN: "₦",
  USD: "$",
  GBP: "£",
  EUR: "€"
};
function formatAmount(amount, currency) {
  const sym = CURRENCY_SYMBOLS[currency] ?? currency;
  return `${sym}${Number(amount).toLocaleString()}`;
}
function formatDate(ts) {
  const ms = Number(ts / BigInt(1e6));
  return new Date(ms).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function ContributionTable({
  contributions,
  isLoading
}) {
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-md" }, i)) });
  }
  if (contributions.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/20 py-10 text-center",
        "data-ocid": "contributions-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownLeft, { className: "h-8 w-8 text-muted-foreground/50 mb-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-muted-foreground", children: "No contributions yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/70 mt-1", children: "Add a contribution below to start building the corpus" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/40 hover:bg-muted/40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "Date" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground text-right", children: "Amount" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "Currency" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "Transaction ID" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: contributions.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      TableRow,
      {
        className: "hover:bg-muted/20 transition-smooth",
        "data-ocid": "contribution-row",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm text-foreground", children: formatDate(c.timestamp) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right font-semibold text-primary", children: formatAmount(c.amount, c.currency) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm text-muted-foreground", children: c.currency }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs bg-muted/50 rounded px-2 py-0.5 text-foreground", children: c.transactionId }) })
        ]
      },
      c.id.toString()
    )) })
  ] }) });
}
export {
  ArrowDownLeft as A,
  ContributionTable as C,
  ContributionForm as a
};
