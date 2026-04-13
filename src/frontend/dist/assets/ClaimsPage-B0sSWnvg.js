import { r as reactExports, y as AppealGrounds, j as jsxRuntimeExports, b as ue, t as ClaimStatus, C as Currency } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-qKIuzWMM.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { b as TableRow, e as TableCell, T as Table, a as TableHeader, c as TableHead, d as TableBody } from "./table-CYm2ED7u.js";
import { F as FileText, b as TriangleAlert, d as Scale, S as ShieldCheck, L as Layout } from "./Layout-Bty2-QRa.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BndN302w.js";
import { L as Label } from "./label-BC6NFawe.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DyCn8EmA.js";
import { T as Textarea } from "./textarea-DN6e-g49.js";
import { c as useCreateAppeal, i as isEligibleForAppeal, d as useCreateClaim, b as useMyClaimsQuery, e as useMyAppealsQuery } from "./useClaims-mV-_VLfz.js";
import { C as CircleAlert } from "./circle-alert-BcOVKzrg.js";
import { L as LoaderCircle } from "./loader-circle-C5j-HC5B.js";
import { S as Separator } from "./separator-Du7EKTTi.js";
import { f as formatCurrency, a as formatDate } from "./DisbursementRow-Ccn02pXD.js";
import { E as Eye } from "./eye-DxWoinem.js";
import { C as CircleCheck } from "./circle-check-Cp1A7dip.js";
import { C as Clock } from "./clock-Ce7VK6Hr.js";
import { S as Shield } from "./x-BokeXKHc.js";
import { U as User } from "./user-D4RUTJhY.js";
import { I as Input } from "./input-BIbW73hK.js";
import { u as useMyWaqfs } from "./useWaqfs-mm6f_p4O.js";
import { g as generateSampleWaqfs, l as generateSampleClaims } from "./sampleData-Dwlfrh5p.js";
import { m as motion } from "./proxy-BQgOXp39.js";
import { P as Plus } from "./plus-DqNxdILy.js";
import "./index-C18hCNjy.js";
import "./index-C315ZKXR.js";
import "./index-DyAPvYuF.js";
import "./index-DfaodXJo.js";
import "./index-CslqWXfd.js";
import "./chevron-up-DNiBIG-X.js";
import "./useMutation-Cu0zlA2H.js";
const GROUNDS_OPTIONS = [
  {
    value: AppealGrounds.CalculationError,
    label: "Calculation Error",
    description: "The claim amount was calculated incorrectly."
  },
  {
    value: AppealGrounds.EligibilityDispute,
    label: "Eligibility Dispute",
    description: "I believe I am eligible for this disbursement."
  },
  {
    value: AppealGrounds.DelayedPayment,
    label: "Delayed Payment",
    description: "Payment was approved but never released."
  },
  {
    value: AppealGrounds.Other,
    label: "Other",
    description: "Other grounds for appeal."
  }
];
function AppealModal({ claim, open, onClose }) {
  const createAppeal = useCreateAppeal();
  const [grounds, setGrounds] = reactExports.useState(AppealGrounds.Other);
  const [caseDescription, setCaseDescription] = reactExports.useState("");
  const [supportingNotes, setSupportingNotes] = reactExports.useState("");
  const [errors, setErrors] = reactExports.useState({});
  function validate() {
    const errs = {};
    if (!caseDescription.trim() || caseDescription.trim().length < 20)
      errs.caseDescription = "Please provide a detailed description (at least 20 characters).";
    return errs;
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!claim) return;
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    try {
      await createAppeal.mutateAsync({
        claimId: claim.id,
        grounds,
        caseDescription: caseDescription.trim(),
        supportingNotes: supportingNotes.trim() || void 0
      });
      ue.success("Appeal submitted", {
        description: "Your appeal has been filed and will be reviewed by the Admin, then escalated to the Shariah Board if needed."
      });
      handleClose();
    } catch {
      ue.error("Failed to submit appeal", {
        description: "Please try again."
      });
    }
  }
  function handleClose() {
    setGrounds(AppealGrounds.Other);
    setCaseDescription("");
    setSupportingNotes("");
    setErrors({});
    onClose();
  }
  const selectedGroundsMeta = GROUNDS_OPTIONS.find((g) => g.value === grounds);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && handleClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-md",
      "aria-describedby": "appeal-modal-desc",
      "data-ocid": "appeal-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display flex items-center gap-2 text-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-5 w-5 text-destructive" }),
            "File an Appeal"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              id: "appeal-modal-desc",
              className: "text-xs text-muted-foreground mt-1",
              children: claim ? `Appealing Claim #${claim.id.toString()} — ${claim.status}` : "Submit a formal appeal for review."
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, noValidate: true, className: "space-y-5 mt-2", children: [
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
                      "data-ocid": "appeal-grounds-select",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: GROUNDS_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: opt.value, children: opt.label }, opt.value)) })
                ]
              }
            ),
            selectedGroundsMeta && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: selectedGroundsMeta.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "appeal-case", className: "text-sm font-medium", children: [
              "Case Description ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "appeal-case",
                placeholder: "Describe your grounds for appeal in detail. Include relevant dates, amounts, and any evidence you can reference.",
                value: caseDescription,
                onChange: (e) => {
                  setCaseDescription(e.target.value);
                  setErrors((err) => ({ ...err, caseDescription: "" }));
                },
                rows: 4,
                className: errors.caseDescription ? "border-destructive" : "",
                "data-ocid": "appeal-case-textarea"
              }
            ),
            errors.caseDescription && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.caseDescription })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "appeal-notes", className: "text-sm font-medium", children: [
              "Supporting Notes",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal", children: "(optional)" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "appeal-notes",
                placeholder: "Any additional context, references, or notes to support your appeal.",
                value: supportingNotes,
                onChange: (e) => setSupportingNotes(e.target.value),
                rows: 2,
                "data-ocid": "appeal-notes-textarea"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-yellow-400/30 bg-yellow-500/5 p-3 text-xs text-muted-foreground leading-relaxed", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Appeal workflow:" }),
            " ",
            "Admin reviews first. If escalated, the Shariah Board issues a binding ruling and the claim returns to the approval queue for re-signature."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                className: "flex-1",
                onClick: handleClose,
                "data-ocid": "appeal-cancel-btn",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                className: "flex-1 bg-destructive hover:bg-destructive/90 text-destructive-foreground",
                disabled: createAppeal.isPending,
                "data-ocid": "appeal-submit-btn",
                children: createAppeal.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }),
                  "Submitting…"
                ] }) : "Submit Appeal"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
