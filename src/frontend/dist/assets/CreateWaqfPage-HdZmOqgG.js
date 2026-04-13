import { r as reactExports, e as WaqfType, j as jsxRuntimeExports, f as cn, b as ue, I as InstrumentType, P as PaymentMethod, g as PaymentStatus, C as Currency, a as useNavigate } from "./index-NLdnOD_h.js";
import { C as Card, b as CardHeader, a as CardContent } from "./card-qKIuzWMM.js";
import { a as ChevronRight, C as CreditCard, c as Building2, B as BookOpen, L as Layout } from "./Layout-Bty2-QRa.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BndN302w.js";
import { I as Input } from "./input-BIbW73hK.js";
import { L as Label } from "./label-BC6NFawe.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DyCn8EmA.js";
import { S as Separator } from "./separator-Du7EKTTi.js";
import { T as Textarea } from "./textarea-DN6e-g49.js";
import { u as useAllCauses } from "./useCauses-CcHQvGxf.js";
import { d as useCreateWaqf, c as useAddContribution, e as useUpdateContributionPaymentStatus, f as useSubmitWaqf } from "./useWaqfs-mm6f_p4O.js";
import { a as generateSampleCauses } from "./sampleData-Dwlfrh5p.js";
import { C as Check } from "./index-CslqWXfd.js";
import { C as ChevronLeft } from "./chevron-left-BaSwYCZr.js";
import { L as LoaderCircle } from "./loader-circle-C5j-HC5B.js";
import { c as createLucideIcon } from "./x-BokeXKHc.js";
import { I as Info } from "./info-Cx8x4nTK.js";
import { T as Trash2 } from "./trash-2-BgXXx54b.js";
import { P as Plus } from "./plus-DqNxdILy.js";
import { U as User } from "./user-D4RUTJhY.js";
import { G as Globe } from "./globe-0xsRhPh2.js";
import { U as Upload } from "./upload-B7SZYnjn.js";
import { C as Clock } from "./clock-Ce7VK6Hr.js";
import { U as Users } from "./users-8E-gWJyb.js";
import { H as House } from "./house-Q96qfSv8.js";
import { B as Briefcase } from "./briefcase-CZ77Rh2B.js";
import { T as Target } from "./target-BnbLDlFi.js";
import { C as CircleCheckBig } from "./circle-check-big-DEMeMKkC.js";
import { C as Calendar } from "./calendar-DnrIl2i_.js";
import "./index-C18hCNjy.js";
import "./index-C315ZKXR.js";
import "./index-DyAPvYuF.js";
import "./index-DfaodXJo.js";
import "./chevron-up-DNiBIG-X.js";
import "./useMutation-Cu0zlA2H.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8", key: "18ogeb" }]
];
const Infinity = createLucideIcon("infinity", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode);
const STEPS = [
  { id: 1, label: "Define Waqf", sublabel: "Details & Cause" },
  { id: 2, label: "Beneficiaries", sublabel: "Allocations" },
  { id: 3, label: "Contribution & Payment", sublabel: "Funding" },
  { id: 4, label: "Review & Submit", sublabel: "Confirm" }
];
const CURRENCIES = Object.values(Currency);
function generateRef() {
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  const rand = Math.floor(Math.random() * 9e5) + 1e5;
  return `WQF-${year}-${rand}`;
}
function generateTxnId() {
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  const rand = Math.floor(Math.random() * 9e4) + 1e4;
  return `TXN-${year}-${rand.toString().padStart(5, "0")}`;
}
const WAQF_TYPE_OPTIONS = [
  {
    type: WaqfType.Personal,
    label: "Personal",
    description: "Personal endowment established in your own name or on behalf of an individual",
    Icon: User
  },
  {
    type: WaqfType.Business,
    label: "Business",
    description: "Establish waqf endowment for your business or company",
    Icon: Briefcase
  },
  {
    type: WaqfType.Family,
    label: "Family",
    description: "Hereditary endowment with succession notes",
    Icon: House
  },
  {
    type: WaqfType.Joint,
    label: "Joint",
    description: "Shared endowment with multiple co-founders",
    Icon: Users
  }
];
function WaqfTypeSelector({ selected, onChange }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm font-medium", children: [
      "Waqf Type ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 grid grid-cols-2 sm:grid-cols-4 gap-3", children: WAQF_TYPE_OPTIONS.map(({ type, label, description, Icon }) => {
      const isSelected = selected === type;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => onChange(type),
          "data-ocid": `waqf-type-${type.toLowerCase()}`,
          className: cn(
            "relative rounded-xl border-2 p-4 text-left transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            isSelected ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/40"
          ),
          children: [
            isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3 text-accent-foreground font-bold" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Icon,
              {
                className: cn(
                  "h-6 w-6 mb-2",
                  isSelected ? "text-primary" : "text-muted-foreground"
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: cn(
                  "text-sm font-semibold",
                  isSelected ? "text-primary" : "text-foreground"
                ),
                children: label
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-snug mt-0.5", children: description })
          ]
        },
        type
      );
    }) })
  ] });
}
let _coFounderCounter = 0;
function newCoFounder() {
  _coFounderCounter += 1;
  return { _rowId: `cf-${_coFounderCounter}`, name: "", role: "" };
}
function CoFounderList({ coFounders, onChange }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: "Co-Founders" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground -mt-1", children: "Add co-founders who will share stewardship of this waqf." }),
    coFounders.map((cf, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-[1fr_1fr_32px] gap-2 items-end",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            idx === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground mb-1 block", children: "Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Full name",
                value: cf.name,
                onChange: (e) => onChange(
                  coFounders.map(
                    (c) => c._rowId === cf._rowId ? { ...c, name: e.target.value } : c
                  )
                ),
                "data-ocid": "cofounder-name-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            idx === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground mb-1 block", children: "Role" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "e.g. Trustee, Waqif",
                value: cf.role,
                onChange: (e) => onChange(
                  coFounders.map(
                    (c) => c._rowId === cf._rowId ? { ...c, role: e.target.value } : c
                  )
                ),
                "data-ocid": "cofounder-role-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onChange(coFounders.filter((c) => c._rowId !== cf._rowId)),
              className: "h-10 flex items-center justify-center text-destructive/60 hover:text-destructive transition-smooth rounded",
              "aria-label": "Remove co-founder",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
            }
          )
        ]
      },
      cf._rowId
    )),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        type: "button",
        variant: "outline",
        size: "sm",
        onClick: () => onChange([...coFounders, newCoFounder()]),
        className: "gap-1.5",
        "data-ocid": "add-cofounder-btn",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" }),
          "Add Co-Founder"
        ]
      }
    )
  ] });
}
const CAUSE_CATEGORY_LABELS = {
  Education: "Education",
  Healthcare: "Healthcare",
  SMEFinancing: "SME Financing",
  Other: "Other"
};
function CauseInfoModal({ cause, open, onClose }) {
  if (!cause) return null;
  const categoryKey = typeof cause.category === "object" ? Object.keys(cause.category)[0] : String(cause.category);
  const categoryLabel = CAUSE_CATEGORY_LABELS[categoryKey] ?? categoryKey;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md w-full", "data-ocid": "cause-info-modal", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "flex items-center gap-2 font-display text-base", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-primary flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: cause.name })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 mt-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "text-xs border-primary/40 text-primary bg-primary/5",
            children: categoryLabel
          }
        ),
        cause.status === "Approved" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "outline",
            className: "text-xs border-primary/30 text-primary bg-primary/5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-2.5 w-2.5 mr-1" }),
              "Shariah Approved"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-primary/15 bg-primary/5 px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: cause.description }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 text-sm", children: [
        cause.fundingTarget && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/50 px-3 py-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "h-3 w-3 text-accent" }),
            "Funding Target"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground font-mono", children: Number(cause.fundingTarget).toLocaleString() })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/50 px-3 py-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-3 w-3 text-primary" }),
            "Impact Metric"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-xs leading-snug", children: cause.impactMetricsLabel })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/50 px-3 py-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3 w-3 text-muted-foreground" }),
            "Created"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-xs", children: new Date(
            Number(cause.createdAt) / 1e6
          ).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric"
          }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          className: "w-full",
          onClick: onClose,
          "data-ocid": "cause-info-close-btn",
          children: "Close"
        }
      )
    ] })
  ] }) });
}
function StepDetails({ data, onChange, causes, errors }) {
  const [infoCause, setInfoCause] = reactExports.useState(null);
  function setField(key, value) {
    onChange({ ...data, [key]: value });
  }
  function addCauseAllocation(causeId) {
    if (data.causeAllocations.find((ca) => ca.causeId === causeId)) return;
    onChange({
      ...data,
      causeAllocations: [
        ...data.causeAllocations,
        { causeId, percentage: BigInt(0) }
      ]
    });
  }
  function updateAllocationPct(causeId, pct) {
    onChange({
      ...data,
      causeAllocations: data.causeAllocations.map(
        (ca) => ca.causeId === causeId ? {
          ...ca,
          percentage: BigInt(
            Math.max(0, Math.min(100, Number.parseInt(pct) || 0))
          )
        } : ca
      )
    });
  }
  function removeCause(causeId) {
    onChange({
      ...data,
      causeAllocations: data.causeAllocations.filter(
        (ca) => ca.causeId !== causeId
      )
    });
  }
  const totalPct = data.causeAllocations.reduce(
    (sum, ca) => sum + Number(ca.percentage),
    0
  );
  const approvedCauses = causes.filter((c) => c.status === "Approved");
  const availableCauses = approvedCauses.filter(
    (c) => !data.causeAllocations.find((ca) => ca.causeId === c.id)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      WaqfTypeSelector,
      {
        selected: data.waqfType,
        onChange: (t) => setField("waqfType", t)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 w-fit rounded-full border border-primary/40 bg-primary/8 px-4 py-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-3.5 w-3.5 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Infinity, { className: "h-4 w-4 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-primary font-display", children: "Perpetual Endowment" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed max-w-prose", children: "Waqf is permanent and irrevocable once created. It cannot be revoked or dissolved after submission." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "waqf-name", className: "text-sm font-medium", children: [
        "Waqf Name ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "waqf-name",
          placeholder: "e.g. Al-Noor Education Waqf",
          value: data.name,
          onChange: (e) => setField("name", e.target.value),
          className: "mt-1",
          "data-ocid": "waqf-name-input"
        }
      ),
      errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1", children: errors.name })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "waqf-desc", className: "text-sm font-medium", children: [
        "Description ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          id: "waqf-desc",
          placeholder: "Describe the purpose and impact of this waqf…",
          value: data.description,
          onChange: (e) => setField("description", e.target.value),
          className: "mt-1 min-h-[80px]",
          "data-ocid": "waqf-desc-input"
        }
      ),
      errors.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1", children: errors.description })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "corpus-amount", className: "text-sm font-medium", children: [
          "Corpus Amount ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "corpus-amount",
            type: "number",
            min: "1",
            placeholder: "500000",
            value: data.corpusAmount,
            onChange: (e) => setField("corpusAmount", e.target.value),
            className: "mt-1 font-mono",
            "data-ocid": "corpus-amount-input"
          }
        ),
        errors.corpusAmount && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1", children: errors.corpusAmount })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "waqf-currency", className: "text-sm font-medium", children: "Currency" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: data.currency,
            onValueChange: (v) => setField("currency", v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  id: "waqf-currency",
                  className: "mt-1",
                  "data-ocid": "currency-select",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: CURRENCIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: c }, c)) })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: "Cause Allocations" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 mb-2", children: "Select Shariah-approved causes and assign percentage allocations (must total 100%)." }),
      data.causeAllocations.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 mb-2", children: [
        data.causeAllocations.map((ca) => {
          const cause = causes.find((c) => c.id === ca.causeId);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 rounded-md bg-muted/40 px-3 py-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-sm truncate min-w-0", children: (cause == null ? void 0 : cause.name) ?? ca.causeId.toString() }),
                cause && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setInfoCause(cause),
                    className: "shrink-0 flex items-center justify-center h-7 w-7 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth",
                    "aria-label": `View details for ${cause.name}`,
                    "data-ocid": "cause-info-btn",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "h-3.5 w-3.5" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "number",
                    min: "0",
                    max: "100",
                    value: ca.percentage.toString(),
                    onChange: (e) => updateAllocationPct(ca.causeId, e.target.value),
                    className: "w-20 text-center font-mono shrink-0",
                    "data-ocid": "cause-pct-input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "%" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => removeCause(ca.causeId),
                    className: "text-destructive/70 hover:text-destructive transition-smooth p-1 rounded",
                    "aria-label": "Remove cause",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                  }
                )
              ]
            },
            ca.causeId.toString()
          );
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `text-xs font-mono font-semibold ${totalPct === 100 ? "text-primary" : "text-destructive"}`,
            children: [
              "Total: ",
              totalPct,
              "% ",
              totalPct !== 100 && "(must equal 100%)"
            ]
          }
        )
      ] }),
      availableCauses.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { onValueChange: (v) => addCauseAllocation(BigInt(v)), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SelectTrigger,
          {
            className: "border-dashed",
            "data-ocid": "add-cause-select",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Add cause…" })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: availableCauses.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c.id.toString(), children: c.name }, c.id.toString())) })
      ] }),
      errors.causeAllocations && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1", children: errors.causeAllocations })
    ] }),
    data.waqfType === WaqfType.Family && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Label,
        {
          htmlFor: "succession-notes",
          className: "text-sm font-semibold text-primary",
          children: "Succession Notes"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Describe how this waqf should pass through your family lineage." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          id: "succession-notes",
          placeholder: "Describe succession order, e.g. First to children, then to grandchildren…",
          value: data.successionNotes,
          onChange: (e) => setField("successionNotes", e.target.value),
          className: "min-h-[100px] bg-background",
          "data-ocid": "succession-notes-input"
        }
      )
    ] }),
    data.waqfType === WaqfType.Joint && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-accent/30 bg-accent/5 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      CoFounderList,
      {
        coFounders: data.coFounders,
        onChange: (list) => setField("coFounders", list)
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CauseInfoModal,
      {
        cause: infoCause,
        open: infoCause !== null,
        onClose: () => setInfoCause(null)
      }
    )
  ] });
}
const CATEGORY_PRESETS = [
  "Poor People",
  "Orphans",
  "Students in Need",
  "Widows",
  "Disabled Individuals",
  "Refugees",
  "Mosques",
  "Dawah",
  "Madrasha",
  "SME Financing"
];
let _rowCounter = 0;
function newNamedRow() {
  _rowCounter += 1;
  return {
    type: "named",
    _rowId: `row-${_rowCounter}`,
    name: "",
    relationship: "",
    allocationPct: 0
  };
}
function newCategoryRow() {
  _rowCounter += 1;
  return {
    type: "category",
    _rowId: `row-${_rowCounter}`,
    categoryName: "",
    allocationPercent: 0
  };
}
function StepBeneficiaries({ entries, onChange, error }) {
  const [addMode, setAddMode] = reactExports.useState("named");
  function addRow() {
    onChange([
      ...entries,
      addMode === "named" ? newNamedRow() : newCategoryRow()
    ]);
  }
  function removeRow(rowId) {
    onChange(entries.filter((e) => e._rowId !== rowId));
  }
  function updateNamed(rowId, field, val) {
    onChange(
      entries.map((e) => {
        if (e._rowId !== rowId || e.type !== "named") return e;
        if (field === "allocationPct") {
          return {
            ...e,
            allocationPct: Math.max(
              0,
              Math.min(100, Number.parseInt(val) || 0)
            )
          };
        }
        return { ...e, [field]: val };
      })
    );
  }
  function updateCategory(rowId, field, val) {
    onChange(
      entries.map((e) => {
        if (e._rowId !== rowId || e.type !== "category") return e;
        if (field === "allocationPercent") {
          return {
            ...e,
            allocationPercent: Math.max(
              0,
              Math.min(100, Number.parseInt(val) || 0)
            )
          };
        }
        return { ...e, categoryName: val };
      })
    );
  }
  const totalPct = entries.reduce((sum, e) => {
    if (e.type === "named") return sum + e.allocationPct;
    return sum + e.allocationPercent;
  }, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Add named individuals or general beneficiary categories. Total allocations must equal 100%." }),
    entries.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: entries.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "rounded-lg border border-border bg-muted/20 p-3",
        children: entry.type === "named" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_1fr_64px_32px] gap-2 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Full name",
                value: entry.name,
                onChange: (e) => updateNamed(entry._rowId, "name", e.target.value),
                "data-ocid": "beneficiary-name-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Relationship" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "e.g. Son, Spouse",
                value: entry.relationship,
                onChange: (e) => updateNamed(
                  entry._rowId,
                  "relationship",
                  e.target.value
                ),
                "data-ocid": "beneficiary-rel-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "%" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                min: "0",
                max: "100",
                value: entry.allocationPct.toString(),
                onChange: (e) => updateNamed(
                  entry._rowId,
                  "allocationPct",
                  e.target.value
                ),
                className: "font-mono text-center",
                "data-ocid": "beneficiary-pct-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1 pt-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "secondary",
                className: "text-[9px] px-1.5 py-0",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-2.5 w-2.5 mr-0.5" }),
                  "Individual"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => removeRow(entry._rowId),
                className: "text-destructive/60 hover:text-destructive transition-smooth rounded p-0.5",
                "aria-label": "Remove beneficiary",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
              }
            )
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_64px_32px] gap-2 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Category" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: entry.categoryName,
                onValueChange: (v) => updateCategory(entry._rowId, "categoryName", v),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "beneficiary-category-select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select or type…" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: CATEGORY_PRESETS.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: p, children: p }, p)) })
                ]
              }
            ),
            !CATEGORY_PRESETS.includes(entry.categoryName) && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                className: "mt-1 text-xs",
                placeholder: "Custom category name",
                value: entry.categoryName,
                onChange: (e) => updateCategory(
                  entry._rowId,
                  "categoryName",
                  e.target.value
                ),
                "data-ocid": "beneficiary-category-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "%" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                min: "0",
                max: "100",
                value: entry.allocationPercent.toString(),
                onChange: (e) => updateCategory(
                  entry._rowId,
                  "allocationPercent",
                  e.target.value
                ),
                className: "font-mono text-center",
                "data-ocid": "beneficiary-cat-pct-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1 pt-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "text-[9px] px-1.5 py-0 border-accent text-accent",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "h-2.5 w-2.5 mr-0.5" }),
                  "Category"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => removeRow(entry._rowId),
                className: "text-destructive/60 hover:text-destructive transition-smooth rounded p-0.5",
                "aria-label": "Remove category",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
              }
            )
          ] })
        ] })
      },
      entry._rowId
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex rounded-lg border border-border overflow-hidden text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setAddMode("named"),
            className: cn(
              "px-3 py-1.5 flex items-center gap-1.5 transition-smooth",
              addMode === "named" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
            ),
            "data-ocid": "add-named-tab",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-3 w-3" }),
              "Named Individual"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setAddMode("category"),
            className: cn(
              "px-3 py-1.5 flex items-center gap-1.5 transition-smooth",
              addMode === "category" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
            ),
            "data-ocid": "add-category-tab",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "h-3 w-3" }),
              "General Category"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "outline",
          size: "sm",
          onClick: addRow,
          className: "gap-1.5",
          "data-ocid": "add-beneficiary-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" }),
            "Add ",
            addMode === "named" ? "Named Beneficiary" : "Category"
          ]
        }
      ),
      entries.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "span",
        {
          className: `ml-auto text-xs font-mono font-semibold ${totalPct === 100 ? "text-primary" : "text-destructive"}`,
          children: [
            "Total: ",
            totalPct,
            "%"
          ]
        }
      )
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: error })
  ] });
}
const WAQF_REF = generateRef();
function StepContribution({ data, onChange, error }) {
  const [cardProcessing, setCardProcessing] = reactExports.useState(false);
  const [fileUploading, setFileUploading] = reactExports.useState(false);
  const [fileName, setFileName] = reactExports.useState("");
  const fileInputRef = reactExports.useRef(null);
  const [cardErrors, setCardErrors] = reactExports.useState({});
  function set(key, val) {
    onChange({ ...data, [key]: val });
  }
  function validateCardFields() {
    const errs = {};
    const digits = data.cardNumber.replace(/\s/g, "");
    if (!data.cardholderName || data.cardholderName.trim().length < 2) {
      errs.cardholderName = "Please enter the cardholder name";
    }
    if (digits.length !== 16) {
      errs.cardNumber = "Please enter a valid 16-digit card number";
    }
    const expiryMatch = data.cardExpiry.match(/^(\d{2})\/(\d{2})$/);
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
    if (data.cardCvv.replace(/\D/g, "").length !== 3) {
      errs.cardCvv = "Please enter a valid CVV (3 digits)";
    }
    setCardErrors(errs);
    return Object.keys(errs).length === 0;
  }
  function handleExpiryChange(val) {
    const stripped = val.replace(/[^0-9]/g, "").slice(0, 4);
    let formatted = stripped;
    if (stripped.length >= 3) {
      formatted = `${stripped.slice(0, 2)}/${stripped.slice(2)}`;
    } else if (stripped.length === 2 && data.cardExpiry.length === 1) {
      formatted = `${stripped}/`;
    }
    set("cardExpiry", formatted);
  }
  async function handleCardPay() {
    if (!validateCardFields()) return;
    setCardProcessing(true);
    await new Promise((r) => setTimeout(r, 2e3));
    setCardProcessing(false);
    onChange({ ...data, paymentStatus: "Completed" });
    ue.success("Payment confirmed!", {
      description: "Your card payment was processed successfully."
    });
  }
  function handleFileChange(e) {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    setFileUploading(true);
    setFileName(file.name);
    setTimeout(() => {
      setFileUploading(false);
      const fakeUrl = `https://storage.waqf-protocol.ic/uploads/${Date.now()}-${encodeURIComponent(file.name)}`;
      onChange({
        ...data,
        proofOfPaymentUrl: fakeUrl,
        paymentStatus: "Completed"
      });
      ue.success("Proof of payment uploaded successfully.");
    }, 1500);
  }
  function formatCardNumber(val) {
    return val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  }
  function clearCardError(field) {
    setCardErrors((prev) => ({ ...prev, [field]: void 0 }));
  }
  const isPaymentDone = data.paymentStatus === "Completed";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Complete your initial contribution to seed the waqf corpus. Payment must be confirmed before proceeding." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "init-amount", className: "text-sm font-medium", children: [
          "Initial Amount ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "init-amount",
            type: "number",
            min: "1",
            placeholder: "1000000",
            value: data.initAmount,
            onChange: (e) => set("initAmount", e.target.value),
            className: "mt-1 font-mono",
            "data-ocid": "init-amount-input",
            disabled: isPaymentDone
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "init-currency", className: "text-sm font-medium", children: "Currency" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: data.initCurrency,
            onValueChange: (v) => set("initCurrency", v),
            disabled: isPaymentDone,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  id: "init-currency",
                  className: "mt-1",
                  "data-ocid": "init-currency-select",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: CURRENCIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: c }, c)) })
            ]
          }
        )
      ] })
    ] }),
    !isPaymentDone && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm font-medium", children: [
        "Payment Method ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 grid grid-cols-2 gap-3", children: ["Card", "BankTransferLocal"].map(
        (method) => {
          const isBankSelected = method === "BankTransferLocal" && (data.paymentMethod === "BankTransferLocal" || data.paymentMethod === "BankTransferInternational");
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => set("paymentMethod", method),
              "data-ocid": `payment-method-${method.toLowerCase()}`,
              className: cn(
                "flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                data.paymentMethod === method || isBankSelected ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/40"
              ),
              children: [
                method === "Card" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CreditCard,
                  {
                    className: cn(
                      "h-5 w-5 shrink-0",
                      data.paymentMethod === "Card" ? "text-primary" : "text-muted-foreground"
                    )
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Building2,
                  {
                    className: cn(
                      "h-5 w-5 shrink-0",
                      isBankSelected ? "text-primary" : "text-muted-foreground"
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: cn(
                        "text-sm font-semibold",
                        data.paymentMethod === method || isBankSelected ? "text-primary" : "text-foreground"
                      ),
                      children: method === "Card" ? "Debit / Credit Card" : "Bank Transfer"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: method === "Card" ? "Visa, Mastercard, etc." : "Local (NGN) or International" })
                ] })
              ]
            },
            method
          );
        }
      ) })
    ] }),
    data.paymentMethod === "Card" && !isPaymentDone && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-muted/20 p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-4 w-4 text-primary" }),
        "Card Details"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs text-muted-foreground mb-1 block", children: [
          "Cardholder Name ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "As printed on card",
            value: data.cardholderName,
            onChange: (e) => {
              set("cardholderName", e.target.value);
              clearCardError("cardholderName");
            },
            className: cn(cardErrors.cardholderName && "border-destructive"),
            "data-ocid": "card-name-input"
          }
        ),
        cardErrors.cardholderName && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1", children: cardErrors.cardholderName })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs text-muted-foreground mb-1 block", children: [
          "Card Number ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "1234 5678 9012 3456",
            value: data.cardNumber,
            onChange: (e) => {
              set("cardNumber", formatCardNumber(e.target.value));
              clearCardError("cardNumber");
            },
            maxLength: 19,
            className: cn(
              "font-mono tracking-widest",
              cardErrors.cardNumber && "border-destructive"
            ),
            "data-ocid": "card-number-input"
          }
        ),
        cardErrors.cardNumber && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1", children: cardErrors.cardNumber })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs text-muted-foreground mb-1 block", children: [
            "Expiry (MM/YY) ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              placeholder: "MM/YY",
              value: data.cardExpiry,
              onChange: (e) => {
                handleExpiryChange(e.target.value);
                clearCardError("cardExpiry");
              },
              maxLength: 5,
              className: cn(
                "font-mono",
                cardErrors.cardExpiry && "border-destructive"
              ),
              "data-ocid": "card-expiry-input"
            }
          ),
          cardErrors.cardExpiry && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1", children: cardErrors.cardExpiry })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs text-muted-foreground mb-1 block", children: [
            "CVV ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              placeholder: "123",
              type: "password",
              value: data.cardCvv,
              onChange: (e) => {
                set("cardCvv", e.target.value.replace(/\D/g, "").slice(0, 3));
                clearCardError("cardCvv");
              },
              maxLength: 3,
              className: cn(
                "font-mono",
                cardErrors.cardCvv && "border-destructive"
              ),
              "data-ocid": "card-cvv-input"
            }
          ),
          cardErrors.cardCvv && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1", children: cardErrors.cardCvv })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          onClick: handleCardPay,
          disabled: cardProcessing,
          className: "w-full gap-2",
          "data-ocid": "card-pay-btn",
          children: cardProcessing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
            "Processing payment…"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-4 w-4" }),
            "Pay Now — ",
            data.initCurrency,
            " ",
            Number(data.initAmount || 0).toLocaleString()
          ] })
        }
      )
    ] }),
    (data.paymentMethod === "BankTransferLocal" || data.paymentMethod === "BankTransferInternational") && !isPaymentDone && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-muted/20 p-4 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex rounded-lg border border-border overflow-hidden text-xs w-fit", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => set("paymentMethod", "BankTransferLocal"),
            className: cn(
              "px-4 py-2 flex items-center gap-1.5 transition-smooth",
              data.paymentMethod === "BankTransferLocal" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
            ),
            "data-ocid": "bank-local-tab",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-3 w-3" }),
              "Local (NGN)"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => set("paymentMethod", "BankTransferInternational"),
            className: cn(
              "px-4 py-2 flex items-center gap-1.5 transition-smooth",
              data.paymentMethod === "BankTransferInternational" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
            ),
            "data-ocid": "bank-intl-tab",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "h-3 w-3" }),
              "International (USD/GBP/EUR)"
            ]
          }
        )
      ] }),
      data.paymentMethod === "BankTransferLocal" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-primary/20 bg-primary/5 p-4 space-y-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-primary text-xs uppercase tracking-wide mb-3", children: "NGN Bank Account Details" }),
        [
          ["Bank Name", "First Bank Nigeria"],
          ["Account Name", "Waqf Protocol Escrow"],
          ["Account Number", "3012345678"],
          ["Reference Code", WAQF_REF]
        ].map(([label, value]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-xs text-foreground", children: value })
        ] }, label)),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded p-2 mt-2", children: "⚠️ Always include your reference code in the transfer narration." })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-primary/20 bg-primary/5 p-4 space-y-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-primary text-xs uppercase tracking-wide mb-3", children: "International Bank Account Details" }),
        [
          ["Bank Name", "NatWest UK"],
          ["Account Name", "Waqf Protocol International"],
          ["IBAN", "GB29NWBK60161331926819"],
          ["SWIFT / BIC", "NWBKGB2L"],
          ["Reference Code", WAQF_REF]
        ].map(([label, value]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-xs text-foreground", children: value })
        ] }, label)),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded p-2 mt-2", children: "⚠️ Always include your reference code in the transfer narration." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm font-medium", children: [
          "Upload Proof of Payment",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 mb-2", children: "Attach a screenshot, PDF, or document confirming your transfer (JPG, PNG, PDF, Word)." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            ref: fileInputRef,
            type: "file",
            accept: ".pdf,.jpg,.jpeg,.png,.doc,.docx",
            onChange: handleFileChange,
            className: "hidden",
            "data-ocid": "proof-upload-input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: () => {
                var _a;
                return (_a = fileInputRef.current) == null ? void 0 : _a.click();
              },
              disabled: fileUploading,
              className: "gap-2 shrink-0",
              "data-ocid": "proof-upload-btn",
              children: fileUploading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }),
                "Uploading…"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-3.5 w-3.5" }),
                "Choose File"
              ] })
            }
          ),
          fileName && !fileUploading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5 text-primary shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground truncate max-w-[200px]", children: fileName })
          ] }),
          !fileName && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "No file chosen" })
        ] }),
        fileUploading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 rounded-full bg-muted h-1.5 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full bg-primary animate-pulse w-2/3 rounded-full" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: cn(
          "flex items-center gap-2 rounded-lg px-4 py-3 border text-sm font-semibold",
          isPaymentDone ? "bg-primary/10 border-primary/30 text-primary" : "bg-accent/10 border-accent/30 text-accent"
        ),
        "data-ocid": "payment-status-indicator",
        children: isPaymentDone ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }),
          "Payment Confirmed"
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4" }),
          "Awaiting Payment"
        ] })
      }
    ),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: error })
  ] });
}
const WAQF_TYPE_LABELS = {
  [WaqfType.Personal]: "Personal",
  [WaqfType.Business]: "Business",
  [WaqfType.Family]: "Family",
  [WaqfType.Joint]: "Joint"
};
const WAQF_TYPE_ICONS = {
  [WaqfType.Personal]: User,
  [WaqfType.Business]: Briefcase,
  [WaqfType.Family]: House,
  [WaqfType.Joint]: Users
};
function StepReview({ step1, entries, step3, causes }) {
  const TypeIcon = WAQF_TYPE_ICONS[step1.waqfType];
  const typeLabel = WAQF_TYPE_LABELS[step1.waqfType];
  const isPaymentDone = step3.paymentStatus === "Completed";
  const paymentMethodLabel = {
    Card: "Debit / Credit Card",
    BankTransferLocal: "Bank Transfer (Local NGN)",
    BankTransferInternational: "Bank Transfer (International)"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 rounded-xl bg-primary/8 border border-primary/20 px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TypeIcon, { className: "h-5 w-5 text-primary shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Waqf Type" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-primary", children: [
          typeLabel,
          " Waqf"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Infinity, { className: "h-3 w-3" }),
        "Perpetual Endowment"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/40 p-4 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-foreground", children: "Waqf Details" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium break-words min-w-0", children: step1.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Corpus" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-medium", children: [
          step1.currency,
          " ",
          Number(step1.corpusAmount).toLocaleString()
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Duration" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-primary", children: "Perpetual (No End Date)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Description" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground leading-snug break-words whitespace-pre-wrap min-w-0", children: step1.description })
      ] })
    ] }),
    step1.waqfType === WaqfType.Family && step1.successionNotes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-primary/5 border border-primary/15 p-4 space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h4", { className: "font-semibold text-foreground flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "h-4 w-4 text-primary" }),
        "Succession Notes"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap", children: step1.successionNotes })
    ] }),
    step1.waqfType === WaqfType.Joint && step1.coFounders.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-accent/5 border border-accent/20 p-4 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h4", { className: "font-semibold text-foreground flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-4 w-4 text-accent" }),
        "Co-Founders (",
        step1.coFounders.length,
        ")"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5", children: step1.coFounders.map((cf) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "li",
        {
          className: "flex items-start justify-between text-sm gap-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium break-words min-w-0", children: cf.name || "—" }),
            cf.role && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs shrink-0", children: cf.role })
          ]
        },
        cf._rowId
      )) })
    ] }),
    step1.causeAllocations.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/40 p-4 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-foreground", children: "Cause Allocations" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: step1.causeAllocations.map((ca) => {
        const cause = causes.find((c) => c.id === ca.causeId);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "secondary",
            className: "gap-1.5",
            children: [
              (cause == null ? void 0 : cause.name) ?? ca.causeId.toString(),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-accent", children: [
                ca.percentage.toString(),
                "%"
              ] })
            ]
          },
          ca.causeId.toString()
        );
      }) })
    ] }),
    entries.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/40 p-4 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-foreground", children: "Beneficiaries" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5", children: entries.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "li",
        {
          className: "flex items-center justify-between text-sm gap-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 min-w-0", children: [
              e.type === "named" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "secondary",
                  className: "text-[9px] px-1.5 py-0 shrink-0",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-2.5 w-2.5 mr-0.5" }),
                    "Individual"
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: "text-[9px] px-1.5 py-0 shrink-0 border-accent text-accent",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "h-2.5 w-2.5 mr-0.5" }),
                    "Category"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium break-words min-w-0", children: e.type === "named" ? e.name : e.categoryName }),
              e.type === "named" && e.relationship && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-xs shrink-0", children: [
                "· ",
                e.relationship
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-semibold text-primary shrink-0", children: [
              e.type === "named" ? e.allocationPct : e.allocationPercent,
              "%"
            ] })
          ]
        },
        e._rowId
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/40 p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-foreground", children: "Initial Contribution & Payment" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Amount" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-semibold text-primary", children: [
          step3.initCurrency,
          " ",
          Number(step3.initAmount || 0).toLocaleString()
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Method" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: paymentMethodLabel[step3.paymentMethod] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Payment Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: cn(
              "font-semibold flex items-center gap-1",
              isPaymentDone ? "text-primary" : "text-accent"
            ),
            children: isPaymentDone ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5" }),
              " Confirmed"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5" }),
              " Pending"
            ] })
          }
        )
      ] })
    ] })
  ] });
}
function CreateWaqfWizard({
  onSuccess,
  onCancel
}) {
  const [step, setStep] = reactExports.useState(1);
  const [step1, setStep1] = reactExports.useState({
    waqfType: WaqfType.Business,
    name: "",
    description: "",
    corpusAmount: "",
    currency: "NGN",
    causeAllocations: [],
    successionNotes: "",
    coFounders: []
  });
  const [step1Errors, setStep1Errors] = reactExports.useState({});
  const [entries, setEntries] = reactExports.useState([]);
  const [entriesError, setEntriesError] = reactExports.useState("");
  const [step3, setStep3] = reactExports.useState({
    initAmount: "",
    initCurrency: "NGN",
    paymentMethod: "Card",
    paymentStatus: "Pending",
    proofOfPaymentUrl: "",
    contributionId: null,
    cardholderName: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
    bankSubtype: "local"
  });
  const [step3Error, setStep3Error] = reactExports.useState("");
  const { data: causesData } = useAllCauses();
  const causes = causesData && causesData.length > 0 ? causesData : generateSampleCauses();
  const { mutateAsync: createWaqf, isPending } = useCreateWaqf();
  const { mutateAsync: addContribution } = useAddContribution();
  const { mutateAsync: updatePaymentStatus } = useUpdateContributionPaymentStatus();
  const { mutateAsync: submitWaqfForApproval } = useSubmitWaqf();
  function handleStep1Change(data) {
    setStep1(data);
    if (step3.paymentStatus !== "Completed") {
      setStep3((prev) => ({ ...prev, initCurrency: data.currency }));
    }
  }
  function validateStep1() {
    const errs = {};
    if (!step1.name.trim()) errs.name = "Waqf name is required.";
    if (!step1.description.trim())
      errs.description = "Description is required.";
    if (!step1.corpusAmount || Number(step1.corpusAmount) <= 0)
      errs.corpusAmount = "Enter a valid corpus amount.";
    if (step1.causeAllocations.length > 0) {
      const total = step1.causeAllocations.reduce(
        (sum, ca) => sum + Number(ca.percentage),
        0
      );
      if (total !== 100)
        errs.causeAllocations = `Cause allocation total must be 100% (currently ${total}%).`;
    }
    setStep1Errors(errs);
    return Object.keys(errs).length === 0;
  }
  function validateStep2() {
    if (entries.length === 0) {
      setEntriesError("Add at least one beneficiary or category.");
      return false;
    }
    const total = entries.reduce((sum, e) => {
      return sum + (e.type === "named" ? e.allocationPct : e.allocationPercent);
    }, 0);
    if (total !== 100) {
      setEntriesError(
        `Beneficiary allocations must total 100% (currently ${total}%).`
      );
      return false;
    }
    const invalid = entries.find((e) => {
      if (e.type === "named") return !e.name.trim();
      return !e.categoryName.trim();
    });
    if (invalid) {
      setEntriesError("All beneficiaries must have a name or category.");
      return false;
    }
    setEntriesError("");
    return true;
  }
  function validateStep3() {
    if (!step3.initAmount || Number(step3.initAmount) <= 0) {
      setStep3Error("Enter a valid initial contribution amount.");
      return false;
    }
    if (step3.paymentStatus !== "Completed") {
      setStep3Error("Please complete your payment before proceeding.");
      return false;
    }
    setStep3Error("");
    return true;
  }
  function handleNext() {
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    if (step === 3 && !validateStep3()) return;
    setStep((s) => s + 1);
  }
  function handleBack() {
    setStep((s) => Math.max(1, s - 1));
  }
  function toBeneficiaryEntries() {
    return entries.map((e) => {
      if (e.type === "named") {
        return {
          __kind__: "Named",
          Named: {
            name: e.name,
            relationship: e.relationship,
            allocationPct: BigInt(e.allocationPct)
          }
        };
      }
      const cat = {
        __kind__: "Category",
        Category: {
          categoryName: e.categoryName,
          allocationPercent: BigInt(e.allocationPercent),
          ...e.description ? { description: e.description } : {}
        }
      };
      return cat;
    });
  }
  async function handleSubmit() {
    if (step3.paymentStatus !== "Completed") {
      ue.error("Payment not confirmed", {
        description: "Please complete payment before submitting."
      });
      return;
    }
    try {
      const waqf = await createWaqf({
        name: step1.name,
        description: step1.description,
        corpusAmount: BigInt(Math.round(Number(step1.corpusAmount))),
        currency: step1.currency,
        instrumentType: InstrumentType.Murabaha,
        waqfType: step1.waqfType,
        successionNotes: step1.successionNotes ? step1.successionNotes : void 0,
        coFounders: step1.coFounders.map((cf) => `${cf.name}|${cf.role}`),
        causeAllocations: step1.causeAllocations,
        beneficiaryEntries: toBeneficiaryEntries()
      });
      const isCardPayment = step3.paymentMethod === "Card";
      const paymentMethodMap = {
        Card: PaymentMethod.Card,
        BankTransferLocal: PaymentMethod.BankTransferLocal,
        BankTransferInternational: PaymentMethod.BankTransferInternational
      };
      const contribution = await addContribution({
        waqfId: waqf.id,
        amount: BigInt(Math.round(Number(step3.initAmount))),
        currency: step3.initCurrency,
        instrumentType: InstrumentType.Murabaha,
        notes: "Initial corpus contribution",
        transactionId: generateTxnId(),
        paymentMethod: paymentMethodMap[step3.paymentMethod],
        paymentStatus: isCardPayment ? PaymentStatus.Completed : PaymentStatus.Pending,
        proofOfPaymentUrl: step3.proofOfPaymentUrl || void 0
      });
      if (isCardPayment) {
        await updatePaymentStatus({
          contributionId: contribution.id,
          status: PaymentStatus.Completed,
          proofUrl: void 0
        });
      } else if (step3.proofOfPaymentUrl) {
        await updatePaymentStatus({
          contributionId: contribution.id,
          status: PaymentStatus.Pending,
          proofUrl: step3.proofOfPaymentUrl
        });
      }
      if (isCardPayment) {
        try {
          await submitWaqfForApproval(waqf.id);
        } catch {
        }
      }
      ue.success(
        isCardPayment ? "Waqf created and activated!" : "Waqf created — pending payment confirmation",
        {
          description: isCardPayment ? `"${step1.name}" is now active and ready for yield generation.` : `"${step1.name}" will become active once Admin confirms your bank transfer.`
        }
      );
      onSuccess();
    } catch {
      ue.error("Failed to create waqf", {
        description: "Please try again or contact support."
      });
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0", children: STEPS.map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `h-9 w-9 rounded-full border-2 flex items-center justify-center text-sm font-bold transition-smooth ${step > s.id ? "bg-primary border-primary text-primary-foreground" : step === s.id ? "bg-primary/10 border-primary text-primary" : "bg-muted border-border text-muted-foreground"}`,
            children: step > s.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }) : s.id
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: `text-xs font-semibold leading-tight ${step >= s.id ? "text-foreground" : "text-muted-foreground"}`,
              children: s.label
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: s.sublabel })
        ] })
      ] }),
      idx < STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `flex-1 h-0.5 mx-1 mb-5 ${step > s.id ? "bg-primary" : "bg-border"}`
        }
      )
    ] }, s.id)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-[300px]", children: [
      step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        StepDetails,
        {
          data: step1,
          onChange: handleStep1Change,
          causes,
          errors: step1Errors
        }
      ),
      step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        StepBeneficiaries,
        {
          entries,
          onChange: setEntries,
          error: entriesError
        }
      ),
      step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        StepContribution,
        {
          data: step3,
          onChange: setStep3,
          waqfCurrency: step1.currency,
          error: step3Error
        }
      ),
      step === 4 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        StepReview,
        {
          step1,
          entries,
          step3,
          causes
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: step === 1 ? onCancel : handleBack,
          className: "gap-1.5",
          "data-ocid": "wizard-back-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" }),
            step === 1 ? "Cancel" : "Back"
          ]
        }
      ),
      step < 4 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          onClick: handleNext,
          disabled: step === 3 && step3.paymentStatus !== "Completed",
          className: "gap-1.5",
          "data-ocid": "wizard-next-btn",
          children: [
            "Next",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          onClick: handleSubmit,
          disabled: isPending || step3.paymentStatus !== "Completed",
          className: "gap-1.5",
          "data-ocid": "wizard-submit-btn",
          children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
            "Creating…"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }),
            "Create Waqf"
          ] })
        }
      )
    ] })
  ] });
}
function CreateWaqfPage() {
  const navigate = useNavigate();
  function handleSuccess() {
    navigate({ to: "/donor/waqfs" });
  }
  function handleCancel() {
    navigate({ to: "/donor/waqfs" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Create Waqf",
      subtitle: "Establish a Shariah-compliant programmable endowment",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 max-w-3xl mx-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 rounded-xl overflow-hidden border border-primary/20 bg-gradient-to-br from-primary/5 via-card to-accent/5 relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pt-5 pb-4 relative z-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-heading text-xl font-bold text-foreground", children: "Waqf Creation Wizard" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
              "Guide yourself through four simple steps to establish your perpetual waqf. Once payment is confirmed, your waqf is",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-primary", children: "immediately Active" }),
              " ",
              "and ready for yield generation — no waiting period required."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-5 pointer-events-none",
              "aria-hidden": "true",
              style: {
                backgroundImage: `url('/assets/images/geometric-pattern.png')`,
                backgroundSize: "cover"
              }
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "create-waqf-wizard", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            CreateWaqfWizard,
            {
              onSuccess: handleSuccess,
              onCancel: handleCancel
            }
          ) })
        ] })
      ] })
    }
  );
}
export {
  CreateWaqfPage as default
};
