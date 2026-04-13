import { W as WaqfStatus, j as jsxRuntimeExports, d as Link, C as Currency, e as WaqfType, I as InstrumentType } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-qKIuzWMM.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { T as TrendingUp, L as Layout } from "./Layout-Bty2-QRa.js";
import { u as useMyWaqfs } from "./useWaqfs-mm6f_p4O.js";
import { g as generateSampleWaqfs } from "./sampleData-Dwlfrh5p.js";
import { c as createLucideIcon } from "./x-BokeXKHc.js";
import { C as Coins } from "./coins-DGrsjbUW.js";
import { m as motion } from "./proxy-BQgOXp39.js";
import { A as ArrowRight } from "./arrow-right-CRhp232l.js";
import { I as Info } from "./info-Cx8x4nTK.js";
import "./useMutation-Cu0zlA2H.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M10 18v-7", key: "wt116b" }],
  [
    "path",
    {
      d: "M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z",
      key: "1m329m"
    }
  ],
  ["path", { d: "M14 18v-7", key: "vav6t3" }],
  ["path", { d: "M18 18v-7", key: "aexdmj" }],
  ["path", { d: "M3 22h18", key: "8prr45" }],
  ["path", { d: "M6 18v-7", key: "1ivflk" }]
];
const Landmark = createLucideIcon("landmark", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }],
  ["circle", { cx: "6.5", cy: "6.5", r: "2.5", key: "4mh3h7" }],
  ["circle", { cx: "17.5", cy: "17.5", r: "2.5", key: "1mdrzq" }]
];
const Percent = createLucideIcon("percent", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
  ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
];
const TrendingDown = createLucideIcon("trending-down", __iconNode);
const CURRENCY_SYMBOLS = {
  [Currency.NGN]: "₦",
  [Currency.USD]: "$",
  [Currency.GBP]: "£",
  [Currency.EUR]: "€"
};
function formatCurrency(amount, currency) {
  const num = Number(amount);
  const sym = CURRENCY_SYMBOLS[currency] ?? "";
  return `${sym}${num.toLocaleString()}`;
}
const INSTRUMENT_LABELS = {
  [InstrumentType.Sukuk]: "Sukuk",
  [InstrumentType.Murabaha]: "Murabaha",
  [InstrumentType.Ijara]: "Ijara",
  [InstrumentType.Musharakah]: "Musharakah",
  [InstrumentType.CommodityMurabaha]: "Commodity Murabaha"
};
const WAQF_TYPE_LABELS = {
  [WaqfType.Personal]: "Personal",
  [WaqfType.Business]: "Business",
  [WaqfType.Family]: "Family",
  [WaqfType.Joint]: "Joint"
};
function InstrumentRow({ entry }) {
  const yieldPct = entry.amountInvested > 0n ? (Number(entry.yieldAccrued) / Number(entry.amountInvested) * 100).toFixed(2) : "0.00";
  const isPositive = entry.yieldAccrued > 0n;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between py-2.5 border-b border-border last:border-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "investment-badge shrink-0 mt-0.5", children: INSTRUMENT_LABELS[entry.instrumentType] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground font-medium leading-snug", children: [
          formatCurrency(entry.amountInvested, entry.currency),
          " invested"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          "Current value: ",
          formatCurrency(entry.currentValue, entry.currency)
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0 ml-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 justify-end", children: [
        isPositive ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-3.5 w-3.5 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "h-3.5 w-3.5 text-destructive" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            className: `text-sm font-display font-bold ${isPositive ? "text-primary" : "text-destructive"}`,
            children: [
              isPositive ? "+" : "",
              formatCurrency(entry.yieldAccrued, entry.currency)
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
        yieldPct,
        "% return"
      ] })
    ] })
  ] });
}
function WaqfYieldCard({ waqf, index }) {
  const totalYield = waqf.portfolio.reduce(
    (sum, e) => sum + Number(e.yieldAccrued),
    0
  );
  const totalInvested = waqf.portfolio.reduce(
    (sum, e) => sum + Number(e.amountInvested),
    0
  );
  const yieldPct = totalInvested > 0 ? (totalYield / totalInvested * 100).toFixed(2) : "0.00";
  const sym = CURRENCY_SYMBOLS[waqf.currency] ?? "";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.35, delay: index * 0.07 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          className: "card-elevated geometric-accent-star overflow-hidden",
          "data-ocid": "waqf-yield-card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-base leading-tight truncate", children: waqf.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                    "Corpus:",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: formatCurrency(waqf.corpusAmount, waqf.currency) })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1.5 shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      className: waqf.status === WaqfStatus.Active ? "status-active text-xs" : waqf.status === WaqfStatus.PendingApproval ? "status-under-review text-xs" : "status-draft text-xs",
                      children: waqf.status
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "text-xs border-border text-muted-foreground",
                      children: WAQF_TYPE_LABELS[waqf.waqfType]
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid grid-cols-3 gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "yield-summary text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Instruments" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-sm", children: waqf.portfolio.length })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "yield-summary text-center border-primary/30 bg-primary/8", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Total Yield" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-primary text-sm", children: totalYield > 0 ? `${sym}${totalYield.toLocaleString()}` : "—" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "yield-summary text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Return" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-accent text-sm", children: [
                    yieldPct,
                    "%"
                  ] })
                ] })
              ] })
            ] }),
            waqf.portfolio.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0 pb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2", children: "Investment Breakdown" }),
              waqf.portfolio.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                InstrumentRow,
                {
                  entry
                },
                `${entry.instrumentType}-${i}`
              ))
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0 pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/40 border border-border px-3 py-4 text-center space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground", children: "Portfolio setup in progress" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed max-w-xs mx-auto", children: "The platform will assign Shariah-compliant instruments — Sukuk, Murabaha, Ijara, Musharakah — once the waqf corpus is fully funded. Check back shortly." })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-4 mb-4 flex items-start gap-2 rounded-lg bg-muted/50 border border-border px-3 py-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "Yield distribution is managed by the Fund Administrator." })
            ] })
          ]
        }
      )
    }
  );
}
function EmptyState() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "py-16 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "svg",
      {
        width: "80",
        height: "80",
        viewBox: "0 0 80 80",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        "aria-hidden": "true",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "path",
            {
              d: "M40 4 L46 20 L62 14 L56 30 L72 36 L56 42 L62 58 L46 52 L40 68 L34 52 L18 58 L24 42 L8 36 L24 30 L18 14 L34 20 Z",
              fill: "currentColor",
              className: "text-primary/15"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "path",
            {
              d: "M40 14 L44.5 25 L56 20.5 L51.5 32 L62.5 36 L51.5 40 L56 51.5 L44.5 47 L40 58 L35.5 47 L24 51.5 L28.5 40 L17.5 36 L28.5 32 L24 20.5 L35.5 25 Z",
              fill: "currentColor",
              className: "text-accent/20"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "rect",
            {
              x: "35",
              y: "35",
              width: "10",
              height: "10",
              transform: "rotate(45 40 40)",
              fill: "currentColor",
              className: "text-primary/30"
            }
          )
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-base font-bold text-foreground mb-1", children: "No Yield Data Yet" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs mx-auto leading-relaxed", children: "Once your Waqf is active and investments are allocated, yield accrual data will appear here." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-3 italic", children: "Create your first Waqf to begin tracking Islamic investment returns." })
  ] }) });
}
function StatCard({
  label,
  value,
  icon,
  ocid,
  accent,
  isLoading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", "data-ocid": ocid, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `rounded-lg p-2.5 shrink-0 ${accent ? "bg-accent/15 text-accent" : "bg-primary/10 text-primary"}`,
        children: icon
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-24 mb-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl font-bold text-foreground truncate", children: value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label })
    ] })
  ] }) });
}
function DonorYieldPage() {
  const { data: backendWaqfs, isLoading } = useMyWaqfs();
  const waqfs = backendWaqfs && backendWaqfs.length > 0 ? backendWaqfs : generateSampleWaqfs();
  const activeWaqfs = waqfs.filter((w) => w.status === WaqfStatus.Active);
  const allEntries = waqfs.flatMap((w) => w.portfolio);
  const totalYield = allEntries.reduce(
    (sum, e) => sum + Number(e.yieldAccrued),
    0
  );
  const totalInvested = allEntries.reduce(
    (sum, e) => sum + Number(e.amountInvested),
    0
  );
  const totalCorpusNGN = activeWaqfs.reduce(
    (sum, w) => sum + Number(w.corpusAmount),
    0
  );
  const yieldPct = totalInvested > 0 ? (totalYield / totalInvested * 100).toFixed(2) : "0.00";
  const stats = [
    {
      label: "Total Yield Accrued",
      value: totalYield > 0 ? `₦${totalYield.toLocaleString()}` : "—",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-5 w-5" }),
      ocid: "stat-total-yield",
      accent: false
    },
    {
      label: "Total Active Corpus",
      value: `₦${totalCorpusNGN.toLocaleString()}`,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Landmark, { className: "h-5 w-5" }),
      ocid: "stat-total-corpus",
      accent: false
    },
    {
      label: "Overall Yield Rate",
      value: `${yieldPct}%`,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Percent, { className: "h-5 w-5" }),
      ocid: "stat-yield-pct",
      accent: true
    },
    {
      label: "Active Waqfs",
      value: activeWaqfs.length,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { className: "h-5 w-5" }),
      ocid: "stat-active-waqfs",
      accent: false
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Yield Tracking",
      subtitle: "Track Shariah-compliant investment returns across all your Waqf portfolios",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-6 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: stats.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: i * 0.08 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { ...s, isLoading })
          },
          s.label
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: -8 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: 0.35 },
            className: "rounded-xl border border-primary/20 bg-primary/5 p-4 flex gap-3 arabesque-border",
            "data-ocid": "capital-preservation-notice",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Landmark, { className: "h-5 w-5 text-primary shrink-0 mt-0.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: "Capital Preservation Principle" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed", children: "In accordance with Shariah principles, the Waqf corpus is perpetual and inviolable. Only the yield generated from Shariah-compliant instruments — Sukuk, Murabaha, Ijara, Musharakah — is distributed to beneficiaries. The corpus is never reduced. Distributions are authorised exclusively by the Fund Administrator." })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { className: "h-4 w-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-bold text-foreground", children: "Waqf Yield Breakdown" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground ml-auto", children: [
              waqfs.length,
              " waqf",
              waqfs.length !== 1 ? "s" : "",
              " · read-only view"
            ] })
          ] }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 w-full rounded-xl" }, i)) }) : waqfs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4", children: waqfs.map((w, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(WaqfYieldCard, { waqf: w, index: i }, w.id.toString())) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "geometric-divider", "aria-hidden": "true" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.5 },
            className: "rounded-xl border border-accent/30 bg-accent/5 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",
            "data-ocid": "forecast-cta",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-accent/15 p-2.5 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-5 w-5 text-accent" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-sm", children: "View Yield Forecasts" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-relaxed", children: "See 25-year projections across Conservative, Moderate, and Aggressive scenarios for all your Waqfs." })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: "/donor/forecast",
                  className: "inline-flex items-center gap-2 shrink-0 rounded-lg bg-accent text-accent-foreground px-4 py-2 text-sm font-semibold hover:opacity-90 transition-smooth",
                  "data-ocid": "forecast-cta-link",
                  children: [
                    "View Yield Forecasts",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center pb-2", children: "Yield data reflects accrued returns on Shariah-compliant instruments only. Figures shown are indicative and subject to final confirmation by the Fund Administrator." })
      ] })
    }
  );
}
export {
  DonorYieldPage as default
};