const CLAIM_STATUS_CONFIG = {
  [ClaimStatus.Submitted]: {
    label: "Submitted",
    className: "bg-muted text-muted-foreground border-border"
  },
  [ClaimStatus.UnderReview]: {
    label: "Under Review",
    className: "bg-yellow-500/10 text-yellow-700 border-yellow-400/30"
  },
  [ClaimStatus.AdminApproved]: {
    label: "Admin Approved",
    className: "bg-blue-500/10 text-blue-700 border-blue-400/30"
  },
  [ClaimStatus.ShariahReview]: {
    label: "Shariah Review",
    className: "bg-blue-500/10 text-blue-700 border-blue-400/30"
  },
  [ClaimStatus.Approved]: {
    label: "Approved",
    className: "bg-primary/10 text-primary border-primary/20"
  },
  [ClaimStatus.Rejected]: {
    label: "Rejected",
    className: "bg-destructive/10 text-destructive border-destructive/20"
  }
};
function SignerProgress({
  adminSigned,
  shariahSigned
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        title: adminSigned ? "Admin signed" : "Admin: pending",
        className: `flex items-center gap-0.5 ${adminSigned ? "text-primary" : "text-muted-foreground"}`,
        children: [
          adminSigned ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Admin" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40", children: "→" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        title: shariahSigned ? "Shariah Board signed" : "Shariah: pending",
        className: `flex items-center gap-0.5 ${shariahSigned ? "text-primary" : "text-muted-foreground"}`,
        children: [
          shariahSigned ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shariah" })
        ]
      }
    )
  ] });
}
function ClaimRow({
  claim,
  waqf,
  onViewDetail,
  onAppeal
}) {
  const statusCfg = CLAIM_STATUS_CONFIG[claim.status] ?? CLAIM_STATUS_CONFIG[ClaimStatus.Submitted];
  const adminSigned = !!claim.adminSignature;
  const shariahSigned = !!claim.shariahSignature;
  const canAppeal = isEligibleForAppeal(claim);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    TableRow,
    {
      className: "hover:bg-muted/30 transition-colors cursor-pointer",
      onClick: () => onViewDetail(claim),
      "data-ocid": "claim-table-row",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-medium text-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "truncate block max-w-[160px]",
            title: (waqf == null ? void 0 : waqf.name) ?? `Waqf #${claim.waqfId.toString()}`,
            children: (waqf == null ? void 0 : waqf.name) ?? `Waqf #${claim.waqfId.toString()}`
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right font-display font-bold whitespace-nowrap", children: formatCurrency(claim.amount, claim.currency) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-muted-foreground text-sm whitespace-nowrap", children: formatDate(claim.submissionDate) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: `${statusCfg.className} text-xs`, children: statusCfg.label }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          SignerProgress,
          {
            adminSigned,
            shariahSigned
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { onClick: (e) => e.stopPropagation(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              className: "h-7 px-2 text-xs text-primary hover:bg-primary/10",
              onClick: (e) => {
                e.stopPropagation();
                onViewDetail(claim);
              },
              "aria-label": "View claim details",
              "data-ocid": "claim-view-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-3.5 w-3.5 mr-1" }),
                "Details"
              ]
            }
          ),
          canAppeal && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              className: "h-7 px-2 text-xs text-destructive hover:bg-destructive/10",
              onClick: (e) => {
                e.stopPropagation();
                onAppeal(claim);
              },
              "aria-label": "File appeal",
              "data-ocid": "claim-appeal-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-3.5 w-3.5 mr-1" }),
                "Appeal"
              ]
            }
          ),
          claim.status === ClaimStatus.Approved && claim.disbursementId && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-primary/10 text-primary border-primary/20 text-xs gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-3 w-3" }),
            "Disbursed"
          ] })
        ] }) })
      ]
    }
  );
}
const GROUNDS_LABELS = {
  [AppealGrounds.CalculationError]: "Calculation Error",
  [AppealGrounds.EligibilityDispute]: "Eligibility Dispute",
  [AppealGrounds.DelayedPayment]: "Delayed Payment",
  [AppealGrounds.Other]: "Other"
};
function buildAuditTrail(claim) {
  const items = [];
  items.push({
    timestamp: claim.submissionDate,
    actor: "Beneficiary",
    action: "Claim submitted",
    notes: void 0
  });
  if (claim.adminSignature) {
    items.push({
      timestamp: claim.adminSignature.timestamp,
      actor: `Admin (${claim.adminSignature.signerPrincipal.toText().slice(0, 10)}…)`,
      action: claim.status === ClaimStatus.Rejected && !claim.shariahSignature ? "Rejected by Admin" : "Approved by Admin — forwarded to Shariah Board",
      notes: claim.adminSignature.notes || void 0
    });
  }
  if (claim.shariahSignature) {
    items.push({
      timestamp: claim.shariahSignature.timestamp,
      actor: `Shariah Board (${claim.shariahSignature.signerPrincipal.toText().slice(0, 10)}…)`,
      action: claim.status === ClaimStatus.Rejected ? "Rejected by Shariah Board" : "Approved by Shariah Board — claim finalised",
      notes: claim.shariahSignature.notes || void 0
    });
  }
  return items.sort((a, b) => Number(b.timestamp - a.timestamp));
}
function ClaimDetailModal({
  claim,
  waqf,
  relatedAppeal,
  open,
  onClose,
  onAppeal
}) {
  if (!claim) return null;
  const statusCfg = CLAIM_STATUS_CONFIG[claim.status] ?? CLAIM_STATUS_CONFIG[ClaimStatus.Submitted];
  const adminSigned = !!claim.adminSignature;
  const shariahSigned = !!claim.shariahSignature;
  const auditTrail = buildAuditTrail(claim);
  const canAppeal = isEligibleForAppeal(claim);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-lg max-h-[90vh] overflow-y-auto",
      "aria-describedby": "claim-detail-desc",
      "data-ocid": "claim-detail-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display flex items-center gap-2 text-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-5 w-5 text-primary" }),
            "Claim Details"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { id: "claim-detail-desc", className: "text-xs text-muted-foreground", children: [
            "Claim #",
            claim.id.toString(),
            " — full record including signatures and audit trail."
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 mt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 rounded-lg bg-muted/30 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Amount" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl text-foreground", children: formatCurrency(claim.amount, claim.currency) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: `${statusCfg.className} text-sm px-3 py-1`, children: statusCfg.label })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Waqf" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mt-0.5 line-clamp-2", children: (waqf == null ? void 0 : waqf.name) ?? `Waqf #${claim.waqfId.toString()}` })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Submitted" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mt-0.5", children: formatDate(claim.submissionDate) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Currency" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "mt-0.5 text-xs font-mono", children: claim.currency })
            ] }),
            claim.disbursementId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Disbursement ID" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-medium text-foreground mt-0.5", children: [
                "#",
                claim.disbursementId.toString()
              ] })
            ] })
          ] }),
          claim.rejectionNotes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-destructive/30 bg-destructive/5 p-3 flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-4 w-4 text-destructive shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-destructive mb-0.5", children: "Rejection Reason" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground", children: claim.rejectionNotes })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h4", { className: "text-sm font-display font-bold text-foreground mb-3 flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-4 w-4 text-primary" }),
              "Signature Progress"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `rounded-lg border p-3 ${adminSigned ? "border-primary/30 bg-primary/5" : "border-border bg-muted/20"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-4 w-4 text-muted-foreground" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: "Admin Review" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-xs bg-yellow-500/10 text-yellow-700 border-yellow-400/30", children: "Step 1" })
                      ] }),
                      adminSigned ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-muted-foreground" })
                    ] }),
                    claim.adminSignature ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground space-y-0.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                        "Signed by:",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-foreground", children: [
                          claim.adminSignature.signerPrincipal.toText().slice(0, 20),
                          "…"
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                        "On: ",
                        formatDate(claim.adminSignature.timestamp)
                      ] }),
                      claim.adminSignature.notes && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "italic", children: [
                        '"',
                        claim.adminSignature.notes,
                        '"'
                      ] })
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Awaiting admin review…" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `rounded-lg border p-3 ${shariahSigned ? "border-primary/30 bg-primary/5" : "border-border bg-muted/20"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { className: "h-4 w-4 text-muted-foreground" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: "Shariah Board Review" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-xs bg-blue-500/10 text-blue-700 border-blue-400/30", children: "Step 2" })
                      ] }),
                      shariahSigned ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-muted-foreground" })
                    ] }),
                    claim.shariahSignature ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground space-y-0.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                        "Signed by:",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-foreground", children: [
                          claim.shariahSignature.signerPrincipal.toText().slice(0, 20),
                          "…"
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                        "On: ",
                        formatDate(claim.shariahSignature.timestamp)
                      ] }),
                      claim.shariahSignature.notes && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "italic", children: [
                        '"',
                        claim.shariahSignature.notes,
                        '"'
                      ] })
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: adminSigned ? "Awaiting Shariah Board review…" : "Unlocks after Admin approval." })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              SignerProgress,
              {
                adminSigned,
                shariahSigned
              }
            ) })
          ] }),
          relatedAppeal && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-yellow-400/30 bg-yellow-500/5 p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-yellow-700 mb-1 flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-3.5 w-3.5" }),
                "Appeal Filed — ",
                relatedAppeal.status
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-foreground", children: [
                GROUNDS_LABELS[relatedAppeal.grounds],
                ":",
                " ",
                relatedAppeal.caseDescription
              ] }),
              relatedAppeal.decisionNotes && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1 italic", children: [
                '"',
                relatedAppeal.decisionNotes,
                '"'
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h4", { className: "text-sm font-display font-bold text-foreground mb-3 flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4 text-primary" }),
              "Audit Trail"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: auditTrail.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex gap-3 text-xs",
                "data-ocid": "audit-trail-item",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-primary mt-1 shrink-0" }),
                    idx < auditTrail.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px flex-1 bg-border mt-1" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-3 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: item.action }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mt-0.5", children: [
                      item.actor,
                      " · ",
                      formatDate(item.timestamp)
                    ] }),
                    item.notes && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground italic mt-0.5", children: [
                      '"',
                      item.notes,
                      '"'
                    ] })
                  ] })
                ]
              },
              `${item.timestamp.toString()}-${item.actor}`
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                className: "flex-1",
                onClick: onClose,
                "data-ocid": "claim-detail-close-btn",
                children: "Close"
              }
            ),
            canAppeal && !relatedAppeal && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "default",
                className: "flex-1 bg-destructive hover:bg-destructive/90 text-destructive-foreground",
                onClick: () => {
                  onClose();
                  onAppeal(claim);
                },
                "data-ocid": "claim-detail-appeal-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-4 w-4 mr-2" }),
                  "File Appeal"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
