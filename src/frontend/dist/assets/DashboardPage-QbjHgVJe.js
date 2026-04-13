import { r as reactExports, W as WaqfStatus, j as jsxRuntimeExports, d as Link } from "./index-NLdnOD_h.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { C as Card, a as CardContent } from "./card-qKIuzWMM.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { L as Layout, B as BookOpen, T as TrendingUp, C as CreditCard } from "./Layout-Bty2-QRa.js";
import { S as StatusBadge } from "./StatusBadge-BgRTK3xg.js";
import { W as WaqfCard, a as WaqfDetailModal } from "./WaqfDetailModal-oNiK41s8.js";
import { u as useAllCauses } from "./useCauses-CcHQvGxf.js";
import { u as useMyWaqfs, a as useMyContributions } from "./useWaqfs-mm6f_p4O.js";
import { g as generateSampleWaqfs, a as generateSampleCauses } from "./sampleData-Dwlfrh5p.js";
import { m as motion } from "./proxy-BQgOXp39.js";
import { C as CircleCheck } from "./circle-check-Cp1A7dip.js";
import { C as Clock } from "./clock-Ce7VK6Hr.js";
import { C as CirclePlus } from "./circle-plus-CyEjPzZC.js";
import "./x-BokeXKHc.js";
import "./badge-BKUnmdFS.js";
import "./users-8E-gWJyb.js";
import "./house-Q96qfSv8.js";
import "./briefcase-CZ77Rh2B.js";
import "./user-D4RUTJhY.js";
import "./chevron-up-DNiBIG-X.js";
import "./coins-DGrsjbUW.js";
import "./calendar-DnrIl2i_.js";
import "./git-branch-DnEaKb0x.js";
import "./dialog-BndN302w.js";
import "./index-C18hCNjy.js";
import "./index-C315ZKXR.js";
import "./index-DyAPvYuF.js";
import "./separator-Du7EKTTi.js";
import "./label-BC6NFawe.js";
import "./table-CYm2ED7u.js";
import "./ContributionTable-XVqMRCBk.js";
import "./input-BIbW73hK.js";
import "./select-DyCn8EmA.js";
import "./index-DfaodXJo.js";
import "./index-CslqWXfd.js";
import "./textarea-DN6e-g49.js";
import "./loader-circle-C5j-HC5B.js";
import "./upload-B7SZYnjn.js";
import "./arrow-left-D-igSowD.js";
import "./useMutation-Cu0zlA2H.js";
function StatCard({ label, value, subValue, icon, isLoading }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", "data-ocid": "stat-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-primary/10 p-2.5 text-primary shrink-0", children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wide", children: label }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-16 mt-1" }),
        subValue !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-24 mt-1" })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-mono text-foreground leading-tight", children: value }),
        subValue && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono mt-0.5 truncate", children: subValue })
      ] })
    ] })
  ] }) });
}
function formatCorpus(waqfs) {
  const total = waqfs.reduce((sum, w) => {
    if (w.currency === "NGN") return sum + Number(w.corpusAmount);
    return sum;
  }, 0);
  if (total >= 1e9) return `₦${(total / 1e9).toFixed(1)}B`;
  if (total >= 1e6) return `₦${(total / 1e6).toFixed(0)}M`;
  return `₦${total.toLocaleString()}`;
}
function formatPaymentTotal(contributions) {
  const completed = contributions.filter((c) => {
    const status = typeof c.paymentStatus === "object" ? Object.keys(c.paymentStatus)[0] : String(c.paymentStatus);
    return status === "Completed";
  });
  const total = completed.reduce((sum, c) => sum + Number(c.amount), 0);
  if (total >= 1e9)
    return `NGN ${(total / 1e9).toFixed(1)}B total paid`;
  if (total >= 1e6)
    return `NGN ${(total / 1e6).toFixed(1)}M total paid`;
  if (total >= 1e3) return `NGN ${(total / 1e3).toFixed(0)}K total paid`;
  return `NGN ${total.toLocaleString()} total paid`;
}
function DashboardPage() {
  const { data: waqfsData, isLoading } = useMyWaqfs();
  const { data: contributionsData, isLoading: isContributionsLoading } = useMyContributions();
  const { data: causesData } = useAllCauses();
  const [selectedWaqf, setSelectedWaqf] = reactExports.useState(null);
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const waqfs = waqfsData && waqfsData.length > 0 ? waqfsData : generateSampleWaqfs();
  const causes = causesData && causesData.length > 0 ? causesData : generateSampleCauses();
  const contributions = contributionsData ?? [];
  const activeCount = waqfs.filter(
    (w) => w.status === WaqfStatus.Active
  ).length;
  const pendingCount = waqfs.filter(
    (w) => w.status === WaqfStatus.PendingApproval
  ).length;
  const paymentCount = contributions.length;
  const paymentSubValue = formatPaymentTotal(contributions);
  const recentWaqfs = waqfs.slice(0, 3);
  const recentCauses = causes.slice(0, 3);
  function openDetail(waqf) {
    setSelectedWaqf(waqf);
    setModalOpen(true);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "Donor Dashboard",
      subtitle: "Manage your waqf endowments and track impact",
      actions: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/donor/waqfs/create", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", className: "gap-1.5", "data-ocid": "create-waqf-btn", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-4 w-4" }),
        "New Waqf"
      ] }) }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.4 },
              className: "grid grid-cols-2 lg:grid-cols-5 gap-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatCard,
                  {
                    label: "Total Waqfs",
                    value: waqfs.length,
                    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-5 w-5" }),
                    isLoading
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatCard,
                  {
                    label: "Corpus (NGN)",
                    value: formatCorpus(waqfs),
                    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-5 w-5" }),
                    isLoading
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatCard,
                  {
                    label: "Total Payments",
                    value: paymentCount,
                    subValue: paymentSubValue,
                    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-5 w-5" }),
                    isLoading: isContributionsLoading
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatCard,
                  {
                    label: "Active Waqfs",
                    value: activeCount,
                    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-5 w-5" }),
                    isLoading
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatCard,
                  {
                    label: "Pending Approval",
                    value: pendingCount,
                    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-5 w-5" }),
                    isLoading
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.4, delay: 0.1 },
              className: "relative overflow-hidden rounded-xl border border-primary/20 bg-gradient-to-br from-primary/5 via-card to-accent/5 p-6",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-heading text-2xl font-bold text-foreground", children: "Waqf Creation Wizard" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 max-w-lg", children: "Establish a lasting legacy through a Shariah-compliant programmable waqf. Choose your causes, set beneficiaries, and let the endowment grow perpetually." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/donor/waqfs/create", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "mt-4 gap-2", "data-ocid": "hero-create-waqf-btn", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-4 w-4" }),
                    "Create Your Waqf"
                  ] }) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 h-32 w-32 opacity-10 text-primary pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "svg",
                  {
                    viewBox: "0 0 100 100",
                    className: "h-full w-full",
                    "aria-hidden": "true",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "0,0 100,0 100,100", fill: "currentColor" })
                  }
                ) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-3 gap-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.section,
              {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.4, delay: 0.2 },
                className: "xl:col-span-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-heading text-lg font-bold", children: "Recent Waqfs" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Link,
                      {
                        to: "/donor/waqfs",
                        className: "text-sm text-primary hover:underline transition-smooth",
                        "data-ocid": "view-all-waqfs-link",
                        children: "View all →"
                      }
                    )
                  ] }),
                  isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 rounded-xl" }, i)) }) : recentWaqfs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/20 py-16 text-center",
                      "data-ocid": "empty-waqfs-state",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-10 w-10 text-muted-foreground/40 mb-3" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-semibold text-foreground", children: "No waqfs yet" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 max-w-xs", children: "Create your first waqf to begin your journey of perpetual charity." }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/donor/waqfs/create", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Button,
                          {
                            className: "mt-4 gap-2",
                            "data-ocid": "empty-create-waqf-btn",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-4 w-4" }),
                              "Create your first waqf"
                            ]
                          }
                        ) })
                      ]
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: recentWaqfs.map((waqf, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      initial: { opacity: 0, y: 12 },
                      animate: { opacity: 1, y: 0 },
                      transition: { delay: i * 0.1 },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(WaqfCard, { waqf, onClick: openDetail })
                    },
                    waqf.id.toString()
                  )) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.section,
              {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.4, delay: 0.3 },
                className: "xl:col-span-1",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-heading text-lg font-bold", children: "Active Causes" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "recent-causes-list", children: recentCauses.map((cause, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0, x: 12 },
                      animate: { opacity: 1, x: 0 },
                      transition: { delay: 0.3 + i * 0.08 },
                      className: "rounded-lg border border-border bg-card p-3 hover:border-primary/30 transition-smooth",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground line-clamp-1", children: cause.name }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            StatusBadge,
                            {
                              status: cause.status,
                              className: "text-xs shrink-0"
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2", children: cause.description }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 flex items-center gap-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs bg-muted/50 rounded px-2 py-0.5 text-muted-foreground", children: cause.category }) })
                      ]
                    },
                    cause.id.toString()
                  )) })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          WaqfDetailModal,
          {
            waqf: selectedWaqf,
            causes,
            open: modalOpen,
            onOpenChange: setModalOpen
          }
        )
      ]
    }
  );
}
export {
  DashboardPage as default
};
