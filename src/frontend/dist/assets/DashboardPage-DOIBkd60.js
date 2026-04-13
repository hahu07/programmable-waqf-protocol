import { u as useAuth, a as useNavigate, W as WaqfStatus, i as CauseStatus, C as Currency, j as jsxRuntimeExports } from "./index-NLdnOD_h.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-qKIuzWMM.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { L as Layout, c as Building2, B as BookOpen, C as CreditCard } from "./Layout-Bty2-QRa.js";
import { S as StatusBadge } from "./StatusBadge-BgRTK3xg.js";
import { A as AuditLogTable } from "./AuditLogTable-CEaaBiwG.js";
import { u as useRecentAuditEntries } from "./useAuditLog-DoZIcH4z.js";
import { u as useAllCauses, a as usePendingCauses } from "./useCauses-CcHQvGxf.js";
import { u as usePendingBankTransfers } from "./usePayments-puDiu8IF.js";
import { g as useAllWaqfs } from "./useWaqfs-mm6f_p4O.js";
import { g as generateSampleWaqfs, a as generateSampleCauses, d as generateSampleAuditEntries } from "./sampleData-Dwlfrh5p.js";
import { C as CircleCheck } from "./circle-check-Cp1A7dip.js";
import { C as Clock } from "./clock-Ce7VK6Hr.js";
import { A as ArrowRight } from "./arrow-right-CRhp232l.js";
import "./x-BokeXKHc.js";
import "./chevron-up-DNiBIG-X.js";
import "./useMutation-Cu0zlA2H.js";
function StatCard({
  label,
  value,
  icon: Icon,
  accent,
  isLoading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", "data-ocid": "stat-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-5 pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1.5 font-medium", children: label }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-16" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: `font-display text-3xl font-bold ${accent ? "text-accent" : "text-primary"}`,
          children: value
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `rounded-lg p-2 mt-1 ${accent ? "bg-accent/10" : "bg-primary/10"}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Icon,
          {
            className: `h-5 w-5 ${accent ? "text-accent" : "text-primary"}`
          }
        )
      }
    )
  ] }) }) });
}
function AdminDashboard() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const { data: liveWaqfs, isLoading: loadingWaqfs } = useAllWaqfs();
  const { data: liveCauses, isLoading: loadingCauses } = useAllCauses();
  const { data: pendingCausesData } = usePendingCauses();
  const { data: recentAuditData } = useRecentAuditEntries(10);
  const { data: pendingTransfersData } = usePendingBankTransfers();
  const pendingTransfers = (pendingTransfersData == null ? void 0 : pendingTransfersData.length) ?? 0;
  const waqfs = (liveWaqfs == null ? void 0 : liveWaqfs.length) ? liveWaqfs : generateSampleWaqfs();
  const causes = (liveCauses == null ? void 0 : liveCauses.length) ? liveCauses : generateSampleCauses();
  const auditEntries = (recentAuditData == null ? void 0 : recentAuditData.length) ? recentAuditData : generateSampleAuditEntries().slice(0, 10);
  const activeWaqfs = waqfs.filter(
    (w) => w.status === WaqfStatus.Active
  ).length;
  const approvedCauses = causes.filter(
    (c) => c.status === CauseStatus.Approved
  ).length;
  const pendingCount = waqfs.filter((w) => w.status === WaqfStatus.PendingApproval).length + ((pendingCausesData == null ? void 0 : pendingCausesData.length) ?? causes.filter((c) => c.status === CauseStatus.UnderReview).length);
  const totalCorpusNGN = waqfs.filter((w) => w.currency === Currency.NGN).reduce((s, w) => s + Number(w.corpusAmount), 0);
  const corpusDisplay = totalCorpusNGN >= 1e9 ? `₦${(totalCorpusNGN / 1e9).toFixed(1)}B` : totalCorpusNGN >= 1e6 ? `₦${(totalCorpusNGN / 1e6).toFixed(0)}M` : `₦${totalCorpusNGN.toLocaleString()}`;
  const isLoading = loadingWaqfs || loadingCauses;
  const stats = [
    { label: "Active Waqfs", value: activeWaqfs, icon: Building2 },
    { label: "Total Corpus (NGN)", value: corpusDisplay, icon: CircleCheck },
    { label: "Approved Causes", value: approvedCauses, icon: BookOpen },
    {
      label: "Pending Approvals",
      value: pendingCount,
      icon: Clock,
      accent: true
    }
  ];
  const pendingItems = [
    ...waqfs.filter((w) => w.status === WaqfStatus.PendingApproval).slice(0, 2).map((w) => ({ name: w.name, status: w.status, key: `w-${w.id}` })),
    ...causes.filter((c) => c.status === CauseStatus.UnderReview).slice(0, 2).map((c) => ({ name: c.name, status: c.status, key: `c-${c.id}` }))
  ].slice(0, 4);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Admin Overview",
      subtitle: `Signed in as ${(profile == null ? void 0 : profile.name) ?? "Administrator"}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 xl:grid-cols-4 gap-4", children: stats.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: s.label,
            value: s.value,
            icon: s.icon,
            accent: s.accent,
            isLoading
          },
          s.label
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-5 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated lg:col-span-3 overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-heading text-base flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Recent Audit Activity" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  className: "text-xs",
                  onClick: () => navigate({ to: "/admin/audit" }),
                  "data-ocid": "view-full-audit-btn",
                  children: [
                    "Full log",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-1 h-3 w-3" })
                  ]
                }
              )
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 p-6", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(AuditLogTable, { entries: auditEntries }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-heading text-sm flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-accent" }),
                  "Pending (",
                  pendingCount,
                  ")"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    className: "text-xs",
                    onClick: () => navigate({ to: "/admin/governance" }),
                    "data-ocid": "view-approvals-btn",
                    children: [
                      "Review",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-1 h-3 w-3" })
                    ]
                  }
                )
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                pendingItems.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-2 rounded-lg border border-border p-2.5",
                    "data-ocid": "pending-item",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium truncate", children: item.name }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: item.status })
                    ]
                  },
                  item.key
                )),
                pendingCount === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center py-3", children: "No pending items 🎉" })
              ] }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-heading text-sm", children: "Quick Links" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "space-y-2", children: [
                {
                  label: "Manage Causes",
                  to: "/admin/causes",
                  icon: BookOpen,
                  badge: 0
                },
                {
                  label: "View All Waqfs",
                  to: "/admin/waqfs",
                  icon: Building2,
                  badge: 0
                },
                {
                  label: "Approvals Board",
                  to: "/admin/governance",
                  icon: Clock,
                  badge: 0
                },
                {
                  label: "Full Audit Log",
                  to: "/admin/audit",
                  icon: CircleCheck,
                  badge: 0
                },
                {
                  label: "Payment Approvals",
                  to: "/admin/payments",
                  icon: CreditCard,
                  badge: pendingTransfers
                }
              ].map((link) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "w-full justify-start text-xs",
                  onClick: () => navigate({ to: link.to }),
                  "data-ocid": `quick-link-${link.to.replace("/admin/", "")}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(link.icon, { className: "mr-2 h-3.5 w-3.5 text-primary" }),
                    link.label,
                    link.badge > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 inline-flex items-center justify-center rounded-full bg-accent/20 text-accent text-[10px] font-bold px-1.5 py-0.5 min-w-[18px]", children: link.badge }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-auto h-3 w-3 text-muted-foreground" })
                  ]
                },
                link.to
              )) })
            ] })
          ] })
        ] })
      ] })
    }
  );
}
export {
  AdminDashboard as default
};