const CURRENCY_OPTIONS = [
  { value: Currency.NGN, label: "NGN — Nigerian Naira", symbol: "₦" },
  { value: Currency.USD, label: "USD — US Dollar", symbol: "$" },
  { value: Currency.GBP, label: "GBP — British Pound", symbol: "£" },
  { value: Currency.EUR, label: "EUR — Euro", symbol: "€" }
];
function SubmitClaimModal({ open, onClose }) {
  var _a;
  const createClaim = useCreateClaim();
  const { data: backendWaqfs } = useMyWaqfs();
  const waqfs = backendWaqfs && backendWaqfs.length > 0 ? backendWaqfs : generateSampleWaqfs().slice(0, 4);
  const [waqfId, setWaqfId] = reactExports.useState("");
  const [amount, setAmount] = reactExports.useState("");
  const [currency, setCurrency] = reactExports.useState(Currency.NGN);
  const [errors, setErrors] = reactExports.useState({});
  const selectedSymbol = ((_a = CURRENCY_OPTIONS.find((c) => c.value === currency)) == null ? void 0 : _a.symbol) ?? "₦";
  function validate() {
    const errs = {};
    if (!waqfId) errs.waqfId = "Please select a waqf.";
    const amt = Number.parseFloat(amount);
    if (!amount || Number.isNaN(amt) || amt <= 0)
      errs.amount = "Enter a valid positive amount.";
    return errs;
  }
  async function handleSubmit(e) {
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
        currency
      });
      ue.success("Claim submitted successfully", {
        description: "Your claim has been submitted and will be reviewed by the Admin, then the Shariah Board."
      });
      handleClose();
    } catch {
      ue.error("Failed to submit claim", {
        description: "Please try again or contact your waqf administrator."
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
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && handleClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-md",
      "aria-describedby": "submit-claim-desc",
      "data-ocid": "submit-claim-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display flex items-center gap-2 text-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-5 w-5 text-primary" }),
            "Submit New Claim"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              id: "submit-claim-desc",
              className: "text-xs text-muted-foreground mt-1",
              children: "Claims follow a sequential 2-signature approval: Admin first, then Shariah Board."
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, noValidate: true, className: "space-y-5 mt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "claim-waqf", className: "text-sm font-medium", children: [
              "Waqf ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: waqfId,
                onValueChange: (v) => {
                  setWaqfId(v);
                  setErrors((e) => ({ ...e, waqfId: "" }));
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      id: "claim-waqf",
                      className: errors.waqfId ? "border-destructive" : "",
                      "data-ocid": "claim-waqf-select",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select a waqf…" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: waqfs.map((w) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: w.id.toString(), children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: w.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1.5 text-muted-foreground text-xs", children: [
                      "(",
                      w.waqfType,
                      ")"
                    ] })
                  ] }, w.id.toString())) })
                ]
              }
            ),
            errors.waqfId && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.waqfId })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 col-span-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "claim-amount", className: "text-sm font-medium", children: [
                "Amount ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-mono", children: selectedSymbol }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "claim-amount",
                    type: "number",
                    min: "1",
                    step: "1",
                    placeholder: "0",
                    value: amount,
                    onChange: (e) => {
                      setAmount(e.target.value);
                      setErrors((err) => ({ ...err, amount: "" }));
                    },
                    className: `pl-7 ${errors.amount ? "border-destructive" : ""}`,
                    "data-ocid": "claim-amount-input"
                  }
                )
              ] }),
              errors.amount && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.amount })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 col-span-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "claim-currency", className: "text-sm font-medium", children: "Currency" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: currency,
                  onValueChange: (v) => setCurrency(v),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        id: "claim-currency",
                        "data-ocid": "claim-currency-select",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: CURRENCY_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: opt.value, children: opt.value }, opt.value)) })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs text-muted-foreground leading-relaxed", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Sequential approval process:" }),
            " ",
            "Admin reviews first. Upon approval, Shariah Board performs final review. Both signatures are required before disbursement."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                className: "flex-1",
                onClick: handleClose,
                "data-ocid": "claim-cancel-btn",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                className: "flex-1 bg-primary hover:bg-primary/90",
                disabled: createClaim.isPending,
                "data-ocid": "claim-submit-btn",
                children: createClaim.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }),
                  "Submitting…"
                ] }) : "Submit Claim"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
