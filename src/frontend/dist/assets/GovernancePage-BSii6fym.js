import { W as WaqfStatus, i as CauseStatus, r as reactExports, C as Currency, A as ActionType, j as jsxRuntimeExports, f as cn } from "./index-NLdnOD_h.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-qKIuzWMM.js";
import { L as Layout, d as Scale, c as Building2, B as BookOpen } from "./Layout-Bty2-QRa.js";
import { S as StatusBadge } from "./StatusBadge-BgRTK3xg.js";
import { A as ApprovalReviewModal } from "./ApprovalReviewModal-B2auPeRx.js";
import { A as AuditLogTable } from "./AuditLogTable-CEaaBiwG.js";
import { a as useAuditLog } from "./useAuditLog-DoZIcH4z.js";
import { u as useAllCauses } from "./useCauses-CcHQvGxf.js";
import { h as usePendingApprovals, g as useAllWaqfs } from "./useWaqfs-mm6f_p4O.js";
import { g as generateSampleWaqfs, a as generateSampleCauses, d as generateSampleAuditEntries } from "./sampleData-Dwlfrh5p.js";
import { C as Coins } from "./coins-DGrsjbUW.js";
import { L as Layers } from "./layers-tlohxaZL.js";
import { C as CircleCheck } from "./circle-check-Cp1A7dip.js";
import { C as Clock } from "./clock-Ce7VK6Hr.js";
import "./x-BokeXKHc.js";
import "./badge-BKUnmdFS.js";
import "./button-BAs3XvyD.js";
import "./index-C18hCNjy.js";
import "./index-CslqWXfd.js";
import "./index-DyAPvYuF.js";
import "./dialog-BndN302w.js";
import "./index-C315ZKXR.js";
import "./label-BC6NFawe.js";
import "./separator-Du7EKTTi.js";
import "./textarea-DN6e-g49.js";
import "./loader-circle-C5j-HC5B.js";
import "./circle-x-CvBaRe9y.js";
import "./chevron-up-DNiBIG-X.js";
import "./useMutation-Cu0zlA2H.js";
const CURRENCY_SYMBOLS = {
  [Currency.NGN]: "₦",
  [Currency.USD]: "$",
  [Currency.GBP]: "£",
  [Currency.EUR]: "€"
};
function formatCorpus(amount, currency) {
  const sym = CURRENCY_SYMBOLS[currency];
  if (amount >= 1e9)
    return `${sym}${(amount / 1e9).toFixed(2)}B`;
  if (amount >= 1e6) return `${sym}${(amount / 1e6).toFixed(2)}M`;
  if (amount >= 1e3) return `${sym}${(amount / 1e3).toFixed(0)}K`;
  return `${sym}${amount.toLocaleString()}`;
}
function StatCard({
  icon: Icon,
  label,
  value,
  sub
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", "data-ocid": "stat-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-5 pb-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-primary/10 p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 text-primary" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-foreground", children: value }),
    sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: sub })
  ] }) });
}
const WORKFLOW_STAGES = [
  {
    label: "Draft",
    description: "Awaiting submission",
    color: "bg-muted/60 text-muted-foreground border-muted-foreground/20"
  },
  {
    label: "Under Review",
    description: "Shariah Board reviewing",
    color: "bg-accent/10 text-accent border-accent/30"
  },
  {
    label: "Approved",
    description: "Active & deployed",
    color: "bg-primary/10 text-primary border-primary/30"
  }
];
function AdminGovernancePage() {
  const { data: pendingData } = usePendingApprovals();
  const { data: liveWaqfs } = useAllWaqfs();
  const { data: liveCauses } = useAllCauses();
  const { data: auditRaw } = useAuditLog();
  const waqfs = (liveWaqfs == null ? void 0 : liveWaqfs.length) ? liveWaqfs : generateSampleWaqfs();
  const causes = (liveCauses == null ? void 0 : liveCauses.length) ? liveCauses : generateSampleCauses();
  const audit = (auditRaw == null ? void 0 : auditRaw.length) ? auditRaw : generateSampleAuditEntries();
  const pendingWaqfs = (pendingData == null ? void 0 : pendingData.waqfs.length) ? pendingData.waqfs : waqfs.filter((w) => w.status === WaqfStatus.PendingApproval);
  const pendingCauses = (pendingData == null ? void 0 : pendingData.causes.length) ? pendingData.causes : causes.filter((c) => c.status === CauseStatus.UnderReview);
  const [reviewSubject, setReviewSubject] = reactExports.useState(null);
  const currencies = [Currency.NGN, Currency.USD, Currency.GBP, Currency.EUR];
  const corpusByCurrency = currencies.map((cur) => ({
    currency: cur,
    total: waqfs.filter((w) => w.currency === cur && w.status === WaqfStatus.Active).reduce((s, w) => s + Number(w.corpusAmount), 0),
    count: waqfs.filter(
      (w) => w.currency === cur && w.status === WaqfStatus.Active
    ).length
  }));
  const activeWaqfs = waqfs.filter((w) => w.status === WaqfStatus.Active);
  const approvedCauses = causes.filter(
    (c) => c.status === CauseStatus.Approved
  );
  const causeAllocMap = {};
  for (const waqf of waqfs) {
    for (const alloc of waqf.causeAllocations) {
      const key = alloc.causeId.toString();
      const cause = causes.find((c) => c.id === alloc.causeId);
      if (!causeAllocMap[key]) {
        causeAllocMap[key] = {
          name: (cause == null ? void 0 : cause.name) ?? `Cause #${key}`,
          category: (cause == null ? void 0 : cause.category) ?? "—",
          waqfCount: 0,
          totalPct: 0
        };
      }
      causeAllocMap[key].waqfCount += 1;
      causeAllocMap[key].totalPct += Number(alloc.percentage);
    }
  }
  const causeAllocRows = Object.values(causeAllocMap);
  const govActions = /* @__PURE__ */ new Set([
    ActionType.Created,
    ActionType.Submitted,
    ActionType.Approved
  ]);
  const governanceAudit = audit.filter((e) => govActions.has(e.action)).sort((a, b) => Number(b.timestamp - a.timestamp)).slice(0, 20);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "Governance",
      subtitle: "Platform overview, corpus breakdown, and audit trail",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-heading text-base flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { className: "h-4 w-4 text-primary" }),
              "Shariah Approval Workflow"
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col sm:flex-row items-start sm:items-center gap-3", children: WORKFLOW_STAGES.map((stage, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `rounded-xl border px-5 py-3 min-w-[150px] ${stage.color}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm", children: stage.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mt-0.5 opacity-75", children: stage.description })
                  ]
                }
              ),
              idx < WORKFLOW_STAGES.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40 hidden sm:block text-lg", children: "→" })
            ] }, stage.label)) }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-heading text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-4", children: "Corpus Breakdown (Active Waqfs)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: corpusByCurrency.map(({ currency, total, count }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                icon: Coins,
                label: `Total Corpus (${currency})`,
                value: total > 0 ? formatCorpus(total, currency) : "—",
                sub: count > 0 ? `${count} active waqf${count !== 1 ? "s" : ""}` : "No active waqfs"
              },
              currency
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4 mt-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  icon: Layers,
                  label: "Active Waqfs",
                  value: activeWaqfs.length,
                  sub: "Currently active"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  icon: CircleCheck,
                  label: "Approved Causes",
                  value: approvedCauses.length,
                  sub: "Shariah-approved"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  icon: Clock,
                  label: "Pending Reviews",
                  value: pendingWaqfs.length + pendingCauses.length,
                  sub: "Awaiting Shariah Board"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-heading text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-4", children: "Cause Allocation Breakdown" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm border-separate border-spacing-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-muted/40", children: [
                "Cause Name",
                "Category",
                "Waqfs Referencing",
                "Total Allocated %"
              ].map((col) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  className: "px-4 py-3 text-left font-semibold text-foreground border-b border-border text-xs uppercase tracking-wide",
                  children: col
                },
                col
              )) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: causeAllocRows.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "td",
                {
                  colSpan: 4,
                  className: "px-4 py-8 text-center text-muted-foreground text-sm",
                  children: "No cause allocations found."
                }
              ) }) : causeAllocRows.map((row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: cn(
                    idx % 2 === 0 ? "bg-background" : "bg-muted/10"
                  ),
                  "data-ocid": "governance-alloc-row",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 border-b border-border/50 font-medium text-foreground", children: row.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 border-b border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "status-badge text-xs bg-accent/10 text-accent border border-accent/20", children: [
                      "#",
                      row.category
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 border-b border-border/50 text-center font-semibold text-foreground", children: row.waqfCount }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 border-b border-border/50 text-right font-bold text-primary pr-6", children: [
                      row.totalPct,
                      "%"
                    ] })
                  ]
                },
                row.name
              )) })
            ] }) }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-heading text-sm flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-4 w-4 text-primary" }),
                "Pending Waqfs (",
                pendingWaqfs.length,
                ")"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: pendingWaqfs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-6", children: "No pending waqfs 🎉" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: pendingWaqfs.map((w) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-3 rounded-lg border border-border p-3",
                  "data-ocid": "pending-waqf-card",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground truncate", children: w.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: new Date(
                        Number(w.createdAt) / 1e6
                      ).toLocaleDateString("en-GB") })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: w.status }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          className: "rounded border border-border px-2 py-1 text-xs hover:bg-muted transition-smooth",
                          onClick: () => setReviewSubject({ type: "waqf", entity: w }),
                          "data-ocid": "review-pending-waqf-btn",
                          children: "Review"
                        }
                      )
                    ] })
                  ]
                },
                w.id.toString()
              )) }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-heading text-sm flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-accent" }),
                "Pending Causes (",
                pendingCauses.length,
                ")"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: pendingCauses.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-6", children: "No pending causes 🎉" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: pendingCauses.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-3 rounded-lg border border-border p-3",
                  "data-ocid": "pending-cause-card",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground truncate", children: c.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                        c.category,
                        " ·",
                        " ",
                        new Date(
                          Number(c.createdAt) / 1e6
                        ).toLocaleDateString("en-GB")
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: c.status }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          className: "rounded border border-border px-2 py-1 text-xs hover:bg-muted transition-smooth",
                          onClick: () => setReviewSubject({ type: "cause", entity: c }),
                          "data-ocid": "review-pending-cause-btn",
                          children: "Review"
                        }
                      )
                    ] })
                  ]
                },
                c.id.toString()
              )) }) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-heading text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-4", children: [
              "Governance Audit Trail",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 text-xs font-normal text-muted-foreground/60", children: "(Created · Submitted · Approved events)" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AuditLogTable, { entries: governanceAudit }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ApprovalReviewModal,
          {
            subject: reviewSubject,
            open: !!reviewSubject,
            onClose: () => setReviewSubject(null)
          }
        )
      ]
    }
  );
}
export {
  AdminGovernancePage as default
};
