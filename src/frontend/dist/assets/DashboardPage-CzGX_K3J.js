import { D as DisbursementStatus, j as jsxRuntimeExports, d as Link, e as WaqfType } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-qKIuzWMM.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { W as Wallet, L as Layout, T as TrendingUp } from "./Layout-Bty2-QRa.js";
import { f as formatCurrency, a as formatDate } from "./DisbursementRow-Ccn02pXD.js";
import { b as useMyDisbursements } from "./useBeneficiary-hXdnHzAB.js";
import { u as useMyWaqfs } from "./useWaqfs-mm6f_p4O.js";
import { j as generateSampleDisbursements, g as generateSampleWaqfs } from "./sampleData-Dwlfrh5p.js";
import { U as Users } from "./users-8E-gWJyb.js";
import { C as Clock } from "./clock-Ce7VK6Hr.js";
import { m as motion } from "./proxy-BQgOXp39.js";
import { C as CircleCheck } from "./circle-check-Cp1A7dip.js";
import { A as ArrowRight } from "./arrow-right-CRhp232l.js";
import "./x-BokeXKHc.js";
import "./table-CYm2ED7u.js";
import "./useMutation-Cu0zlA2H.js";
function StarOrnament({ className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 32 32",
      fill: "none",
      className,
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M16 2L19 11H28.5L21.5 16.5L24 26L16 21L8 26L10.5 16.5L3.5 11H13Z",
            fill: "currentColor",
            opacity: "0.15"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M16 5L18.5 12.5H26.5L20.5 17L22.5 24.5L16 20.5L9.5 24.5L11.5 17L5.5 12.5H13.5Z",
            fill: "currentColor",
            opacity: "0.1"
          }
        )
      ]
    }
  );
}
const WAQF_TYPE_COLORS = {
  [WaqfType.Personal]: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  [WaqfType.Business]: "bg-primary/10 text-primary border-primary/20",
  [WaqfType.Family]: "bg-accent/10 text-accent-foreground border-accent/20",
  [WaqfType.Joint]: "bg-secondary/10 text-secondary-foreground border-secondary/20"
};
const BENEFICIARY_WAQF_IDS = /* @__PURE__ */ new Set([1, 4, 6]);
function BeneficiaryDashboard() {
  const { data: backendDisbursements, isLoading: disbLoading } = useMyDisbursements();
  const { data: backendWaqfs, isLoading: waqfLoading } = useMyWaqfs();
  const disbursements = backendDisbursements && backendDisbursements.length > 0 ? backendDisbursements : generateSampleDisbursements();
  const waqfs = backendWaqfs && backendWaqfs.length > 0 ? backendWaqfs : generateSampleWaqfs().filter(
    (w) => BENEFICIARY_WAQF_IDS.has(Number(w.id))
  );
  const isLoading = disbLoading || waqfLoading;
  const waqfNameMap = new Map(waqfs.map((w) => [w.id.toString(), w]));
  const completedDisbursements = disbursements.filter(
    (d) => d.status === DisbursementStatus.Completed
  );
  const totalReceived = completedDisbursements.reduce(
    (sum, d) => sum + Number(d.amount),
    0
  );
  const pendingCount = disbursements.filter(
    (d) => d.status === DisbursementStatus.Pending
  ).length;
  const perWaqfTotals = /* @__PURE__ */ new Map();
  for (const d of completedDisbursements) {
    const key = d.waqfId.toString();
    perWaqfTotals.set(key, (perWaqfTotals.get(key) ?? 0) + Number(d.amount));
  }
  const stats = [
    {
      label: "Linked Waqfs",
      value: waqfs.length,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-5 w-5" }),
      ocid: "stat-linked-waqfs"
    },
    {
      label: "Total Received",
      value: `₦${totalReceived.toLocaleString()}`,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "h-5 w-5" }),
      ocid: "stat-total-received"
    },
    {
      label: "Pending Disbursements",
      value: pendingCount,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-5 w-5" }),
      ocid: "stat-pending"
    }
  ];
  const recentDisbursements = [...disbursements].sort((a, b) => Number(b.disbursedAt - a.disbursedAt)).slice(0, 3);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Beneficiary Dashboard",
      subtitle: "Your waqf allocations and yield disbursements",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-6 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -8 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.4 },
            className: "relative overflow-hidden rounded-xl bg-card border border-border p-5 flex items-center gap-4",
            "data-ocid": "beneficiary-greeting",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(StarOrnament, { className: "absolute right-4 top-2 w-16 h-16 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-xl shrink-0", children: "🌿" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-foreground", children: "Assalamu Alaykum" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Welcome to your Beneficiary portal. Waqf yield disbursements are managed here with full transparency and Shariah compliance." })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: stats.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: i * 0.08 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Card,
              {
                className: "card-elevated geometric-accent-star",
                "data-ocid": s.ocid,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-primary/10 p-2.5 text-primary shrink-0", children: s.icon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-24 mb-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl font-bold text-foreground", children: s.value }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: s.label })
                  ] })
                ] })
              }
            )
          },
          s.label
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display text-base font-bold text-foreground mb-3 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-4 w-4 text-primary" }),
            "My Waqf Allocations"
          ] }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-44 w-full" }, i)) }) : waqfs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center justify-center py-16 rounded-xl border border-border bg-muted/20",
              "data-ocid": "empty-waqfs",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(StarOrnament, { className: "w-16 h-16 text-primary mb-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "No waqfs allocated yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Your waqf allocations will appear here once assigned by an Admin." })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: waqfs.map((w, i) => {
            const myTotal = perWaqfTotals.get(w.id.toString()) ?? 0;
            const myBeneficiary = w.beneficiaries[0];
            const allocPct = myBeneficiary ? Number(myBeneficiary.allocationPct) : 0;
            const typeColor = WAQF_TYPE_COLORS[w.waqfType] ?? "bg-muted text-muted-foreground border-border";
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.1 + i * 0.07 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Card,
                  {
                    className: "card-elevated relative overflow-hidden",
                    "data-ocid": "waqf-allocation-card",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 w-20 h-20 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StarOrnament, { className: "w-full h-full text-primary" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-2 pr-12", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-start gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-sm font-display font-bold text-foreground line-clamp-2 flex-1", children: w.name }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: `${typeColor} text-xs w-fit mt-1`, children: [
                          w.waqfType,
                          " Waqf"
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3 pt-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs mb-1", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "My Allocation" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-primary", children: [
                              allocPct,
                              "%"
                            ] })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 rounded-full bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "h-full rounded-full bg-primary transition-smooth",
                              style: { width: `${Math.min(allocPct, 100)}%` }
                            }
                          ) })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 text-xs", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "yield-summary", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Total Received" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground mt-0.5", children: myTotal > 0 ? `₦${myTotal.toLocaleString()}` : "—" })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "yield-summary", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Corpus" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground mt-0.5", children: formatCurrency(w.corpusAmount, w.currency) })
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-primary/10 text-primary border-primary/20 text-xs", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3 mr-1" }),
                            w.status
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Link,
                            {
                              to: "/beneficiary/disbursements",
                              className: "text-xs text-primary hover:underline flex items-center gap-1 font-medium transition-smooth",
                              "data-ocid": "view-disbursements-link",
                              children: [
                                "View Disbursements",
                                " ",
                                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3" })
                              ]
                            }
                          )
                        ] })
                      ] })
                    ]
                  }
                )
              },
              w.id.toString()
            );
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "geometric-divider" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display text-base font-bold text-foreground flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "h-4 w-4 text-primary" }),
              "Recent Disbursements"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/beneficiary/disbursements",
                className: "text-xs text-primary hover:underline flex items-center gap-1 font-medium",
                "data-ocid": "view-all-disbursements-link",
                children: [
                  "View all ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3" })
                ]
              }
            )
          ] }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full" }, i)) }) : recentDisbursements.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center justify-center py-12 rounded-xl border border-border bg-muted/20 text-center",
              "data-ocid": "empty-disbursements",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "h-8 w-8 text-muted-foreground/30 mb-2" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No disbursements yet" })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3", children: recentDisbursements.map((d, i) => {
            const waqf = waqfNameMap.get(d.waqfId.toString());
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, x: -8 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: 0.2 + i * 0.06 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Card,
                  {
                    className: "card-elevated arabesque-border",
                    "data-ocid": "recent-disbursement-card",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-1 flex-1", children: (waqf == null ? void 0 : waqf.name) ?? `Waqf #${d.waqfId.toString()}` }),
                        d.status === DisbursementStatus.Completed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-primary/10 text-primary border-primary/20 gap-1 text-xs shrink-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-2.5 w-2.5" }),
                          "Done"
                        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-accent/10 text-accent-foreground border-accent/20 gap-1 text-xs shrink-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-2.5 w-2.5" }),
                          "Pending"
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-lg text-foreground", children: formatCurrency(d.amount, d.currency) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: formatDate(d.disbursedAt) }),
                      d.notes && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 line-clamp-1 italic", children: d.notes })
                    ] })
                  }
                )
              },
              d.id.toString()
            );
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-primary/20 bg-primary/5 p-4 flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-5 w-5 text-primary shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "How yield disbursements work" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed", children: "Yield from Shariah-compliant investments accrues in each Waqf portfolio. The Admin manually triggers disbursements to named beneficiaries per the Waqf deed's allocation percentages. The original corpus is never distributed — only the yield." })
          ] })
        ] })
      ] })
    }
  );
}
export {
  BeneficiaryDashboard as default
};
