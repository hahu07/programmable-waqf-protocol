import { r as reactExports, j as jsxRuntimeExports, C as Currency } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { C as Card, a as CardContent } from "./card-qKIuzWMM.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, e as DialogFooter } from "./dialog-BndN302w.js";
import { L as Label } from "./label-BC6NFawe.js";
import { T as Textarea } from "./textarea-DN6e-g49.js";
import { S as ShieldCheck, b as TriangleAlert } from "./Layout-Bty2-QRa.js";
import { C as Clock } from "./clock-Ce7VK6Hr.js";
import { C as CircleX } from "./circle-x-CvBaRe9y.js";
import { C as CircleCheck } from "./circle-check-Cp1A7dip.js";
import { L as LoaderCircle } from "./loader-circle-C5j-HC5B.js";
const CURRENCY_SYMBOLS = {
  [Currency.NGN]: "₦",
  [Currency.USD]: "$",
  [Currency.GBP]: "£",
  [Currency.EUR]: "€"
};
function formatAmount(amount, currency) {
  const n = Number(amount);
  const sym = CURRENCY_SYMBOLS[currency] ?? "";
  if (n >= 1e6) return `${sym}${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${sym}${(n / 1e3).toFixed(0)}K`;
  return `${sym}${n.toLocaleString()}`;
}
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
function ClaimReviewCard({
  claim,
  beneficiaryName,
  waqfName,
  isBinding = false,
  onApprove,
  onReject,
  isPending = false
}) {
  const [confirmOpen, setConfirmOpen] = reactExports.useState(false);
  const [rejectOpen, setRejectOpen] = reactExports.useState(false);
  const [notes, setNotes] = reactExports.useState("");
  const [notesError, setNotesError] = reactExports.useState("");
  const [approveNotes, setApproveNotes] = reactExports.useState("");
  const [approveNotesError, setApproveNotesError] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  const displayName = beneficiaryName ?? `${claim.beneficiaryId.toText().slice(0, 12)}…`;
  const displayWaqf = waqfName ?? `Waqf #${claim.waqfId.toString()}`;
  async function handleApproveConfirm() {
    if (!approveNotes.trim()) {
      setApproveNotesError("Notes are required before approving.");
      return;
    }
    setBusy(true);
    try {
      await onApprove(claim.id, approveNotes.trim());
      setConfirmOpen(false);
      setApproveNotes("");
      setApproveNotesError("");
    } finally {
      setBusy(false);
    }
  }
  async function handleRejectConfirm() {
    if (!notes.trim()) {
      setNotesError("Rejection notes are required.");
      return;
    }
    setBusy(true);
    try {
      await onReject(claim.id, notes.trim());
      setRejectOpen(false);
      setNotes("");
      setNotesError("");
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", "data-ocid": "claim-review-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground truncate", children: displayName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: displayWaqf })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
          isBinding && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "outline",
              className: "text-xs border-primary/40 text-primary bg-primary/5 flex items-center gap-1",
              "data-ocid": "binding-badge",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-3 w-3" }),
                "Binding"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "text-xs font-semibold border-accent/40 bg-accent/8 text-accent",
              children: formatAmount(claim.amount, claim.currency)
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
          formatDate(claim.submissionDate)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border", children: "·" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "Claim #",
          claim.id.toString()
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "flex-1 border-destructive/30 text-destructive hover:bg-destructive/8 hover:border-destructive/50",
            onClick: () => setRejectOpen(true),
            disabled: isPending || busy,
            "data-ocid": "reject-claim-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "mr-1.5 h-3.5 w-3.5" }),
              "Reject"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            className: "flex-1 bg-primary hover:bg-primary/90",
            onClick: () => setConfirmOpen(true),
            disabled: isPending || busy,
            "data-ocid": "approve-claim-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "mr-1.5 h-3.5 w-3.5" }),
              isBinding ? "Approve (Binding)" : "Approve"
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: confirmOpen,
        onOpenChange: (o) => {
          if (!busy) {
            setConfirmOpen(o);
            if (!o) {
              setApproveNotes("");
              setApproveNotesError("");
            }
          }
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "max-w-md",
            "data-ocid": "approve-claim-confirm-dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "text-heading flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-5 w-5 text-primary" }),
                "Confirm Approval"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
                isBinding && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-primary/20 bg-primary/5 p-3 flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-4 w-4 text-primary mt-0.5 flex-shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary leading-relaxed", children: "This will return the claim to the approval queue for full re-signature. This action is binding and permanent." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                  "You are about to approve the claim of",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: formatAmount(claim.amount, claim.currency) }),
                  " ",
                  "for",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: displayName }),
                  "."
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "approve-notes", children: [
                    "Decision Notes ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Textarea,
                    {
                      id: "approve-notes",
                      rows: 2,
                      placeholder: "Add notes for this approval decision...",
                      value: approveNotes,
                      onChange: (e) => {
                        setApproveNotes(e.target.value);
                        if (e.target.value.trim()) setApproveNotesError("");
                      },
                      onBlur: () => {
                        if (!approveNotes.trim())
                          setApproveNotesError("Notes are required.");
                      },
                      "aria-invalid": !!approveNotesError,
                      "data-ocid": "approve-notes-input"
                    }
                  ),
                  approveNotesError && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", role: "alert", children: approveNotesError })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    onClick: () => {
                      setConfirmOpen(false);
                      setApproveNotes("");
                      setApproveNotesError("");
                    },
                    disabled: busy,
                    "data-ocid": "cancel-approve-btn",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    onClick: handleApproveConfirm,
                    disabled: busy,
                    "data-ocid": "confirm-approve-btn",
                    children: [
                      busy ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "mr-2 h-4 w-4" }),
                      "Confirm Approval"
                    ]
                  }
                )
              ] })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: rejectOpen,
        onOpenChange: (o) => {
          if (!busy) {
            setRejectOpen(o);
            if (!o) {
              setNotes("");
              setNotesError("");
            }
          }
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", "data-ocid": "reject-claim-dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "text-heading flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-5 w-5 text-destructive" }),
            "Reject Claim"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
              "You are rejecting the claim of",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: formatAmount(claim.amount, claim.currency) }),
              " ",
              "from",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: displayName }),
              ". Provide detailed notes — this becomes an immutable audit record."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "reject-notes", children: [
                "Rejection Notes ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "reject-notes",
                  rows: 3,
                  placeholder: "Explain the reason for rejection clearly...",
                  value: notes,
                  onChange: (e) => {
                    setNotes(e.target.value);
                    if (e.target.value.trim()) setNotesError("");
                  },
                  onBlur: () => {
                    if (!notes.trim())
                      setNotesError("Rejection notes are required.");
                  },
                  "aria-invalid": !!notesError,
                  "data-ocid": "reject-notes-input"
                }
              ),
              notesError && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", role: "alert", children: notesError })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => {
                  setRejectOpen(false);
                  setNotes("");
                  setNotesError("");
                },
                disabled: busy,
                "data-ocid": "cancel-reject-btn",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "destructive",
                onClick: handleRejectConfirm,
                disabled: busy,
                "data-ocid": "confirm-reject-btn",
                children: [
                  busy ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "mr-2 h-4 w-4" }),
                  "Confirm Rejection"
                ]
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  ClaimReviewCard as C
};
