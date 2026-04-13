import { u as useAuth, a as useNavigate, r as reactExports, i as CauseStatus, A as ActionType, j as jsxRuntimeExports, R as Role, b as ue } from "./index-NLdnOD_h.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-qKIuzWMM.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { L as Layout, g as ClipboardList, T as TrendingUp, S as ShieldCheck, B as BookOpen } from "./Layout-Bty2-QRa.js";
import { S as StatusBadge } from "./StatusBadge-BgRTK3xg.js";
import { R as ReviewModal } from "./ReviewModal-BZAAIcGu.js";
import { a as useAuditLog } from "./useAuditLog-DoZIcH4z.js";
import { d as useApproveCause, e as useRejectCause } from "./useCauses-CcHQvGxf.js";
import { h as usePendingApprovals } from "./useWaqfs-mm6f_p4O.js";
import { a as generateSampleCauses, d as generateSampleAuditEntries } from "./sampleData-Dwlfrh5p.js";
import { C as CircleCheckBig } from "./circle-check-big-DEMeMKkC.js";
import "./x-BokeXKHc.js";
import "./label-BC6NFawe.js";
import "./separator-Du7EKTTi.js";
import "./circle-check-Cp1A7dip.js";
import "./circle-x-CvBaRe9y.js";
import "./useMutation-Cu0zlA2H.js";
function StatCard({
  label,
  value,
  icon: Icon,
  colorClass
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-5 pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `font-display text-2xl font-bold ${colorClass}`, children: value })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `h-5 w-5 mt-1 ${colorClass} opacity-60` })
  ] }) }) });
}
function ShariahDashboard() {
  var _a, _b;
  const { profile } = useAuth();
  const navigate = useNavigate();
  const { data: pending, isLoading: pendingLoading } = usePendingApprovals();
  const { data: liveAudit } = useAuditLog();
  const approveCause = useApproveCause();
  const rejectCause = useRejectCause();
  const [reviewTarget, setReviewTarget] = reactExports.useState(null);
  const pendingCauses = ((_a = pending == null ? void 0 : pending.causes) == null ? void 0 : _a.length) ? pending.causes : generateSampleCauses().filter(
    (c) => c.status === CauseStatus.UnderReview
  );
  const auditEntries = (liveAudit == null ? void 0 : liveAudit.length) ? liveAudit : generateSampleAuditEntries();
  const approvedThisMonth = auditEntries.filter((e) => {
    const now = Date.now();
    const ts = Number(e.timestamp) / 1e6;
    const isThisMonth = new Date(ts).getMonth() === new Date(now).getMonth() && new Date(ts).getFullYear() === new Date(now).getFullYear();
    return e.action === ActionType.Approved && isThisMonth;
  }).length;
  const rejectedThisMonth = auditEntries.filter((e) => {
    const now = Date.now();
    const ts = Number(e.timestamp) / 1e6;
    const isThisMonth = new Date(ts).getMonth() === new Date(now).getMonth() && new Date(ts).getFullYear() === new Date(now).getFullYear();
    return e.action === ActionType.Rejected && isThisMonth;
  }).length;
  const topPendingCauses = pendingCauses.slice(0, 5);
  const recentAudit = auditEntries.slice(0, 5);
  async function handleApprove(notes) {
    if (!reviewTarget) return;
    try {
      await approveCause.mutateAsync({ id: reviewTarget.entity.id, notes });
      ue.success("Cause approved successfully.");
    } catch {
      ue.error("Approval failed. Please try again.");
    }
    setReviewTarget(null);
  }
  async function handleReject(notes) {
    if (!reviewTarget) return;
    try {
      await rejectCause.mutateAsync({ id: reviewTarget.entity.id, notes });
      ue.success("Cause rejected with notes.");
    } catch {
      ue.error("Rejection failed. Please try again.");
    }
    setReviewTarget(null);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "Shariah Board Dashboard",
      subtitle: `As-salamu alaykum, ${((_b = profile == null ? void 0 : profile.name) == null ? void 0 : _b.split(" ").pop()) ?? "Sheikh"}`,
      children: [
        reviewTarget && /* @__PURE__ */ jsxRuntimeExports.jsx(
          ReviewModal,
          {
            target: reviewTarget,
            onApprove: handleApprove,
            onReject: handleReject,
            onClose: () => setReviewTarget(null),
            isPending: approveCause.isPending || rejectCause.isPending
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                label: "Causes Pending Review",
                value: pendingCauses.length,
                icon: ClipboardList,
                colorClass: "text-accent"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                label: "Approved This Month",
                value: approvedThisMonth,
                icon: CircleCheckBig,
                colorClass: "text-primary"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                label: "Rejected This Month",
                value: rejectedThisMonth,
                icon: TrendingUp,
                colorClass: "text-destructive"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                label: "Board Members",
                value: 3,
                icon: ShieldCheck,
                colorClass: "text-primary"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-heading text-base flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-4 w-4 text-accent" }),
                  "Causes Pending Review (",
                  pendingCauses.length,
                  ")"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    onClick: () => navigate({ to: "/shariah/pending" }),
                    "data-ocid": "view-all-pending-btn",
                    children: "View all"
                  }
                )
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: pendingLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 rounded-lg" }, i)) }) : topPendingCauses.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-6", children: "All causes reviewed ✓" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: topPendingCauses.map((cause) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "w-full flex items-center gap-3 rounded-lg border border-border p-3 hover:bg-muted/30 transition-smooth text-left",
                  onClick: () => setReviewTarget({ type: "cause", entity: cause }),
                  "data-ocid": "pending-summary-row",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-primary flex-shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-xs truncate", children: cause.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                        "Cause ·",
                        " ",
                        new Date(
                          Number(cause.createdAt) / 1e6
                        ).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short"
                        })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: cause.status })
                  ]
                },
                cause.id.toString()
              )) }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-heading text-base flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-4 w-4 text-primary" }),
                  "Recent Audit Trail"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    onClick: () => navigate({ to: "/shariah/audit" }),
                    "data-ocid": "view-audit-btn",
                    children: "Full trail"
                  }
                )
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0", children: recentAudit.map((entry, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex gap-3 text-sm",
                  "data-ocid": "audit-entry",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: `h-2 w-2 rounded-full mt-1.5 flex-shrink-0 ${entry.action === ActionType.Approved ? "bg-primary" : entry.action === ActionType.Rejected ? "bg-destructive" : "bg-accent"}`
                        }
                      ),
                      idx < recentAudit.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px flex-1 bg-border mt-1" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-3 min-w-0 flex-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-xs text-foreground truncate", children: entry.entityName }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: `text-xs flex-shrink-0 font-medium ${entry.action === ActionType.Approved ? "text-primary" : entry.action === ActionType.Rejected ? "text-destructive" : "text-muted-foreground"}`,
                            children: entry.action
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                        entry.actorRole === Role.ShariahBoard ? "Shariah Board" : entry.actorRole,
                        " ",
                        "· ",
                        entry.entityType
                      ] })
                    ] })
                  ]
                },
                entry.id.toString()
              )) }) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-primary/20 bg-primary/5 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-5 w-5 text-primary flex-shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-primary mb-1", children: "Shariah Governance Mandate" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "All cause approval and rejection decisions are cryptographically sealed on the Internet Computer blockchain. Every action creates an immutable audit record — this is the foundation of Shariah-compliant governance transparency in accordance with AAOIFI Governance Standard No. 8." })
            ] })
          ] }) })
        ] })
      ]
    }
  );
}
export {
  ShariahDashboard as default
};