const STATUS_FILTERS = [
  { value: "all", label: "All" },
  { value: ClaimStatus.Submitted, label: "Submitted" },
  { value: ClaimStatus.UnderReview, label: "Under Review" },
  { value: ClaimStatus.AdminApproved, label: "Admin Approved" },
  { value: ClaimStatus.ShariahReview, label: "Shariah Review" },
  { value: ClaimStatus.Approved, label: "Approved" },
  { value: ClaimStatus.Rejected, label: "Rejected" }
];
function StarOrnament() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 64 64",
      fill: "none",
      className: "w-16 h-16",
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
          "circle",
          {
            cx: "32",
            cy: "32",
            r: "4",
            fill: "currentColor",
            opacity: "0.1",
            className: "text-primary"
          }
        )
      ]
    }
  );
}
function ClaimsPage() {
  const { data: backendClaims, isLoading: claimsLoading } = useMyClaimsQuery();
  const { data: backendWaqfs, isLoading: waqfsLoading } = useMyWaqfs();
  const { data: backendAppeals } = useMyAppealsQuery();
  const [statusFilter, setStatusFilter] = reactExports.useState("all");
  const [submitOpen, setSubmitOpen] = reactExports.useState(false);
  const [detailClaim, setDetailClaim] = reactExports.useState(null);
  const [appealClaim, setAppealClaim] = reactExports.useState(null);
  const isLoading = claimsLoading || waqfsLoading;
  const allClaims = backendClaims && backendClaims.length > 0 ? backendClaims : generateSampleClaims();
  const allWaqfs = backendWaqfs && backendWaqfs.length > 0 ? backendWaqfs : generateSampleWaqfs();
  const waqfMap = reactExports.useMemo(
    () => new Map(allWaqfs.map((w) => [w.id.toString(), w])),
    [allWaqfs]
  );
  const appealMap = reactExports.useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    if (backendAppeals) {
      for (const a of backendAppeals) {
        m.set(a.claimId.toString(), a);
      }
    }
    return m;
  }, [backendAppeals]);
  const sorted = reactExports.useMemo(
    () => [...allClaims].sort(
      (a, b) => Number(b.submissionDate - a.submissionDate)
    ),
    [allClaims]
  );
  const filtered = reactExports.useMemo(() => {
    if (statusFilter === "all") return sorted;
    return sorted.filter((c) => c.status === statusFilter);
  }, [sorted, statusFilter]);
  const approvedCount = allClaims.filter(
    (c) => c.status === ClaimStatus.Approved
  ).length;
  const pendingCount = allClaims.filter(
    (c) => c.status === ClaimStatus.Submitted || c.status === ClaimStatus.UnderReview || c.status === ClaimStatus.AdminApproved || c.status === ClaimStatus.ShariahReview
  ).length;
  const rejectedCount = allClaims.filter(
    (c) => c.status === ClaimStatus.Rejected
  ).length;
  const detailWaqf = detailClaim ? waqfMap.get(detailClaim.waqfId.toString()) : void 0;
  const detailAppeal = detailClaim ? appealMap.get(detailClaim.id.toString()) ?? null : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "My Claims",
      subtitle: "Track your disbursement claims and their multi-signature approval status",
      actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          className: "bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5",
          onClick: () => setSubmitOpen(true),
          "data-ocid": "new-claim-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
            "New Claim"
          ]
        }
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-6 space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
            {
              label: "Approved Claims",
              value: approvedCount,
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-5 w-5" }),
              color: "text-primary",
              bg: "bg-primary/10",
              ocid: "stat-approved"
            },
            {
              label: "Pending Review",
              value: pendingCount,
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-5 w-5" }),
              color: "text-yellow-600",
              bg: "bg-yellow-500/10",
              ocid: "stat-pending"
            },
            {
              label: "Rejected",
              value: rejectedCount,
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-5 w-5" }),
              color: "text-destructive",
              bg: "bg-destructive/10",
              ocid: "stat-rejected"
            }
          ].map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 8 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: i * 0.08 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", "data-ocid": s.ocid, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `rounded-lg ${s.bg} p-2.5 ${s.color} shrink-0`,
                    children: s.icon
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-12 mb-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl font-bold text-foreground", children: s.value }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: s.label })
                ] })
              ] }) })
            },
            s.label
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 items-center", children: STATUS_FILTERS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setStatusFilter(opt.value),
              className: `px-3.5 py-1 rounded-full text-xs font-medium transition-smooth border ${statusFilter === opt.value ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"}`,
              "data-ocid": `filter-status-${String(opt.value)}`,
              children: opt.label
            },
            String(opt.value)
          )) }),
          !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "Showing",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: filtered.length }),
            " ",
            "claim",
            filtered.length !== 1 ? "s" : "",
            statusFilter !== "all" ? " (filtered)" : ""
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-display flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-4 w-4 text-primary" }),
              "Claim History"
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0 mt-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }, i)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center justify-center py-16 text-center",
                "data-ocid": "empty-claims",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(StarOrnament, {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground mt-2", children: "No claims found" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 mb-4", children: statusFilter !== "all" ? "Try selecting a different status filter." : "Submit your first claim to receive disbursements from your allocated waqfs." }),
                  statusFilter === "all" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      className: "bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5",
                      onClick: () => setSubmitOpen(true),
                      "data-ocid": "empty-new-claim-btn",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                        "Submit First Claim"
                      ]
                    }
                  )
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/40", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Waqf" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Amount" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Submitted" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Status" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Signatures" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Actions" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: filtered.map((claim) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                ClaimRow,
                {
                  claim,
                  waqf: waqfMap.get(claim.waqfId.toString()),
                  onViewDetail: setDetailClaim,
                  onAppeal: setAppealClaim
                },
                claim.id.toString()
              )) })
            ] }) }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-primary/20 bg-primary/5 p-4 flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-5 w-5 text-primary shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Multi-signature approval process" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed", children: [
                "All claims follow a sequential 2-signature process:",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Admin reviews first" }),
                ", and upon approval forwards to the ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Shariah Board" }),
                " for final review. Both signatures are required before disbursement is released. If rejected, you may file an appeal."
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-3 text-xs", children: [
            {
              label: "Submitted",
              className: "bg-muted text-muted-foreground border-border"
            },
            {
              label: "Under Review",
              className: "bg-yellow-500/10 text-yellow-700 border-yellow-400/30"
            },
            {
              label: "Admin Approved / Shariah Review",
              className: "bg-blue-500/10 text-blue-700 border-blue-400/30"
            },
            {
              label: "Approved",
              className: "bg-primary/10 text-primary border-primary/20"
            },
            {
              label: "Rejected",
              className: "bg-destructive/10 text-destructive border-destructive/20"
            }
          ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: `${item.className} font-normal`, children: item.label }, item.label)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SubmitClaimModal,
          {
            open: submitOpen,
            onClose: () => setSubmitOpen(false)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ClaimDetailModal,
          {
            claim: detailClaim,
            waqf: detailWaqf,
            relatedAppeal: detailAppeal,
            open: detailClaim !== null,
            onClose: () => setDetailClaim(null),
            onAppeal: (c) => {
              setDetailClaim(null);
              setAppealClaim(c);
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          AppealModal,
          {
            claim: appealClaim,
            open: appealClaim !== null,
            onClose: () => setAppealClaim(null)
          }
        )
      ]
    }
  );
}
export {
  ClaimsPage as default
};
