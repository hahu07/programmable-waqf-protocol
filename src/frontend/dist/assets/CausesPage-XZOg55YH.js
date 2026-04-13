import { j as jsxRuntimeExports, f as cn, k as CauseCategory, u as useAuth, r as reactExports, R as Role, i as CauseStatus, E as EntityType, A as ActionType, b as ue } from "./index-NLdnOD_h.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { E as EmptyState } from "./EmptyState-DRpe8M3b.js";
import { B as BookOpen, L as Layout } from "./Layout-Bty2-QRa.js";
import { S as StatusBadge } from "./StatusBadge-BgRTK3xg.js";
import { T as Target } from "./target-BnbLDlFi.js";
import { C as Calendar } from "./calendar-DnrIl2i_.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BndN302w.js";
import { S as Separator } from "./separator-Du7EKTTi.js";
import { a as useAuditLog } from "./useAuditLog-DoZIcH4z.js";
import { b as useSubmitCause, c as useCreateCause, u as useAllCauses } from "./useCauses-CcHQvGxf.js";
import { C as CircleCheckBig } from "./circle-check-big-DEMeMKkC.js";
import { C as Clock } from "./clock-Ce7VK6Hr.js";
import { L as LoaderCircle } from "./loader-circle-C5j-HC5B.js";
import { I as Input } from "./input-BIbW73hK.js";
import { L as Label } from "./label-BC6NFawe.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DyCn8EmA.js";
import { T as Textarea } from "./textarea-DN6e-g49.js";
import { a as generateSampleCauses } from "./sampleData-Dwlfrh5p.js";
import { C as CirclePlus } from "./circle-plus-CyEjPzZC.js";
import "./x-BokeXKHc.js";
import "./index-C18hCNjy.js";
import "./index-C315ZKXR.js";
import "./index-DyAPvYuF.js";
import "./useMutation-Cu0zlA2H.js";
import "./index-DfaodXJo.js";
import "./index-CslqWXfd.js";
import "./chevron-up-DNiBIG-X.js";
const CATEGORY_COLORS = {
  [CauseCategory.Education]: "bg-primary/10 text-primary border-primary/20",
  [CauseCategory.Healthcare]: "bg-accent/10 text-accent border-accent/20",
  [CauseCategory.SMEFinancing]: "bg-secondary/10 text-secondary border-secondary/20",
  [CauseCategory.Other]: "bg-muted text-muted-foreground border-border"
};
function categoryLabel(cat) {
  return cat === CauseCategory.SMEFinancing ? "#SMEFinancing" : `#${cat}`;
}
function formatFunding(amount) {
  if (!amount) return "Open-ended";
  const n = Number(amount);
  if (n >= 1e9) return `${(n / 1e9).toFixed(1)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(0)}K`;
  return n.toLocaleString();
}
function CauseCard({ cause, onClick }) {
  const createdDate = new Date(
    Number(cause.createdAt) / 1e6
  ).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      className: "group relative w-full text-left",
      "data-ocid": "cause-card",
      onClick: () => onClick(cause),
      "aria-label": `View cause: ${cause.name}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "absolute top-3 right-3 text-accent/40 text-base leading-none select-none pointer-events-none z-10",
            "aria-hidden": true,
            children: "◆"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border-2 border-primary/15 bg-card p-5 shadow-sm hover:border-accent/40 hover:shadow-md transition-smooth h-full flex flex-col", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 mb-2 pr-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "flex-1 font-display font-semibold text-sm text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors", children: cause.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: cause.status, className: "shrink-0 mt-0.5" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: cn(
                "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border mb-3 w-fit",
                CATEGORY_COLORS[cause.category]
              ),
              children: categoryLabel(cause.category)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2 leading-relaxed mb-4 flex-1", children: cause.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs text-muted-foreground border-t border-border pt-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "h-3 w-3 text-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatFunding(cause.fundingTarget) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3 w-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: createdDate })
            ] })
          ] }),
          cause.impactMetricsLabel && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1.5 text-xs text-muted-foreground/70 italic", children: [
            "Impact: ",
            cause.impactMetricsLabel
          ] })
        ] })
      ]
    }
  );
}
const CATEGORY_LABELS = {
  [CauseCategory.Education]: "Education",
  [CauseCategory.Healthcare]: "Healthcare",
  [CauseCategory.SMEFinancing]: "SME Financing",
  [CauseCategory.Other]: "Other"
};
function CauseDetailModal({
  cause,
  open,
  onClose,
  onRequestApprovalModal
}) {
  const { profile } = useAuth();
  const { mutateAsync: submitCause, isPending } = useSubmitCause();
  const { data: allAudit } = useAuditLog();
  const [justSubmitted, setJustSubmitted] = reactExports.useState(false);
  const isShariahBoard = (profile == null ? void 0 : profile.role) === Role.ShariahBoard;
  const isDraft = (cause == null ? void 0 : cause.status) === CauseStatus.Draft;
  const isUnderReview = (cause == null ? void 0 : cause.status) === CauseStatus.UnderReview;
  const causeTimeline = cause ? (allAudit ?? []).filter(
    (e) => e.entityType === EntityType.Cause && e.entityId === cause.id
  ).sort((a, b) => Number(a.timestamp - b.timestamp)) : [];
  async function handleSubmitForReview() {
    if (!cause) return;
    try {
      await submitCause(cause.id);
      setJustSubmitted(true);
      ue.success("Cause submitted for review", {
        description: "The Shariah Board will review this cause shortly."
      });
    } catch {
      ue.error("Submission failed", {
        description: "Could not submit cause for review. Please try again."
      });
    }
  }
  function handleClose() {
    setJustSubmitted(false);
    onClose();
  }
  if (!cause) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && handleClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-xl w-full max-h-[90vh] overflow-y-auto",
      "data-ocid": "cause-detail-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "text-heading flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-5 w-5 text-primary flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: cause.name })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 mt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatusBadge,
              {
                status: justSubmitted ? CauseStatus.UnderReview : cause.status
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: CATEGORY_LABELS[cause.category] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "arabesque-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: cause.description }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 text-sm", children: [
            cause.fundingTarget && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1 mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "h-3 w-3" }),
                " Funding Target"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: Number(cause.fundingTarget).toLocaleString() })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1 mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-3 w-3" }),
                " Impact Metric"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: cause.impactMetricsLabel })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1 mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3 w-3" }),
                " Created"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: new Date(
                Number(cause.createdAt) / 1e6
              ).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric"
              }) })
            ] })
          ] }),
          cause.reviewNotes && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2", children: "Reviewer Notes" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border-l-4 border-primary/40 bg-primary/5 px-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground italic leading-relaxed", children: [
                '"',
                cause.reviewNotes,
                '"'
              ] }) })
            ] })
          ] }),
          causeTimeline.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5 text-accent" }),
                "Status Timeline"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "relative border-l border-primary/20 ml-3 space-y-4", children: causeTimeline.map((entry) => {
                const ts = new Date(
                  Number(entry.timestamp / BigInt(1e6))
                );
                const isApproved = entry.action === ActionType.Approved;
                const isRejected = entry.action === ActionType.Rejected;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "pl-5 relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: cn(
                        "absolute -left-1.5 top-1 h-3 w-3 rounded-full border-2 border-background",
                        isApproved ? "bg-primary" : isRejected ? "bg-destructive" : "bg-accent"
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-foreground", children: [
                    entry.action,
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 font-normal text-muted-foreground", children: [
                      "by ",
                      entry.actorRole
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: ts.toLocaleString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit"
                  }) }),
                  entry.notes && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/80 mt-0.5 italic", children: entry.notes })
                ] }, entry.id.toString());
              }) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 pt-1", children: [
            isDraft && !justSubmitted && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: handleSubmitForReview,
                disabled: isPending,
                className: "flex-1",
                "data-ocid": "submit-for-review-btn",
                children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }),
                  "Submitting…"
                ] }) : "Submit for Review"
              }
            ),
            isUnderReview && isShariahBoard && onRequestApprovalModal && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: () => onRequestApprovalModal(cause),
                className: "flex-1",
                "data-ocid": "open-approval-modal-btn",
                children: "Review & Decide"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: handleClose,
                className: isDraft && !justSubmitted ? "" : "flex-1",
                "data-ocid": "close-cause-detail-btn",
                children: "Close"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
const CATEGORIES = [
  { value: CauseCategory.Education, label: "#Education" },
  { value: CauseCategory.Healthcare, label: "#Healthcare" },
  { value: CauseCategory.SMEFinancing, label: "#SMEFinancing" },
  { value: CauseCategory.Other, label: "#Other" }
];
const RISK_PROFILES = [
  { value: "Conservative", label: "Conservative" },
  { value: "Moderate", label: "Moderate" },
  { value: "Aggressive", label: "Aggressive" }
];
const CURRENCIES = ["USD", "GBP", "EUR", "NGN"];
function CreateCauseModal({ open, onClose }) {
  const { mutateAsync: createCause, isPending: isCreating } = useCreateCause();
  const { mutateAsync: submitCause, isPending: isSubmitting } = useSubmitCause();
  const isPending = isCreating || isSubmitting;
  const [form, setForm] = reactExports.useState({
    name: "",
    description: "",
    category: "",
    fundingTarget: "",
    impactMetricsLabel: "",
    currency: "",
    riskProfile: "",
    submitForReview: false
  });
  const [errors, setErrors] = reactExports.useState({});
  function validate() {
    const errs = {};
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
  function handleFieldBlur(field) {
    setErrors((prev) => {
      const errs = { ...prev };
      if (field === "name") {
        if (!form.name.trim()) errs.name = "Cause name is required";
        else if (form.name.trim().length < 4)
          errs.name = "Name must be at least 4 characters";
        else errs.name = void 0;
      }
      if (field === "description") {
        if (!form.description.trim())
          errs.description = "Description is required";
        else if (form.description.trim().length < 20)
          errs.description = "Description must be at least 20 characters";
        else errs.description = void 0;
      }
      if (field === "category") {
        errs.category = !form.category ? "Select a category" : void 0;
      }
      if (field === "impactMetricsLabel") {
        errs.impactMetricsLabel = !form.impactMetricsLabel.trim() ? "Impact metric label is required" : void 0;
      }
      return errs;
    });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    const req = {
      name: form.name.trim(),
      description: form.description.trim(),
      category: form.category,
      impactMetricsLabel: form.impactMetricsLabel.trim(),
      currency: form.currency || "USD",
      riskProfile: form.riskProfile || "Moderate",
      ...form.fundingTarget ? {
        fundingTarget: BigInt(
          Math.round(Number.parseFloat(form.fundingTarget))
        )
      } : {}
    };
    try {
      const cause = await createCause(req);
      if (form.submitForReview) {
        await submitCause(cause.id);
        ue.success("Cause created & submitted for review", {
          description: `"${req.name}" is now Under Review by the Shariah Board.`
        });
      } else {
        ue.success("Cause created successfully", {
          description: `"${req.name}" has been saved as a Draft cause.`
        });
      }
      handleClose();
    } catch {
      ue.error("Failed to create cause", {
        description: "Please try again or check your connection."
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
      submitForReview: false
    });
    setErrors({});
    onClose();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && handleClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-lg w-full max-h-[90vh] overflow-y-auto",
      "data-ocid": "create-cause-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "text-heading flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-5 w-5 text-primary" }),
          "Create New Cause"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4 mt-2", noValidate: true, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "cause-name", children: [
              "Cause Name ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "cause-name",
                placeholder: "e.g. Islamic Education Scholarships",
                value: form.name,
                onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
                onBlur: () => handleFieldBlur("name"),
                "aria-invalid": !!errors.name,
                "data-ocid": "cause-name-input"
              }
            ),
            errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", role: "alert", children: errors.name })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "cause-desc", children: [
              "Description ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "cause-desc",
                placeholder: "Describe the cause's purpose, target beneficiaries, and expected impact...",
                rows: 3,
                value: form.description,
                onChange: (e) => setForm((f) => ({ ...f, description: e.target.value })),
                onBlur: () => handleFieldBlur("description"),
                "aria-invalid": !!errors.description,
                "data-ocid": "cause-desc-input"
              }
            ),
            errors.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", role: "alert", children: errors.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "cause-category", children: [
                "Category ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: form.category,
                  onValueChange: (v) => {
                    setForm((f) => ({ ...f, category: v }));
                    setErrors((e) => ({ ...e, category: void 0 }));
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        id: "cause-category",
                        "aria-invalid": !!errors.category,
                        "data-ocid": "cause-category-select",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select category" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c.value, children: c.label }, c.value)) })
                  ]
                }
              ),
              errors.category && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", role: "alert", children: errors.category })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cause-currency", children: "Currency" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: form.currency,
                  onValueChange: (v) => setForm((f) => ({ ...f, currency: v })),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        id: "cause-currency",
                        "data-ocid": "cause-currency-select",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "USD" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: CURRENCIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: c }, c)) })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cause-risk", children: "Risk Profile" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: form.riskProfile,
                  onValueChange: (v) => setForm((f) => ({ ...f, riskProfile: v })),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { id: "cause-risk", "data-ocid": "cause-risk-select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select risk" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: RISK_PROFILES.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: r.value, children: r.label }, r.value)) })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cause-target", children: "Funding Target (optional)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "cause-target",
                type: "number",
                placeholder: "e.g. 500000",
                min: "0",
                value: form.fundingTarget,
                onChange: (e) => setForm((f) => ({ ...f, fundingTarget: e.target.value })),
                "data-ocid": "cause-target-input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Leave blank if no specific funding target is set" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "cause-metric", children: [
              "Impact Metrics Label ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "cause-metric",
                placeholder: "e.g. Scholars Funded per Year",
                value: form.impactMetricsLabel,
                onChange: (e) => setForm((f) => ({ ...f, impactMetricsLabel: e.target.value })),
                onBlur: () => handleFieldBlur("impactMetricsLabel"),
                "aria-invalid": !!errors.impactMetricsLabel,
                "data-ocid": "cause-metric-input"
              }
            ),
            errors.impactMetricsLabel && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", role: "alert", children: errors.impactMetricsLabel })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 rounded-lg bg-muted/40 border border-border p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "checkbox",
                id: "submit-review",
                checked: form.submitForReview,
                onChange: (e) => setForm((f) => ({ ...f, submitForReview: e.target.checked })),
                className: "h-4 w-4 rounded border-border accent-primary",
                "data-ocid": "submit-for-review-checkbox"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "submit-review",
                className: "cursor-pointer text-sm font-normal",
                children: "Submit for Shariah Board review immediately after creation"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                className: "flex-1",
                onClick: handleClose,
                "data-ocid": "cancel-create-cause-btn",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                className: "flex-1",
                disabled: isPending,
                "data-ocid": "submit-create-cause-btn",
                children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }),
                  form.submitForReview ? "Creating & Submitting…" : "Creating…"
                ] }) : form.submitForReview ? "Create & Submit for Review" : "Create Cause"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
const TABS = [
  { label: "All", value: "All" },
  { label: "Draft", value: CauseStatus.Draft },
  { label: "Under Review", value: CauseStatus.UnderReview },
  { label: "Approved", value: CauseStatus.Approved },
  { label: "Rejected", value: CauseStatus.Rejected }
];
function AdminCausesPage() {
  const { data: liveCauses } = useAllCauses();
  const causes = (liveCauses == null ? void 0 : liveCauses.length) ? liveCauses : generateSampleCauses();
  const [activeTab, setActiveTab] = reactExports.useState("All");
  const [createOpen, setCreateOpen] = reactExports.useState(false);
  const [selectedCause, setSelectedCause] = reactExports.useState(null);
  const filtered = activeTab === "All" ? causes : causes.filter((c) => c.status === activeTab);
  const tabCounts = {
    All: causes.length,
    [CauseStatus.Draft]: causes.filter((c) => c.status === CauseStatus.Draft).length,
    [CauseStatus.UnderReview]: causes.filter(
      (c) => c.status === CauseStatus.UnderReview
    ).length,
    [CauseStatus.Approved]: causes.filter(
      (c) => c.status === CauseStatus.Approved
    ).length,
    [CauseStatus.Rejected]: causes.filter(
      (c) => c.status === CauseStatus.Rejected
    ).length
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "Causes",
      subtitle: "Manage Shariah-compliant charitable causes",
      actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          onClick: () => setCreateOpen(true),
          "data-ocid": "new-cause-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "mr-2 h-4 w-4" }),
            "Create Cause"
          ]
        }
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex items-center gap-1 overflow-x-auto pb-1",
              "data-ocid": "cause-filter-tabs",
              children: TABS.map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveTab(value),
                  className: cn(
                    "flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-smooth",
                    activeTab === value ? "bg-primary text-primary-foreground shadow-sm" : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                  ),
                  "data-ocid": `cause-tab-${value.toLowerCase().replace(/\s/g, "-")}`,
                  children: [
                    label,
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: cn(
                          "rounded-full px-1.5 py-0.5 text-xs font-semibold",
                          activeTab === value ? "bg-primary-foreground/20 text-primary-foreground" : "bg-background text-muted-foreground"
                        ),
                        children: tabCounts[value]
                      }
                    )
                  ]
                },
                value
              ))
            }
          ),
          filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              icon: BookOpen,
              title: activeTab === "All" ? "No causes created yet" : `No ${activeTab} causes`,
              description: activeTab === "All" ? "Create your first cause to begin allocating Waqf yield." : `No causes with status "${activeTab}" found.`,
              action: activeTab === "All" ? { label: "Create Cause", onClick: () => setCreateOpen(true) } : void 0
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4", children: filtered.map((cause) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            CauseCard,
            {
              cause,
              onClick: setSelectedCause
            },
            cause.id.toString()
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CreateCauseModal,
          {
            open: createOpen,
            onClose: () => setCreateOpen(false)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CauseDetailModal,
          {
            cause: selectedCause,
            open: !!selectedCause,
            onClose: () => setSelectedCause(null)
          }
        )
      ]
    }
  );
}
export {
  AdminCausesPage as default
};
