import { j as jsxRuntimeExports, f as cn, r as reactExports, C as Currency, k as CauseCategory } from "./index-NLdnOD_h.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { L as Label } from "./label-BC6NFawe.js";
import { S as Separator } from "./separator-Du7EKTTi.js";
import { C as CircleCheck } from "./circle-check-Cp1A7dip.js";
import { C as CircleX } from "./circle-x-CvBaRe9y.js";
import { c as Building2, B as BookOpen } from "./Layout-Bty2-QRa.js";
import { X, S as Shield } from "./x-BokeXKHc.js";
import { C as CircleCheckBig } from "./circle-check-big-DEMeMKkC.js";
const WAQF_CHECKLIST = [
  {
    id: "riba-free",
    label: "Shariah-compliant instrument verified (Riba-free)",
    description: "No interest-bearing instruments, loans, or revenue streams are present in this waqf."
  },
  {
    id: "asset-backed",
    label: "Asset-backed financing confirmed",
    description: "All investments limited to Murabaha, Sukuk, Ijara, Musharakah, and Commodity Murabaha."
  },
  {
    id: "beneficiary-verified",
    label: "Beneficiary details complete and verified",
    description: "Beneficiaries are explicitly named or categorised with unambiguous allocation percentages."
  },
  {
    id: "allocation-valid",
    label: "Allocation percentages valid and sum to 100%",
    description: "Corpus principal is permanently endowed and cause allocation percentages total 100%."
  },
  {
    id: "no-riba-elements",
    label: "No riba-based elements detected",
    description: "Corpus principal is permanently endowed and may never be distributed or consumed."
  },
  {
    id: "islamic-values",
    label: "Cause aligns with Islamic values and objectives",
    description: "The waqf purpose serves a recognised Islamic welfare objective."
  }
];
const CAUSE_CHECKLIST = [
  {
    id: "riba-free",
    label: "Shariah-compliant instrument verified (Riba-free)",
    description: "Cause operations, disbursements, and partnerships do not involve riba."
  },
  {
    id: "asset-backed",
    label: "Asset-backed financing confirmed",
    description: "Cause financing structure is asset-backed and free of speculative elements."
  },
  {
    id: "beneficiary-verified",
    label: "Beneficiary details complete and verified",
    description: "Impact metrics and fund usage are clearly defined and auditable."
  },
  {
    id: "allocation-valid",
    label: "Allocation percentages valid and sum to 100%",
    description: "Cause fund allocation percentages are complete and properly documented."
  },
  {
    id: "no-riba-elements",
    label: "No riba-based elements detected",
    description: "Cause does not involve prohibited industries (alcohol, gambling, weapons, etc.)."
  },
  {
    id: "islamic-values",
    label: "Cause aligns with Islamic values and objectives",
    description: "Cause demonstrably serves the Muslim community or broader public interest (Maslaha)."
  }
];
function ComplianceChecklist({
  items,
  checked,
  onToggle,
  className
}) {
  const checkedCount = items.filter((i) => checked.has(i.id)).length;
  const allChecked = checkedCount === items.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "rounded-lg border-2 border-accent/25 bg-accent/5 p-4 space-y-3",
        className
      ),
      "data-ocid": "compliance-checklist",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-heading text-sm font-semibold text-foreground", children: "Shariah Compliance Checklist" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: cn(
                "text-xs font-medium px-2 py-0.5 rounded-full",
                allChecked ? "bg-primary/10 text-primary" : "bg-accent/20 text-accent"
              ),
              children: [
                checkedCount,
                "/",
                items.length,
                " verified"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "geometric-divider !my-2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: items.map((item) => {
          const isChecked = checked.has(item.id);
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onToggle(item.id),
              className: cn(
                "w-full text-left rounded-lg border p-3 transition-smooth cursor-pointer",
                isChecked ? "border-accent/40 bg-accent/8" : "border-border bg-muted/20 hover:border-accent/30 hover:bg-muted/30"
              ),
              "data-ocid": `checklist-item-${item.id}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                isChecked ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-accent mt-0.5 flex-shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: cn(
                        "text-xs font-semibold",
                        isChecked ? "text-accent" : "text-foreground"
                      ),
                      children: item.label
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-relaxed", children: item.description })
                ] })
              ] })
            },
            item.id
          );
        }) })
      ]
    }
  );
}
function formatCurrency(amount, currency) {
  const n = Number(amount);
  const symbols = {
    [Currency.NGN]: "₦",
    [Currency.USD]: "$",
    [Currency.GBP]: "£",
    [Currency.EUR]: "€"
  };
  if (n >= 1e6)
    return `${symbols[currency]}${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${symbols[currency]}${(n / 1e3).toFixed(0)}K`;
  return `${symbols[currency]}${n.toLocaleString()}`;
}
const CATEGORY_LABELS = {
  [CauseCategory.Education]: "Education",
  [CauseCategory.Healthcare]: "Healthcare",
  [CauseCategory.SMEFinancing]: "SME Financing",
  [CauseCategory.Other]: "Other"
};
function DetailRow({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3 py-1.5 text-xs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground flex-shrink-0", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground text-right break-words min-w-0", children: value })
  ] });
}
function ReviewModal({
  target,
  onApprove,
  onReject,
  onClose,
  isPending = false
}) {
  const [notes, setNotes] = reactExports.useState("");
  const [checked, setChecked] = reactExports.useState(/* @__PURE__ */ new Set());
  const closeButtonRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    var _a;
    (_a = closeButtonRef.current) == null ? void 0 : _a.focus();
  }, []);
  const isWaqf = target.type === "waqf";
  const entity = target.entity;
  const checklist = isWaqf ? WAQF_CHECKLIST : CAUSE_CHECKLIST;
  const allChecked = checked.size === checklist.length;
  function toggleItem(id) {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }
  const canApprove = allChecked;
  const canReject = notes.trim().length > 0;
  function handleKeyDown(e) {
    if (e.key === "Escape") onClose();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "dialog",
    {
      "aria-labelledby": "review-modal-title",
      open: true,
      className: "fixed inset-0 z-50 m-0 flex h-full w-full max-h-none max-w-none items-center justify-center border-none bg-foreground/40 p-4 backdrop-blur-sm",
      onKeyDown: handleKeyDown,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-2xl border border-border shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto",
          "data-ocid": "review-modal",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 p-5 border-b border-border sticky top-0 bg-card z-10", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `flex h-9 w-9 items-center justify-center rounded-full flex-shrink-0 ${isWaqf ? "bg-accent/10" : "bg-primary/10"}`,
                    children: isWaqf ? /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-4 w-4 text-accent" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-primary" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    "Reviewing ",
                    isWaqf ? "Waqf" : "Cause"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h3",
                    {
                      id: "review-modal-title",
                      className: "font-display font-bold text-sm text-foreground truncate",
                      children: entity.name
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  ref: closeButtonRef,
                  type: "button",
                  onClick: onClose,
                  className: "rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth flex-shrink-0",
                  "aria-label": "Close review modal",
                  "data-ocid": "review-modal-close",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-xs font-semibold text-foreground uppercase tracking-wider mb-3", children: "Entity Details" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-muted/30 border border-border px-4 py-1 divide-y divide-border/50", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(DetailRow, { label: "Name", value: entity.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(DetailRow, { label: "Description", value: entity.description }),
                  isWaqf && target.type === "waqf" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      DetailRow,
                      {
                        label: "Corpus Amount",
                        value: formatCurrency(
                          target.entity.corpusAmount,
                          target.entity.currency
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(DetailRow, { label: "Duration", value: "Perpetual (No End Date)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      DetailRow,
                      {
                        label: "Beneficiaries",
                        value: `${target.entity.beneficiaryEntries.length} entries`
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      DetailRow,
                      {
                        label: "Cause Allocations",
                        value: `${target.entity.causeAllocations.length} cause(s)`
                      }
                    )
                  ] }) : !isWaqf && target.type === "cause" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      DetailRow,
                      {
                        label: "Category",
                        value: CATEGORY_LABELS[target.entity.category]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      DetailRow,
                      {
                        label: "Impact Metric",
                        value: target.entity.impactMetricsLabel
                      }
                    ),
                    target.entity.fundingTarget && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      DetailRow,
                      {
                        label: "Funding Target",
                        value: formatCurrency(
                          target.entity.fundingTarget,
                          Currency.USD
                        )
                      }
                    )
                  ] }) : null
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-4 w-4 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-xs font-semibold text-foreground uppercase tracking-wider", children: "Shariah Compliance Checklist" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground", children: [
                    checked.size,
                    "/",
                    checklist.length,
                    " confirmed"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ComplianceChecklist,
                  {
                    items: checklist,
                    checked,
                    onToggle: toggleItem
                  }
                ),
                !allChecked && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2 italic", children: "All items must be confirmed before approving." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Label,
                  {
                    htmlFor: "review-notes-input",
                    className: "block text-xs font-semibold text-foreground uppercase tracking-wider mb-2",
                    children: [
                      "Reviewer Notes",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive font-normal normal-case", children: "(required for rejection)" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    id: "review-notes-input",
                    className: "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none",
                    rows: 3,
                    placeholder: "e.g. Compliant with AAOIFI standards. Capital preservation confirmed. Approved unanimously.",
                    value: notes,
                    onChange: (e) => setNotes(e.target.value),
                    "data-ocid": "review-notes"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Required for rejection — becomes part of the immutable audit trail." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    className: "flex-none",
                    onClick: onClose,
                    disabled: isPending,
                    "data-ocid": "review-cancel-btn",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "destructive",
                    className: "flex-1",
                    disabled: !canReject || isPending,
                    onClick: () => onReject(notes),
                    "data-ocid": "reject-btn",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "mr-1.5 h-4 w-4" }),
                      isPending ? "Processing…" : "Reject"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    className: "flex-1 bg-primary hover:bg-primary/90",
                    disabled: !canApprove || isPending,
                    onClick: () => onApprove(notes),
                    "data-ocid": "approve-btn",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "mr-1.5 h-4 w-4" }),
                      isPending ? "Processing…" : "Approve"
                    ]
                  }
                )
              ] })
            ] })
          ]
        }
      )
    }
  );
}
export {
  ReviewModal as R
};
