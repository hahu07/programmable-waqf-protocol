import { c as createLucideIcon } from "./x-BokeXKHc.js";
import { r as reactExports, x as AppealDecision, j as jsxRuntimeExports, C as Currency, y as AppealGrounds } from "./index-NLdnOD_h.js";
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
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m16 12-4-4-4 4", key: "177agl" }],
  ["path", { d: "M12 16V8", key: "1sbj14" }]
];
const CircleArrowUp = createLucideIcon("circle-arrow-up", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "m3 15 2 2 4-4", key: "1lhrkk" }]
];
const FileCheck2 = createLucideIcon("file-check-2", __iconNode);
const GROUNDS_LABELS = {
  [AppealGrounds.CalculationError]: "Calculation Error",
  [AppealGrounds.EligibilityDispute]: "Eligibility Dispute",
  [AppealGrounds.DelayedPayment]: "Delayed Payment",
  [AppealGrounds.Other]: "Other"
};
const GROUNDS_COLORS = {
  [AppealGrounds.CalculationError]: "border-destructive/30 text-destructive bg-destructive/5",
  [AppealGrounds.EligibilityDispute]: "border-accent/30 text-accent bg-accent/5",
  [AppealGrounds.DelayedPayment]: "border-primary/30 text-primary bg-primary/5",
  [AppealGrounds.Other]: "border-border text-muted-foreground bg-muted/30"
};
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
const INITIAL_MODAL = {
  type: null,
  notes: "",
  notesError: ""
};
function AppealReviewCard({
  appeal,
  beneficiaryName,
  claimAmount,
  claimCurrency,
  isBinding = false,
  showEscalate = false,
  onDecision,
  isPending = false
}) {
  const [modal, setModal] = reactExports.useState(INITIAL_MODAL);
  const [busy, setBusy] = reactExports.useState(false);
  const displayName = beneficiaryName ?? `${appeal.beneficiaryId.toText().slice(0, 12)}…`;
  function openModal(type) {
    setModal({ type, notes: "", notesError: "" });
  }
  function closeModal() {
    if (!busy) setModal(INITIAL_MODAL);
  }
  async function handleConfirm() {
    if (!modal.type) return;
    if (!modal.notes.trim()) {
      setModal((m) => ({ ...m, notesError: "Notes are required." }));
      return;
    }
    setBusy(true);
    try {
      await onDecision(appeal.id, modal.type, modal.notes.trim());
      setModal(INITIAL_MODAL);
    } finally {
      setBusy(false);
    }
  }
  const groundsLabel = GROUNDS_LABELS[appeal.grounds];
  const groundsColor = GROUNDS_COLORS[appeal.grounds];
  const isAccept = modal.type === AppealDecision.Accept;
  const isEscalate = modal.type === AppealDecision.Escalate;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", "data-ocid": "appeal-review-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground truncate", children: displayName }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "Appeal #",
            appeal.id.toString(),
            " · Claim #",
            appeal.claimId.toString()
          ] })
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
              className: `text-xs font-semibold ${groundsColor}`,
              "data-ocid": "grounds-badge",
              children: groundsLabel
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed line-clamp-2", children: appeal.caseDescription }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
          formatDate(appeal.submissionDate)
        ] }),
        claimAmount !== void 0 && claimCurrency !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border", children: "·" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
            claimCurrency === Currency.NGN ? "₦" : claimCurrency === Currency.USD ? "$" : claimCurrency === Currency.GBP ? "£" : "€",
            Number(claimAmount).toLocaleString()
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "flex-1 border-destructive/30 text-destructive hover:bg-destructive/8 hover:border-destructive/50 min-w-[80px]",
            onClick: () => openModal(AppealDecision.Reject),
            disabled: isPending || busy,
            "data-ocid": "reject-appeal-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "mr-1.5 h-3.5 w-3.5" }),
              "Reject"
            ]
          }
        ),
        showEscalate && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "flex-1 border-accent/30 text-accent hover:bg-accent/8 hover:border-accent/50 min-w-[100px]",
            onClick: () => openModal(AppealDecision.Escalate),
            disabled: isPending || busy,
            "data-ocid": "escalate-appeal-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleArrowUp, { className: "mr-1.5 h-3.5 w-3.5" }),
              "Escalate"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            className: "flex-1 bg-primary hover:bg-primary/90 min-w-[80px]",
            onClick: () => openModal(AppealDecision.Accept),
            disabled: isPending || busy,
            "data-ocid": "accept-appeal-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "mr-1.5 h-3.5 w-3.5" }),
              isBinding ? "Accept (Binding)" : "Accept"
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: modal.type !== null,
        onOpenChange: (o) => !o && closeModal(),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", "data-ocid": "appeal-decision-dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "text-heading flex items-center gap-2", children: [
            isAccept ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-5 w-5 text-primary" }) : isEscalate ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleArrowUp, { className: "h-5 w-5 text-accent" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-5 w-5 text-destructive" }),
            isAccept ? isBinding ? "Accept Appeal (Binding Ruling)" : "Accept Appeal" : isEscalate ? "Escalate to Shariah Board" : "Reject Appeal"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
            isBinding && isAccept && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-primary/20 bg-primary/5 p-3 flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-4 w-4 text-primary mt-0.5 flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary leading-relaxed", children: "This will return the claim to the approval queue for full re-signature. This action is binding and permanent." })
            ] }),
            isEscalate && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-accent/20 bg-accent/5 p-3 flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleArrowUp, { className: "h-4 w-4 text-accent mt-0.5 flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-accent-foreground/80 leading-relaxed", children: "This appeal will be escalated to the Shariah Board for a binding ruling." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
              "You are",
              " ",
              isAccept ? "accepting" : isEscalate ? "escalating" : "rejecting",
              " ",
              "the appeal from",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: displayName }),
              "."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "decision-notes-appeal", children: [
                "Decision Notes ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "decision-notes-appeal",
                  rows: 3,
                  placeholder: isAccept ? "Provide reasoning for accepting this appeal..." : isEscalate ? "Provide context for escalation to the Shariah Board..." : "Provide the reason for rejecting this appeal...",
                  value: modal.notes,
                  onChange: (e) => {
                    setModal((m) => ({
                      ...m,
                      notes: e.target.value,
                      notesError: e.target.value.trim() ? "" : m.notesError
                    }));
                  },
                  onBlur: () => {
                    if (!modal.notes.trim())
                      setModal((m) => ({
                        ...m,
                        notesError: "Notes are required."
                      }));
                  },
                  "aria-invalid": !!modal.notesError,
                  "data-ocid": "appeal-decision-notes-input"
                }
              ),
              modal.notesError && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", role: "alert", children: modal.notesError })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: closeModal,
                disabled: busy,
                "data-ocid": "cancel-decision-btn",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: isAccept ? "default" : isEscalate ? "outline" : "destructive",
                className: isAccept ? "bg-primary hover:bg-primary/90" : isEscalate ? "border-accent text-accent hover:bg-accent/10" : "",
                onClick: handleConfirm,
                disabled: busy,
                "data-ocid": "confirm-decision-btn",
                children: [
                  busy ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : isAccept ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "mr-2 h-4 w-4" }) : isEscalate ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleArrowUp, { className: "mr-2 h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "mr-2 h-4 w-4" }),
                  isAccept ? "Confirm Accept" : isEscalate ? "Confirm Escalation" : "Confirm Rejection"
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
  AppealReviewCard as A,
  FileCheck2 as F
};
