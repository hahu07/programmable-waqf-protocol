import { j as jsxRuntimeExports, w as AppealStatus, x as AppealDecision, r as reactExports, y as AppealGrounds, b as ue } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-qKIuzWMM.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { b as TableRow, e as TableCell, T as Table, a as TableHeader, c as TableHead, d as TableBody } from "./table-CYm2ED7u.js";
import { d as Scale, F as FileText, L as Layout, a as ChevronRight } from "./Layout-Bty2-QRa.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BndN302w.js";
import { S as Separator } from "./separator-Du7EKTTi.js";
import { E as Eye } from "./eye-DxWoinem.js";
import { C as CircleCheck } from "./circle-check-Cp1A7dip.js";
import { C as Clock } from "./clock-Ce7VK6Hr.js";
import { c as createLucideIcon, X, S as Shield } from "./x-BokeXKHc.js";
import { C as Calendar } from "./calendar-DnrIl2i_.js";
import { U as User } from "./user-D4RUTJhY.js";
import { L as Label } from "./label-BC6NFawe.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DyCn8EmA.js";
import { T as Textarea } from "./textarea-DN6e-g49.js";
import { b as useCreateAppeal, u as useListAppeals } from "./useAppeals-DLSL57my.js";
import { C as CircleAlert } from "./circle-alert-BcOVKzrg.js";
import { L as LoaderCircle } from "./loader-circle-C5j-HC5B.js";
import { b as useMyClaimsQuery, i as isEligibleForAppeal } from "./useClaims-mV-_VLfz.js";
import { k as generateSampleAppeals, l as generateSampleClaims } from "./sampleData-Dwlfrh5p.js";
import { m as motion } from "./proxy-BQgOXp39.js";
import { P as Plus } from "./plus-DqNxdILy.js";
import { C as ChevronLeft } from "./chevron-left-BaSwYCZr.js";
import "./index-C18hCNjy.js";
import "./index-C315ZKXR.js";
import "./index-DyAPvYuF.js";
import "./index-DfaodXJo.js";
import "./index-CslqWXfd.js";
import "./chevron-up-DNiBIG-X.js";
import "./useMutation-Cu0zlA2H.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
];
const MessageSquare = createLucideIcon("message-square", __iconNode);
function AppealStatusBadge({ status }) {
  const variants = {
    [AppealStatus.Submitted]: {
      className: "bg-muted text-muted-foreground border-border",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
      label: "Submitted"
    },
    [AppealStatus.AdminReview]: {
      className: "bg-accent/15 text-accent border-accent/30",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
      label: "Admin Review"
    },
    [AppealStatus.ShariahReview]: {
      className: "bg-blue-500/10 text-blue-600 border-blue-500/30",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { className: "h-3 w-3" }),
      label: "Shariah Review"
    },
    [AppealStatus.Resolved]: {
      className: "bg-primary/10 text-primary border-primary/30",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3" }),
      label: "Resolved"
    }
  };
  const v = variants[status] ?? variants[AppealStatus.Submitted];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Badge,
    {
      className: `${v.className} inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5`,
      children: [
        v.icon,
        v.label
      ]
    }
  );
}
function AppealDecisionBadge({
  decision
}) {
  if (!decision)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "—" });
  const variants = {
    [AppealDecision.Accept]: {
      className: "bg-primary/10 text-primary border-primary/30",
      label: "Accepted"
    },
    [AppealDecision.Reject]: {
      className: "bg-destructive/10 text-destructive border-destructive/30",
      label: "Rejected"
    },
    [AppealDecision.Escalate]: {
      className: "bg-blue-500/10 text-blue-600 border-blue-500/30",
      label: "Escalated"
    }
  };
  const v = variants[decision];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: `${v.className} text-xs font-medium px-2 py-0.5`, children: v.label });
}
function groundsLabel(grounds) {
  const map = {
    CalculationError: "Calculation Error",
    EligibilityDispute: "Eligibility Dispute",
    DelayedPayment: "Delayed Payment",
    Other: "Other"
  };
  return map[grounds] ?? grounds;
}
function formatTimestamp(ts) {
  const ms = Number(ts / BigInt(1e6));
  return new Date(ms).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function resolvedDecision(appeal) {
  if (appeal.status !== AppealStatus.Resolved) return void 0;
  if (appeal.shariahDecision) return appeal.shariahDecision.decision;
  if (appeal.adminDecision) return appeal.adminDecision.decision;
  return void 0;
}
function AppealRow({ appeal, onOpen }) {
  var _a, _b;
  const decision = resolvedDecision(appeal);
  const latestNotes = ((_a = appeal.shariahDecision) == null ? void 0 : _a.notes) ?? ((_b = appeal.adminDecision) == null ? void 0 : _b.notes) ?? appeal.decisionNotes ?? "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    TableRow,
    {
      className: "cursor-pointer hover:bg-muted/40 transition-smooth group",
      onClick: () => onOpen(appeal),
      "data-ocid": "appeal-row",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "font-mono text-xs text-muted-foreground", children: [
          "#",
          appeal.claimId.toString()
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm font-medium", children: groundsLabel(appeal.grounds) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-xs text-muted-foreground", children: formatTimestamp(appeal.submissionDate) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AppealStatusBadge, { status: appeal.status }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AppealDecisionBadge, { decision }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "max-w-[200px]", children: latestNotes ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-1 italic", children: latestNotes }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "—" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: "sm",
            className: "opacity-0 group-hover:opacity-100 transition-smooth",
            onClick: (e) => {
              e.stopPropagation();
              onOpen(appeal);
            },
            "aria-label": "View appeal details",
            "data-ocid": "view-appeal-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-3.5 w-3.5 mr-1" }),
              "View"
            ]
          }
        ) })
      ]
    }
  );
}
function buildAuditTrail(appeal) {
  const events = [];
  events.push({
    timestamp: appeal.submissionDate,
    actor: "Beneficiary",
    action: "Appeal Submitted",
    notes: appeal.caseDescription,
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-3.5 w-3.5" }),
    color: "text-muted-foreground bg-muted"
  });
  if (appeal.adminDecision) {
    const d = appeal.adminDecision;
    const label = d.decision === AppealDecision.Accept ? "Admin Accepted" : d.decision === AppealDecision.Reject ? "Admin Rejected" : "Admin Escalated to Shariah Board";
    events.push({
      timestamp: d.timestamp,
      actor: "Administrator",
      action: label,
      notes: d.notes,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-3.5 w-3.5" }),
      color: d.decision === AppealDecision.Accept ? "text-primary bg-primary/10" : d.decision === AppealDecision.Reject ? "text-destructive bg-destructive/10" : "text-blue-600 bg-blue-500/10"
    });
  }
  if (appeal.shariahDecision) {
    const d = appeal.shariahDecision;
    const label = d.decision === AppealDecision.Accept ? "Shariah Board Accepted — Claim Returned for Re-Signature" : "Shariah Board Rejected";
    events.push({
      timestamp: d.timestamp,
      actor: "Shariah Board",
      action: label,
      notes: d.notes,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { className: "h-3.5 w-3.5" }),
      color: d.decision === AppealDecision.Accept ? "text-primary bg-primary/10" : "text-destructive bg-destructive/10"
    });
  }
  return events.sort((a, b) => Number(b.timestamp - a.timestamp));
}
function DetailRow({
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 items-start", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground min-w-[120px] pt-0.5", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground flex-1 min-w-0", children })
  ] });
}
function AppealDetailModal({
  appeal,
  open,
  onClose
}) {
  var _a;
  if (!appeal && !open) return null;
  const auditTrail = appeal ? buildAuditTrail(appeal) : [];
  const decision = appeal ? resolvedDecision(appeal) : void 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-lg max-h-[90vh] overflow-y-auto",
      "data-ocid": "appeal-detail-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-base", children: "Appeal Details" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: onClose,
              className: "h-7 w-7 p-0",
              "aria-label": "Close",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
            }
          )
        ] }) }),
        !appeal ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 py-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-3 rounded-lg bg-muted/40 border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AppealStatusBadge, { status: appeal.status }),
            appeal.status === AppealStatus.Resolved && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AppealDecisionBadge, { decision })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3 w-3" }),
              formatTimestamp(appeal.submissionDate)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-3.5 w-3.5" }),
              "Case Information"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5 arabesque-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DetailRow, { label: "Claim Reference", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs", children: [
                "#",
                appeal.claimId.toString()
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DetailRow, { label: "Grounds", children: groundsLabel(appeal.grounds) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DetailRow, { label: "Case Description", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "leading-relaxed text-sm", children: appeal.caseDescription }) }),
              appeal.supportingNotes && /* @__PURE__ */ jsxRuntimeExports.jsx(DetailRow, { label: "Supporting Notes", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "leading-relaxed text-sm italic text-muted-foreground", children: appeal.supportingNotes }) })
            ] })
          ] }),
          appeal.decisionNotes && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "h-3.5 w-3.5" }),
                "Reviewer Notes"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border p-3 bg-muted/20", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: appeal.decisionNotes }),
                appeal.decisionDate && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-2 flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3 w-3" }),
                  formatTimestamp(appeal.decisionDate)
                ] })
              ] })
            ] })
          ] }),
          ((_a = appeal.shariahDecision) == null ? void 0 : _a.decision) === AppealDecision.Accept && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-primary/30 bg-primary/5 p-3 flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-primary shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-foreground leading-relaxed", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "Shariah Binding Ruling:" }),
              " ",
              "The Shariah Board has accepted this appeal. The original claim has been returned to the approval queue for a full re-signature by Admin and Shariah Board."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { className: "h-3.5 w-3.5" }),
              "Appeal Audit Trail"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "relative border-l border-border space-y-5 ml-3", children: auditTrail.map((evt) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "li",
              {
                className: "ml-4",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `absolute -left-[9px] flex h-4.5 w-4.5 items-center justify-center rounded-full p-0.5 ${evt.color} border border-current/20`,
                      children: evt.icon
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground", children: evt.action }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-2.5 w-2.5" }),
                        evt.actor
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                        "· ",
                        formatTimestamp(evt.timestamp)
                      ] })
                    ] }),
                    evt.notes && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 italic line-clamp-3", children: evt.notes })
                  ] })
                ]
              },
              `${evt.action}-${evt.timestamp.toString()}`
            )) })
          ] })
        ] })
      ]
    }
  ) });
}
const GROUNDS_OPTIONS = [
  {
    value: AppealGrounds.CalculationError,
    label: "Calculation Error",
    description: "The disbursement amount or yield calculation appears incorrect."
  },
  {
    value: AppealGrounds.EligibilityDispute,
    label: "Eligibility Dispute",
    description: "I believe I was incorrectly excluded from eligibility."
  },
  {
    value: AppealGrounds.DelayedPayment,
    label: "Delayed Payment",
    description: "An approved disbursement has not been released within the expected timeframe."
  },
  {
    value: AppealGrounds.Other,
    label: "Other",
    description: "Other grounds not covered above."
  }
];
const MIN_DESC = 100;
const MAX_DESC = 500;
function SubmitAppealModal({
  open,
  onClose,
  claim
}) {
  const [grounds, setGrounds] = reactExports.useState("");
  const [caseDescription, setCaseDescription] = reactExports.useState("");
  const [supportingNotes, setSupportingNotes] = reactExports.useState("");
  const [touched, setTouched] = reactExports.useState(false);
  const { mutateAsync, isPending } = useCreateAppeal();
  const descLen = caseDescription.length;
  const descError = touched && descLen < MIN_DESC ? `Minimum ${MIN_DESC} characters (${MIN_DESC - descLen} more needed)` : touched && descLen > MAX_DESC ? `Maximum ${MAX_DESC} characters` : null;
  const groundsError = touched && !grounds ? "Please select appeal grounds" : null;
  const isValid = grounds && descLen >= MIN_DESC && descLen <= MAX_DESC;
  function handleClose() {
    if (isPending) return;
    setGrounds("");
    setCaseDescription("");
    setSupportingNotes("");
    setTouched(false);
    onClose();
  }
  async function handleSubmit(e) {
    e.preventDefault();
    setTouched(true);
    if (!isValid || !claim) return;
    try {
      await mutateAsync({
        claimId: claim.id,
        grounds,
        caseDescription,
        supportingNotes: supportingNotes.trim() || void 0
      });
      ue.success("Appeal submitted", {
        description: "Your appeal has been lodged and will be reviewed by the Admin."
      });
      handleClose();
    } catch {
      ue.error("Failed to submit appeal", {
        description: "Please try again or contact support."
      });
    }
  }
  const selectedGroundsInfo = GROUNDS_OPTIONS.find((g) => g.value === grounds);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && handleClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-lg", "data-ocid": "submit-appeal-modal", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display text-base flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { className: "h-4 w-4 text-primary" }),
        "Submit Appeal"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "ghost",
          size: "sm",
          onClick: handleClose,
          className: "h-7 w-7 p-0",
          "aria-label": "Close",
          disabled: isPending,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5 pt-2", noValidate: true, children: [
      claim && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-muted/30 p-3 flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4 text-primary shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Appealing claim" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-mono font-semibold text-foreground", children: [
            "#",
            claim.id.toString(),
            " — ",
            claim.currency,
            " ",
            Number(claim.amount).toLocaleString()
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `text-xs font-medium px-2 py-0.5 rounded-full ${claim.status === "Rejected" ? "bg-destructive/10 text-destructive" : "bg-accent/15 text-accent"}`,
            children: claim.status
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "appeal-grounds", className: "text-sm font-medium", children: [
          "Grounds for Appeal ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: grounds,
            onValueChange: (v) => setGrounds(v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  id: "appeal-grounds",
                  className: groundsError ? "border-destructive" : "",
                  "data-ocid": "appeal-grounds-select",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select appeal grounds…" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: GROUNDS_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: opt.value, children: opt.label }, opt.value)) })
            ]
          }
        ),
        groundsError && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-destructive flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-3 w-3" }),
          groundsError
        ] }),
        selectedGroundsInfo && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground italic", children: selectedGroundsInfo.description })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-baseline", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "case-description", className: "text-sm font-medium", children: [
            "Case Description ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: `text-xs ${descLen > MAX_DESC ? "text-destructive" : descLen >= MIN_DESC ? "text-primary" : "text-muted-foreground"}`,
              children: [
                descLen,
                "/",
                MAX_DESC
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "case-description",
            placeholder: "Describe your case in detail. Include specific dates, amounts, and reasons why this decision should be reconsidered…",
            rows: 5,
            value: caseDescription,
            onChange: (e) => setCaseDescription(e.target.value),
            onBlur: () => setTouched(true),
            className: descError ? "border-destructive" : "",
            "data-ocid": "case-description-input"
          }
        ),
        descError && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-destructive flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-3 w-3" }),
          descError
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "supporting-notes", className: "text-sm font-medium", children: [
          "Supporting Notes",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-normal", children: "(optional)" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "supporting-notes",
            placeholder: "Any additional evidence, references, or context…",
            rows: 3,
            value: supportingNotes,
            onChange: (e) => setSupportingNotes(e.target.value),
            "data-ocid": "supporting-notes-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-primary/20 bg-primary/5 p-3 flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { className: "h-4 w-4 text-primary shrink-0 mt-0.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "Appeals are reviewed in accordance with Shariah principles. The Admin reviews first; escalated cases proceed to the Shariah Board for a binding ruling. A successful ruling returns the claim for full re-signature." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: handleClose,
            disabled: isPending,
            "data-ocid": "appeal-cancel-btn",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: isPending,
            "data-ocid": "appeal-submit-btn",
            children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }),
              "Submitting…"
            ] }) : "Submit Appeal"
          }
        )
      ] })
    ] })
  ] }) });
}
function StarOrnament({ className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 64 64",
      fill: "none",
      className,
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M32 4L37 20H54L41 30L46 46L32 37L18 46L23 30L10 20H27Z",
            fill: "currentColor",
            opacity: "0.12",
            className: "text-primary"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M32 10L36 22H49L39 29.5L43 42L32 35.5L21 42L25 29.5L15 22H28Z",
            fill: "currentColor",
            opacity: "0.08",
            className: "text-accent"
          }
        )
      ]
    }
  );
}
const STATUS_TABS = [
  { value: "all", label: "All" },
  { value: AppealStatus.Submitted, label: "Submitted" },
  { value: AppealStatus.AdminReview, label: "Admin Review" },
  { value: AppealStatus.ShariahReview, label: "Shariah Review" },
  { value: AppealStatus.Resolved, label: "Resolved" }
];
const PAGE_SIZE = 8;
function AppealsPage() {
  var _a;
  const { data: backendAppeals, isLoading: appealsLoading } = useListAppeals();
  const { data: backendClaims, isLoading: claimsLoading } = useMyClaimsQuery();
  const [activeTab, setActiveTab] = reactExports.useState("all");
  const [page, setPage] = reactExports.useState(1);
  const [selectedAppeal, setSelectedAppeal] = reactExports.useState(null);
  const [appealModalOpen, setAppealModalOpen] = reactExports.useState(false);
  const [detailModalOpen, setDetailModalOpen] = reactExports.useState(false);
  const [selectedClaim, setSelectedClaim] = reactExports.useState(null);
  const isLoading = appealsLoading || claimsLoading;
  const allAppeals = backendAppeals && backendAppeals.length > 0 ? backendAppeals : generateSampleAppeals();
  const allClaims = backendClaims && backendClaims.length > 0 ? backendClaims : generateSampleClaims();
  const eligibleClaims = reactExports.useMemo(
    () => allClaims.filter(isEligibleForAppeal),
    [allClaims]
  );
  const filtered = reactExports.useMemo(() => {
    const sorted = [...allAppeals].sort(
      (a, b) => Number(b.submissionDate - a.submissionDate)
    );
    return activeTab === "all" ? sorted : sorted.filter((a) => a.status === activeTab);
  }, [allAppeals, activeTab]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const clampedPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (clampedPage - 1) * PAGE_SIZE,
    clampedPage * PAGE_SIZE
  );
  const statusCounts = reactExports.useMemo(() => {
    const counts = {
      all: allAppeals.length
    };
    for (const a of allAppeals) {
      counts[a.status] = (counts[a.status] ?? 0) + 1;
    }
    return counts;
  }, [allAppeals]);
  function openNewAppeal(claim) {
    setSelectedClaim(claim ?? null);
    setAppealModalOpen(true);
  }
  function openDetail(appeal) {
    setSelectedAppeal(appeal);
    setDetailModalOpen(true);
  }
  function handleTabChange(tab) {
    setActiveTab(tab);
    setPage(1);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "My Appeals",
      subtitle: "Track and manage your claim appeal cases",
      actions: eligibleClaims.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          onClick: () => openNewAppeal(),
          "data-ocid": "new-appeal-btn",
          className: "gap-1.5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
            "New Appeal"
          ]
        }
      ) : void 0,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-6 space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
            {
              label: "Total Appeals",
              value: allAppeals.length,
              color: "text-foreground",
              ocid: "stat-total"
            },
            {
              label: "Pending Review",
              value: (statusCounts[AppealStatus.Submitted] ?? 0) + (statusCounts[AppealStatus.AdminReview] ?? 0),
              color: "text-accent",
              ocid: "stat-pending"
            },
            {
              label: "Shariah Review",
              value: statusCounts[AppealStatus.ShariahReview] ?? 0,
              color: "text-blue-600",
              ocid: "stat-shariah"
            },
            {
              label: "Resolved",
              value: statusCounts[AppealStatus.Resolved] ?? 0,
              color: "text-primary",
              ocid: "stat-resolved"
            }
          ].map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 8 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: i * 0.07 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", "data-ocid": s.ocid, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
                isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-12 mb-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `font-display text-2xl font-bold ${s.color}`, children: s.value }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: s.label })
              ] }) })
            },
            s.label
          )) }),
          !isLoading && eligibleClaims.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              className: "rounded-xl border border-accent/30 bg-accent/5 p-4 flex items-start gap-3",
              "data-ocid": "eligible-claims-callout",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-5 w-5 text-accent shrink-0 mt-0.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground", children: [
                    eligibleClaims.length,
                    " claim",
                    eligibleClaims.length !== 1 ? "s" : "",
                    " eligible for appeal"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 mb-3", children: "You may appeal rejected claims or claims that were approved but not yet released." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
                    eligibleClaims.slice(0, 4).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => openNewAppeal(c),
                        className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-card border border-border hover:border-accent/50 transition-smooth",
                        "data-ocid": "eligible-claim-chip",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-3 w-3 text-muted-foreground" }),
                          "Claim #",
                          c.id.toString(),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-destructive/10 text-destructive border-destructive/20 text-xs px-1.5 py-0 ml-1", children: c.status })
                        ]
                      },
                      c.id.toString()
                    )),
                    eligibleClaims.length > 4 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground self-center", children: [
                      "+",
                      eligibleClaims.length - 4,
                      " more"
                    ] })
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 bg-muted/40 rounded-full p-1 w-fit flex-wrap", children: STATUS_TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => handleTabChange(tab.value),
              className: `px-3.5 py-1.5 rounded-full text-xs font-medium transition-smooth flex items-center gap-1.5 ${activeTab === tab.value ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
              "data-ocid": `filter-tab-${tab.value}`,
              children: [
                tab.label,
                (statusCounts[tab.value] ?? 0) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `text-xs rounded-full px-1.5 py-0 font-semibold ${activeTab === tab.value ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted text-muted-foreground"}`,
                    children: statusCounts[tab.value]
                  }
                )
              ]
            },
            tab.value
          )) }),
          !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "Showing",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: filtered.length }),
            " ",
            "appeal",
            filtered.length !== 1 ? "s" : "",
            activeTab !== "all" ? " (filtered)" : ""
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-display flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { className: "h-4 w-4 text-primary" }),
              "Appeal Cases"
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0 mt-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }, i)) }) : paginated.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center justify-center py-16 text-center",
                "data-ocid": "empty-appeals",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(StarOrnament, { className: "w-16 h-16" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground mt-2", children: activeTab === "all" ? "No appeals yet" : `No ${(_a = STATUS_TABS.find((t) => t.value === activeTab)) == null ? void 0 : _a.label} appeals` }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 max-w-xs", children: activeTab === "all" ? "When you submit an appeal for a rejected or delayed claim, it will appear here." : "Try switching to a different status tab." }),
                  eligibleClaims.length > 0 && activeTab === "all" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      variant: "outline",
                      className: "mt-4",
                      onClick: () => openNewAppeal(),
                      "data-ocid": "empty-new-appeal-btn",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5 mr-1.5" }),
                        "Submit Your First Appeal"
                      ]
                    }
                  )
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/40", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "w-[100px]", children: "Claim Ref" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Grounds" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Submitted" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Status" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Decision" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Reviewer Notes" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "w-[80px]" })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: paginated.map((appeal) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  AppealRow,
                  {
                    appeal,
                    onOpen: openDetail
                  },
                  appeal.id.toString()
                )) })
              ] }) }),
              totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-t border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  "Page ",
                  clampedPage,
                  " of ",
                  totalPages
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      onClick: () => setPage((p) => Math.max(1, p - 1)),
                      disabled: clampedPage <= 1,
                      "aria-label": "Previous page",
                      "data-ocid": "pagination-prev",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" })
                    }
                  ),
                  Array.from(
                    { length: Math.min(totalPages, 5) },
                    (_, i) => {
                      const pg = i + 1;
                      return /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => setPage(pg),
                          className: `w-7 h-7 rounded text-xs font-medium transition-smooth ${clampedPage === pg ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`,
                          "data-ocid": `pagination-page-${pg}`,
                          children: pg
                        },
                        pg
                      );
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      onClick: () => setPage((p) => Math.min(totalPages, p + 1)),
                      disabled: clampedPage >= totalPages,
                      "aria-label": "Next page",
                      "data-ocid": "pagination-next",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
                    }
                  )
                ] })
              ] })
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-primary/20 bg-primary/5 p-4 flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { className: "h-5 w-5 text-primary shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "How the appeals process works" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed", children: "Submit an appeal for any rejected claim or an approved claim that has not been released. The Admin reviews first and may accept, reject, or escalate to the Shariah Board. A Shariah Board binding ruling always returns the claim to the full re-signature queue — it never bypasses the approval workflow." })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SubmitAppealModal,
          {
            open: appealModalOpen,
            onClose: () => {
              setAppealModalOpen(false);
              setSelectedClaim(null);
            },
            claim: selectedClaim
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          AppealDetailModal,
          {
            appeal: selectedAppeal,
            open: detailModalOpen,
            onClose: () => {
              setDetailModalOpen(false);
              setSelectedAppeal(null);
            }
          }
        )
      ]
    }
  );
}
export {
  AppealsPage as default
};
