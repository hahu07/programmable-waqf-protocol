import { r as reactExports, D as DisbursementStatus, j as jsxRuntimeExports, C as Currency } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-qKIuzWMM.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody } from "./table-CYm2ED7u.js";
import { L as Layout, W as Wallet, a as ChevronRight, T as TrendingUp } from "./Layout-Bty2-QRa.js";
import { D as DisbursementRow, f as formatCurrency } from "./DisbursementRow-Ccn02pXD.js";
import { b as useMyDisbursements } from "./useBeneficiary-hXdnHzAB.js";
import { u as useMyWaqfs } from "./useWaqfs-mm6f_p4O.js";
import { j as generateSampleDisbursements, g as generateSampleWaqfs } from "./sampleData-Dwlfrh5p.js";
import { C as CircleCheck } from "./circle-check-Cp1A7dip.js";
import { C as Clock } from "./clock-Ce7VK6Hr.js";
import { m as motion } from "./proxy-BQgOXp39.js";
import { C as Coins } from "./coins-DGrsjbUW.js";
import { C as ChevronLeft } from "./chevron-left-BaSwYCZr.js";
import "./x-BokeXKHc.js";
import "./useMutation-Cu0zlA2H.js";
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
          "path",
          {
            d: "M32 10L36 22H49L39 29.5L43 42L32 35.5L21 42L25 29.5L15 22H28Z",
            fill: "currentColor",
            opacity: "0.08",
            className: "text-accent"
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
const STATUS_FILTERS = [
  { value: "all", label: "All" },
  { value: "completed", label: "Completed" },
  { value: "pending", label: "Pending" }
];
const CURRENCY_FILTERS = [
  { value: "all", label: "All Currencies" },
  { value: Currency.NGN, label: "NGN (₦)" },
  { value: Currency.USD, label: "USD ($)" },
  { value: Currency.GBP, label: "GBP (£)" },
  { value: Currency.EUR, label: "EUR (€)" }
];
const PAGE_SIZE = 8;
function BeneficiaryDisbursementsPage() {
  const { data: backendDisbursements, isLoading: disbLoading } = useMyDisbursements();
  const { data: backendWaqfs, isLoading: waqfLoading } = useMyWaqfs();
  const [statusFilter, setStatusFilter] = reactExports.useState("all");
  const [currencyFilter, setCurrencyFilter] = reactExports.useState("all");
  const [page, setPage] = reactExports.useState(1);
  const isLoading = disbLoading || waqfLoading;
  const allDisbursements = backendDisbursements && backendDisbursements.length > 0 ? backendDisbursements : generateSampleDisbursements();
  const allWaqfs = backendWaqfs && backendWaqfs.length > 0 ? backendWaqfs : generateSampleWaqfs();
  const waqfNameMap = reactExports.useMemo(
    () => new Map(allWaqfs.map((w) => [w.id.toString(), w.name])),
    [allWaqfs]
  );
  const sorted = reactExports.useMemo(
    () => [...allDisbursements].sort(
      (a, b) => Number(b.disbursedAt - a.disbursedAt)
    ),
    [allDisbursements]
  );
  const filtered = reactExports.useMemo(() => {
    return sorted.filter((d) => {
      const statusOk = statusFilter === "all" || statusFilter === "completed" && d.status === DisbursementStatus.Completed || statusFilter === "pending" && d.status === DisbursementStatus.Pending;
      const currencyOk = currencyFilter === "all" || d.currency === currencyFilter;
      return statusOk && currencyOk;
    });
  }, [sorted, statusFilter, currencyFilter]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const clampedPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (clampedPage - 1) * PAGE_SIZE,
    clampedPage * PAGE_SIZE
  );
  const totalCompleted = allDisbursements.filter((d) => d.status === DisbursementStatus.Completed).reduce((sum, d) => sum + Number(d.amount), 0);
  const totalPending = allDisbursements.filter((d) => d.status === DisbursementStatus.Pending).reduce((sum, d) => sum + Number(d.amount), 0);
  const completedCount = allDisbursements.filter(
    (d) => d.status === DisbursementStatus.Completed
  ).length;
  const handleStatusFilter = (v) => {
    setStatusFilter(v);
    setPage(1);
  };
  const handleCurrencyFilter = (v) => {
    setCurrencyFilter(v);
    setPage(1);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Disbursements",
      subtitle: "All yield payments allocated to you from active Waqfs",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-6 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
          {
            label: "Total Received",
            value: `₦${totalCompleted.toLocaleString()}`,
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "h-5 w-5" }),
            ocid: "stat-total-received"
          },
          {
            label: "Disbursements Completed",
            value: completedCount,
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-5 w-5" }),
            ocid: "stat-count"
          },
          {
            label: "Pending Amount",
            value: totalPending > 0 ? `₦${totalPending.toLocaleString()}` : "—",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-5 w-5" }),
            ocid: "stat-pending"
          }
        ].map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: i * 0.08 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", "data-ocid": s.ocid, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-primary/10 p-2.5 text-primary shrink-0", children: s.icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-24 mb-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl font-bold text-foreground", children: s.value }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: s.label })
              ] })
            ] }) })
          },
          s.label
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5 bg-muted/40 rounded-full p-1", children: STATUS_FILTERS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => handleStatusFilter(opt.value),
              className: `px-3.5 py-1 rounded-full text-xs font-medium transition-smooth ${statusFilter === opt.value ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
              "data-ocid": `filter-status-${opt.value}`,
              children: opt.label
            },
            opt.value
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5 flex-wrap", children: CURRENCY_FILTERS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => handleCurrencyFilter(opt.value),
              className: `px-3 py-1 rounded-full text-xs font-medium transition-smooth border ${currencyFilter === opt.value ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"}`,
              "data-ocid": `filter-currency-${opt.value}`,
              children: opt.label
            },
            opt.value
          )) })
        ] }),
        !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          "Showing",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: filtered.length }),
          " ",
          "disbursement",
          filtered.length !== 1 ? "s" : "",
          statusFilter !== "all" || currencyFilter !== "all" ? " (filtered)" : ""
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-display flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { className: "h-4 w-4 text-primary" }),
            "Disbursement History"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0 mt-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }, i)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center justify-center py-16 text-center",
              "data-ocid": "empty-disbursements",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(StarOrnament, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground mt-2", children: "No disbursements found" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: statusFilter !== "all" || currencyFilter !== "all" ? "Try adjusting the filters above." : "Your yield allocations will appear here once distributed." })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/40", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Waqf" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Date" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Amount" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Currency" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Status" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Notes" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: paginated.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                DisbursementRow,
                {
                  disbursement: d,
                  waqfName: waqfNameMap.get(d.waqfId.toString())
                },
                d.id.toString()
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
                    "data-ocid": "pagination-prev",
                    "aria-label": "Previous page",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" })
                  }
                ),
                Array.from(
                  { length: Math.min(totalPages, 5) },
                  (_, i) => {
                    const pageNum = i + 1;
                    return /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setPage(pageNum),
                        className: `w-7 h-7 rounded text-xs font-medium transition-smooth ${clampedPage === pageNum ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`,
                        "data-ocid": `pagination-page-${pageNum}`,
                        children: pageNum
                      },
                      pageNum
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
                    "data-ocid": "pagination-next",
                    "aria-label": "Next page",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
                  }
                )
              ] })
            ] })
          ] }) })
        ] }),
        !isLoading && completedCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.3 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-display flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-4 w-4 text-primary" }),
                "Received by Currency"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [Currency.NGN, Currency.USD, Currency.GBP, Currency.EUR].map(
                (cur) => {
                  const total = allDisbursements.filter(
                    (d) => d.status === DisbursementStatus.Completed && d.currency === cur
                  ).reduce((sum, d) => sum + Number(d.amount), 0);
                  if (total === 0) return null;
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "yield-summary",
                      "data-ocid": `currency-total-${cur}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Badge,
                          {
                            variant: "outline",
                            className: "text-xs font-mono mb-1",
                            children: cur
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-sm", children: formatCurrency(BigInt(total), cur) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "received" })
                      ]
                    },
                    cur
                  );
                }
              ) }) })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-primary/20 bg-primary/5 p-4 flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-5 w-5 text-primary shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "How yield disbursements work" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed", children: "Yield from Shariah-compliant investments is accrued in each Waqf's portfolio. The Admin manually triggers disbursements to named beneficiaries according to the Waqf deed's allocation percentages. The original corpus is never distributed — only the yield." })
          ] })
        ] })
      ] })
    }
  );
}
export {
  BeneficiaryDisbursementsPage as default
};
