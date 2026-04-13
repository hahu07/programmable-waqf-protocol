import { j as jsxRuntimeExports, f as cn, r as reactExports, C as Currency, b as ue, P as PaymentMethod, g as PaymentStatus } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-qKIuzWMM.js";
import { R as Root, C as Content, d as Close, T as Title, P as Portal, O as Overlay, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BndN302w.js";
import { L as Label } from "./label-BC6NFawe.js";
import { c as createLucideIcon, X } from "./x-BokeXKHc.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { T as Textarea } from "./textarea-DN6e-g49.js";
import { L as Layout, F as FileText, a as ChevronRight } from "./Layout-Bty2-QRa.js";
import { u as usePendingBankTransfers, a as useApprovePayment, b as useRejectPayment, c as useDonorContributionHistory } from "./usePayments-puDiu8IF.js";
import { R as RefreshCw } from "./refresh-cw-DfKsLkvJ.js";
import { C as CircleAlert } from "./circle-alert-BcOVKzrg.js";
import { C as CircleCheck } from "./circle-check-Cp1A7dip.js";
import { G as Globe } from "./globe-0xsRhPh2.js";
import { L as LoaderCircle } from "./loader-circle-C5j-HC5B.js";
import { C as CircleX } from "./circle-x-CvBaRe9y.js";
import { C as ChevronLeft } from "./chevron-left-BaSwYCZr.js";
import { U as User } from "./user-D4RUTJhY.js";
import { H as History } from "./history-DN8mAy-Q.js";
import { D as Download } from "./download-C5soPwFA.js";
import { C as Clock } from "./clock-Ce7VK6Hr.js";
import "./index-C18hCNjy.js";
import "./index-C315ZKXR.js";
import "./index-DyAPvYuF.js";
import "./useMutation-Cu0zlA2H.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2", key: "9lu3g6" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M6 12h.01M18 12h.01", key: "113zkx" }]
];
const Banknote = createLucideIcon("banknote", __iconNode);
function Sheet({ ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { "data-slot": "sheet", ...props });
}
function SheetPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { "data-slot": "sheet-portal", ...props });
}
function SheetOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay,
    {
      "data-slot": "sheet-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function SheetContent({
  className,
  children,
  side = "right",
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(SheetPortal, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SheetOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Content,
      {
        "data-slot": "sheet-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
          side === "right" && "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
          side === "left" && "data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
          side === "top" && "data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b",
          side === "bottom" && "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t",
          className
        ),
        ...props,
        children: [
          children,
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Close, { className: "ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Close" })
          ] })
        ]
      }
    )
  ] });
}
function SheetHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "sheet-header",
      className: cn("flex flex-col gap-1.5 p-4", className),
      ...props
    }
  );
}
function SheetTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title,
    {
      "data-slot": "sheet-title",
      className: cn("text-foreground font-semibold", className),
      ...props
    }
  );
}
const PAGE_SIZE = 10;
const CURRENCY_SYMBOLS = {
  [Currency.NGN]: "₦",
  [Currency.USD]: "$",
  [Currency.GBP]: "£",
  [Currency.EUR]: "€"
};
const REJECT_REASONS = [
  "Insufficient proof",
  "Amount mismatch",
  "Invalid document",
  "Duplicate submission",
  "Expired transfer",
  "Other"
];
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
function formatAmount(amount, currency) {
  const sym = CURRENCY_SYMBOLS[currency] ?? "";
  const n = Number(amount);
  if (n >= 1e6) return `${sym}${(n / 1e6).toFixed(2)}M`;
  if (n >= 1e3) return `${sym}${(n / 1e3).toFixed(0)}K`;
  return `${sym}${n.toLocaleString()}`;
}
function methodLabel(method) {
  if (method === PaymentMethod.Card) return "Card";
  if (method === PaymentMethod.BankTransferLocal) return "Local Bank Transfer";
  if (method === PaymentMethod.BankTransferInternational)
    return "International Bank Transfer";
  return String(method);
}
function ProofViewer({ url }) {
  if (!url) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground italic", children: "No proof uploaded" });
  }
  const isImage = url.startsWith("data:image/") || /\.(jpe?g|png|gif|webp)(\?|$)/i.test(url);
  if (isImage) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: url,
        alt: "Proof of payment",
        className: "mt-2 max-h-[200px] w-auto rounded-md border border-border object-contain"
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "a",
    {
      href: url,
      download: "proof-of-payment",
      className: "mt-1 inline-flex items-center gap-1.5 text-xs text-primary underline underline-offset-2 hover:text-primary/80 transition-colors",
      target: "_blank",
      rel: "noreferrer",
      "data-ocid": "download-proof-link",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
        "Download proof"
      ]
    }
  );
}
function RejectModal({ contribution, open, onClose }) {
  const rejectPayment = useRejectPayment();
  const [selectedReason, setSelectedReason] = reactExports.useState("");
  const [additionalNote, setAdditionalNote] = reactExports.useState("");
  function handleClose() {
    setSelectedReason("");
    setAdditionalNote("");
    onClose();
  }
  async function handleConfirm() {
    if (!contribution || !selectedReason) return;
    const combinedReason = additionalNote.trim() ? `${selectedReason}: ${additionalNote.trim()}` : selectedReason;
    try {
      await rejectPayment.mutateAsync({
        contributionId: contribution.id,
        reason: combinedReason
      });
      ue.success("Transfer rejected", {
        description: `Contribution #${contribution.transactionId} has been rejected.`
      });
      handleClose();
    } catch {
      ue.error("Rejection failed", { description: "Please try again." });
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && handleClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-md w-full",
      "data-ocid": "reject-transfer-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "text-heading flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-5 w-5 text-destructive flex-shrink-0" }),
          "Reject Transfer"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 mt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3", children: [
              "Select reason ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: REJECT_REASONS.map((reason) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setSelectedReason(reason),
                className: cn(
                  "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                  selectedReason === reason ? "bg-destructive/10 border-destructive/60 text-destructive" : "bg-muted/40 border-border text-muted-foreground hover:border-destructive/40 hover:text-destructive"
                ),
                "data-ocid": `reject-reason-chip-${reason.toLowerCase().replace(/\s+/g, "-")}`,
                children: reason
              },
              reason
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "reject-note", children: [
              "Additional details",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "(optional)" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "reject-note",
                placeholder: "Add additional details (optional)",
                rows: 2,
                value: additionalNote,
                onChange: (e) => setAdditionalNote(e.target.value),
                "data-ocid": "reject-note-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                className: "flex-1",
                onClick: handleClose,
                disabled: rejectPayment.isPending,
                "data-ocid": "reject-modal-cancel-btn",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                className: "flex-1 border-destructive/40 text-destructive hover:bg-destructive/10",
                onClick: handleConfirm,
                disabled: !selectedReason || rejectPayment.isPending,
                "data-ocid": "reject-modal-confirm-btn",
                children: rejectPayment.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "mr-1.5 h-4 w-4" }),
                  "Confirm Reject"
                ] })
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function statusBadgeClass(status) {
  if (status === PaymentStatus.Completed)
    return "bg-primary/10 text-primary border-primary/30";
  if (status === PaymentStatus.Pending)
    return "bg-accent/15 text-amber-700 border-accent/40";
  return "bg-destructive/10 text-destructive border-destructive/30";
}
function statusIcon(status) {
  if (status === PaymentStatus.Completed)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3" });
  if (status === PaymentStatus.Pending) return /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3 w-3" });
}
function DonorHistoryDrawer({
  donorPrincipal,
  donorName,
  open,
  onClose
}) {
  const { data, isLoading } = useDonorContributionHistory(
    open ? donorPrincipal : null
  );
  const contributions = data ?? [];
  const displayName = donorName.trim() || "Unknown Donor";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Sheet, { open, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    SheetContent,
    {
      side: "right",
      className: "w-full sm:max-w-xl flex flex-col p-0 overflow-hidden",
      "data-ocid": "donor-history-drawer",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SheetHeader, { className: "px-6 py-5 border-b border-border bg-card flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl bg-primary/10 p-2.5 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-5 w-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SheetTitle, { className: "font-display text-lg font-bold text-foreground leading-tight truncate", children: [
              displayName,
              "'s Contributions"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 truncate", children: "Full contribution history across all waqfs" })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto px-6 py-5 space-y-3", children: [
          isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "donor-history-loading", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-xl border border-border bg-card p-4 space-y-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-40" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-56" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-24" })
              ]
            },
            i
          )) }),
          !isLoading && contributions.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center justify-center py-16 gap-4",
              "data-ocid": "donor-history-empty",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-full bg-muted/50 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "h-8 w-8 text-muted-foreground" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-base font-semibold text-foreground", children: "No contributions found" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground max-w-xs", children: [
                    displayName,
                    " has no recorded contributions across any waqf."
                  ] })
                ] })
              ]
            }
          ),
          !isLoading && contributions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider pb-1", children: [
              contributions.length,
              " contribution",
              contributions.length !== 1 ? "s" : "",
              " — newest first"
            ] }),
            contributions.map((c, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "rounded-xl border border-border bg-card p-4 space-y-2.5 hover:border-primary/30 transition-colors",
                "data-ocid": "donor-history-row",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-sm font-semibold text-foreground truncate min-w-0 font-display",
                        title: c.waqfName,
                        children: c.waqfName
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Badge,
                      {
                        variant: "outline",
                        className: cn(
                          "flex-shrink-0 flex items-center gap-1 text-xs font-medium",
                          statusBadgeClass(c.paymentStatus)
                        ),
                        children: [
                          statusIcon(c.paymentStatus),
                          c.paymentStatus
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/70", children: "Amount: " }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground", children: formatAmount(c.amount, c.currency) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/70", children: "Date: " }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: formatDate(c.timestamp) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/70", children: "Method: " }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: methodLabel(c.paymentMethod) })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-mono", children: [
                    "Ref:",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground", children: [
                      c.transactionId.slice(0, 16),
                      "…"
                    ] })
                  ] })
                ]
              },
              `${c.id.toString()}-${idx}`
            ))
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-4 border-t border-border bg-muted/30 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "Showing all contributions across all waqfs for this donor" }) })
      ]
    }
  ) });
}
function TransferCard({
  contribution,
  onApprove,
  onReject,
  onViewDonorHistory,
  approvingId
}) {
  var _a, _b;
  const isApprovingThis = approvingId === contribution.id;
  const isLocal = contribution.paymentMethod === PaymentMethod.BankTransferLocal;
  const rawPrincipal = ((_a = contribution.donorPrincipal) == null ? void 0 : _a.toString()) ?? "";
  const donorDisplayName = ((_b = contribution.donorName) == null ? void 0 : _b.trim()) || (rawPrincipal ? `${rawPrincipal.slice(0, 12)}…` : "") || "Unknown Donor";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", "data-ocid": "pending-transfer-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-5 pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-start gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl bg-primary/10 p-3", children: isLocal ? /* @__PURE__ */ jsxRuntimeExports.jsx(Banknote, { className: "h-5 w-5 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "h-5 w-5 text-primary" }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "text-xs border-primary/30 text-primary bg-primary/5",
            children: methodLabel(contribution.paymentMethod)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          "Waqf #",
          contribution.waqfId.toString()
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Donor:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onViewDonorHistory(contribution),
            className: "text-sm font-semibold text-primary underline underline-offset-2 hover:text-primary/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm",
            "data-ocid": "donor-name-link",
            "aria-label": `View contribution history for ${donorDisplayName}`,
            children: donorDisplayName
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-x-6 gap-y-1 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "Amount: " }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground", children: formatAmount(contribution.amount, contribution.currency) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-xs", children: [
            "Submitted:",
            " "
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground text-xs", children: formatDate(contribution.timestamp) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "Ref: " }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-foreground", children: [
            contribution.transactionId.slice(0, 12),
            "…"
          ] })
        ] })
      ] }),
      contribution.notes && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground italic truncate", children: [
        "Note: ",
        contribution.notes
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1", children: "Proof of payment" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProofViewer, { url: contribution.proofOfPaymentUrl })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex sm:flex-col gap-2 flex-shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          size: "sm",
          className: "bg-primary hover:bg-primary/90 text-primary-foreground",
          onClick: () => onApprove(contribution),
          disabled: !!approvingId,
          "data-ocid": "approve-transfer-btn",
          children: isApprovingThis ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "mr-1.5 h-3.5 w-3.5" }),
            "Approve"
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          variant: "outline",
          className: "border-destructive/40 text-destructive hover:bg-destructive/10",
          onClick: () => onReject(contribution),
          disabled: !!approvingId,
          "data-ocid": "reject-transfer-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "mr-1.5 h-3.5 w-3.5" }),
            "Reject"
          ]
        }
      )
    ] })
  ] }) }) });
}
function Pagination({
  currentPage,
  totalPages,
  onPageChange
}) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center justify-center gap-1 pt-2",
      "data-ocid": "pagination-controls",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "sm",
            className: "h-8 w-8 p-0",
            onClick: () => onPageChange(currentPage - 1),
            disabled: currentPage === 1,
            "aria-label": "Previous page",
            "data-ocid": "pagination-prev",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" })
          }
        ),
        pages.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: p === currentPage ? "default" : "ghost",
            size: "sm",
            className: cn(
              "h-8 w-8 p-0 text-xs",
              p === currentPage && "bg-primary text-primary-foreground"
            ),
            onClick: () => onPageChange(p),
            "aria-current": p === currentPage ? "page" : void 0,
            "data-ocid": `pagination-page-${p}`,
            children: p
          },
          p
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "sm",
            className: "h-8 w-8 p-0",
            onClick: () => onPageChange(currentPage + 1),
            disabled: currentPage === totalPages,
            "aria-label": "Next page",
            "data-ocid": "pagination-next",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
          }
        )
      ]
    }
  );
}
function AdminPaymentsPage() {
  const { data, isLoading, isError, refetch } = usePendingBankTransfers();
  const approvePayment = useApprovePayment();
  const [page, setPage] = reactExports.useState(1);
  const [approvingId, setApprovingId] = reactExports.useState(null);
  const [rejectTarget, setRejectTarget] = reactExports.useState(null);
  const [historyDonor, setHistoryDonor] = reactExports.useState(null);
  const pending = data ?? [];
  const totalPages = Math.max(1, Math.ceil(pending.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = pending.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );
  async function handleApprove(c) {
    setApprovingId(c.id);
    try {
      await approvePayment.mutateAsync(c.id);
      ue.success("Transfer approved", {
        description: `Contribution #${c.transactionId} is now marked as completed.`
      });
    } catch {
      ue.error("Approval failed", { description: "Please try again." });
    } finally {
      setApprovingId(null);
    }
  }
  function handleViewDonorHistory(c) {
    var _a;
    setHistoryDonor({
      principal: c.donorPrincipal.toText(),
      name: ((_a = c.donorName) == null ? void 0 : _a.trim()) || "Unknown Donor"
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "Payment Approvals",
      subtitle: "Review and approve pending bank transfer payments",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl bg-primary/10 p-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-5 w-5 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-heading text-xl font-bold text-foreground", children: "Pending Bank Transfers" }),
                !isLoading && !isError && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: pending.length === 0 ? "No pending transfers" : `${pending.length} transfer${pending.length !== 1 ? "s" : ""} awaiting review` })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: () => refetch(),
                disabled: isLoading,
                "data-ocid": "refresh-payments-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    RefreshCw,
                    {
                      className: cn("h-3.5 w-3.5 mr-1.5", isLoading && "animate-spin")
                    }
                  ),
                  "Refresh"
                ]
              }
            )
          ] }),
          isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "payments-loading", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-5 pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-11 w-11 rounded-xl" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-72" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-32" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-24" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-24" })
            ] })
          ] }) }) }, i)) }),
          isError && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Card,
            {
              className: "card-elevated border-destructive/20",
              "data-ocid": "payments-error",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-8 pb-8 flex flex-col items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-full bg-destructive/10 p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-6 w-6 text-destructive" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Failed to load pending transfers" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center max-w-xs", children: "There was an error fetching pending bank transfers. Please try again." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", variant: "outline", onClick: () => refetch(), children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "mr-1.5 h-3.5 w-3.5" }),
                  "Retry"
                ] })
              ] })
            }
          ),
          !isLoading && !isError && pending.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", "data-ocid": "payments-empty", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-12 pb-12 flex flex-col items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-full bg-primary/10 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-8 w-8 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg font-semibold text-foreground", children: "All clear!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-sm", children: "There are no pending bank transfer payments to review right now. When donors submit bank transfers, they will appear here for your approval." })
            ] })
          ] }) }),
          !isLoading && !isError && pending.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "pending-transfers-list", children: pageItems.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              TransferCard,
              {
                contribution: c,
                onApprove: handleApprove,
                onReject: setRejectTarget,
                onViewDonorHistory: handleViewDonorHistory,
                approvingId
              },
              c.id.toString()
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Pagination,
              {
                currentPage: safePage,
                totalPages,
                onPageChange: (p) => setPage(p)
              }
            )
          ] }),
          !isLoading && !isError && pending.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated bg-muted/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2 pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-heading text-xs text-muted-foreground uppercase tracking-widest", children: "Summary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-6", children: [
              Currency.NGN,
              Currency.USD,
              Currency.GBP,
              Currency.EUR
            ].map((cur) => {
              const items = pending.filter((c) => c.currency === cur);
              if (items.length === 0) return null;
              const total = items.reduce(
                (sum, c) => sum + Number(c.amount),
                0
              );
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: cur }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-foreground", children: [
                  formatAmount(BigInt(total), cur),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-normal text-muted-foreground ml-1", children: [
                    "(",
                    items.length,
                    " transfer",
                    items.length !== 1 ? "s" : "",
                    ")"
                  ] })
                ] })
              ] }, cur);
            }) }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          RejectModal,
          {
            contribution: rejectTarget,
            open: !!rejectTarget,
            onClose: () => setRejectTarget(null)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DonorHistoryDrawer,
          {
            donorPrincipal: (historyDonor == null ? void 0 : historyDonor.principal) ?? null,
            donorName: (historyDonor == null ? void 0 : historyDonor.name) ?? "",
            open: !!historyDonor,
            onClose: () => setHistoryDonor(null)
          }
        )
      ]
    }
  );
}
export {
  AdminPaymentsPage as default
};
