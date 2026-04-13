import { r as reactExports, j as jsxRuntimeExports } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { C as Card, b as CardHeader, a as CardContent } from "./card-qKIuzWMM.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BndN302w.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-B63pxnC9.js";
import { L as Layout } from "./Layout-Bty2-QRa.js";
import { A as ArrowDownLeft, C as ContributionTable, a as ContributionForm } from "./ContributionTable-XVqMRCBk.js";
import { u as useMyWaqfs, b as useContributions, a as useMyContributions } from "./useWaqfs-mm6f_p4O.js";
import { g as generateSampleWaqfs, c as generateSampleContributions } from "./sampleData-Dwlfrh5p.js";
import { m as motion } from "./proxy-BQgOXp39.js";
import { C as CirclePlus } from "./circle-plus-CyEjPzZC.js";
import { c as createLucideIcon } from "./x-BokeXKHc.js";
import { H as History } from "./history-DN8mAy-Q.js";
import { C as Coins } from "./coins-DGrsjbUW.js";
import { C as CircleCheck } from "./circle-check-Cp1A7dip.js";
import { C as CircleX } from "./circle-x-CvBaRe9y.js";
import { C as Clock } from "./clock-Ce7VK6Hr.js";
import "./index-C18hCNjy.js";
import "./index-C315ZKXR.js";
import "./index-DyAPvYuF.js";
import "./index-DfeCb--O.js";
import "./index-DfaodXJo.js";
import "./input-BIbW73hK.js";
import "./label-BC6NFawe.js";
import "./select-DyCn8EmA.js";
import "./index-CslqWXfd.js";
import "./chevron-up-DNiBIG-X.js";
import "./textarea-DN6e-g49.js";
import "./loader-circle-C5j-HC5B.js";
import "./upload-B7SZYnjn.js";
import "./arrow-left-D-igSowD.js";
import "./table-CYm2ED7u.js";
import "./useMutation-Cu0zlA2H.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }],
  ["path", { d: "M14 4h7", key: "3xa0d5" }],
  ["path", { d: "M14 9h7", key: "1icrd9" }],
  ["path", { d: "M14 15h7", key: "1mj8o2" }],
  ["path", { d: "M14 20h7", key: "11slyb" }]
];
const LayoutList = createLucideIcon("layout-list", __iconNode);
const CURRENCY_SYMBOLS = {
  NGN: "₦",
  USD: "$",
  GBP: "£",
  EUR: "€"
};
function getStatusLabel(status) {
  if (!status) return "Pending";
  const key = typeof status === "object" ? Object.keys(status)[0] : String(status);
  return key;
}
function PaymentStatusBadge({ status }) {
  const label = getStatusLabel(status);
  if (label === "Completed") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "gap-1 bg-primary/10 text-primary border border-primary/30 hover:bg-primary/10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3" }),
      "Completed"
    ] });
  }
  if (label === "Failed") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "gap-1 bg-destructive/10 text-destructive border border-destructive/30 hover:bg-destructive/10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3 w-3" }),
      "Failed"
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "gap-1 bg-amber-500/10 text-amber-600 border border-amber-500/30 hover:bg-amber-500/10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
    "Pending"
  ] });
}
function getPaymentMethodLabel(method) {
  if (!method) return "—";
  const key = typeof method === "object" ? Object.keys(method)[0] : String(method);
  if (key === "Card") return "Debit Card";
  if (key === "BankTransferLocal") return "Bank Transfer (Local)";
  if (key === "BankTransferInternational")
    return "Bank Transfer (International)";
  return key;
}
function WaqfContributionsRow({
  waqf,
  idx,
  fallbackContributions
}) {
  const { data: liveContribs } = useContributions(waqf.id);
  const contributions = liveContribs && liveContribs.length > 0 ? liveContribs : fallbackContributions.filter((c) => c.waqfId === waqf.id);
  const total = contributions.reduce((sum, c) => sum + Number(c.amount), 0);
  const sym = CURRENCY_SYMBOLS[waqf.currency] ?? waqf.currency;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: idx * 0.1 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-2 flex-row items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-heading text-base font-bold truncate", children: waqf.name }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 font-mono text-sm font-semibold text-primary shrink-0 bg-primary/10 rounded-md px-2.5 py-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { className: "h-3.5 w-3.5" }),
            sym,
            total.toLocaleString(),
            " total"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0", children: contributions.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground italic py-4 text-center", children: "No contributions recorded for this waqf." }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ContributionTable, { contributions }) })
      ] })
    }
  );
}
function ContributionHistoryView({
  waqfs,
  fallbackContributions
}) {
  const { data: myContributions } = useMyContributions();
  const rows = reactExports.useMemo(() => {
    const waqfNameMap = {};
    for (const w of waqfs) {
      waqfNameMap[w.id.toString()] = w.name;
    }
    const source = myContributions && myContributions.length > 0 ? myContributions : fallbackContributions;
    return source.map((c) => ({
      id: c.id,
      waqfName: waqfNameMap[c.waqfId.toString()] ?? `Waqf #${c.waqfId}`,
      date: new Date(Number(c.timestamp) / 1e6),
      amount: Number(c.amount),
      currency: c.currency,
      paymentMethod: c.paymentMethod,
      paymentStatus: c.paymentStatus
    })).sort((a, b) => b.date.getTime() - a.date.getTime());
  }, [myContributions, fallbackContributions, waqfs]);
  if (rows.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-16 text-center gap-3",
        "data-ocid": "contribution-history-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "h-12 w-12 text-muted-foreground/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-semibold text-foreground", children: "No contribution history yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: "Once you make contributions to any waqf, they will appear here with their payment status." })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      "data-ocid": "contribution-history-table",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/40 border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Waqf" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Date" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Amount" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide hidden sm:table-cell", children: "Method" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Status" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map((row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: `border-b border-border last:border-0 transition-colors hover:bg-muted/20 ${idx % 2 === 0 ? "bg-background" : "bg-muted/10"}`,
              "data-ocid": `history-row-${row.id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground max-w-[160px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate block", children: row.waqfName }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground whitespace-nowrap", children: row.date.toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric"
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right font-mono font-semibold text-foreground whitespace-nowrap", children: [
                  CURRENCY_SYMBOLS[row.currency] ?? row.currency,
                  row.amount.toLocaleString()
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden sm:table-cell text-xs", children: getPaymentMethodLabel(row.paymentMethod) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentStatusBadge, { status: row.paymentStatus }) })
              ]
            },
            row.id.toString()
          )) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-2.5 bg-muted/20 border-t border-border flex items-center justify-between text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            rows.length,
            " contribution",
            rows.length !== 1 ? "s" : "",
            " total"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block h-2 w-2 rounded-full bg-amber-400" }),
              "Pending Admin review"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block h-2 w-2 rounded-full bg-primary" }),
              "Confirmed"
            ] })
          ] })
        ] })
      ] })
    }
  );
}
function ContributionFormModal({
  open,
  onClose,
  waqfs
}) {
  var _a;
  const [selectedWaqfId, setSelectedWaqfId] = reactExports.useState(
    ((_a = waqfs[0]) == null ? void 0 : _a.id.toString()) ?? ""
  );
  const selectedWaqf = waqfs.find((w) => w.id.toString() === selectedWaqfId);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md w-full p-0 overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { className: "bg-card border-b border-border px-6 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "text-heading text-base font-bold flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-5 w-5 text-primary" }),
        "Add Contribution"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-2", children: "Select waqf:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: waqfs.map((w) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setSelectedWaqfId(w.id.toString()),
            className: `text-xs rounded-full px-3 py-1 border transition-smooth ${selectedWaqfId === w.id.toString() ? "bg-primary text-primary-foreground border-primary" : "bg-muted text-muted-foreground border-border hover:border-primary/40"}`,
            "data-ocid": `waqf-tab-${w.id}`,
            children: w.name
          },
          w.id.toString()
        )) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4", children: selectedWaqf ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      ContributionForm,
      {
        waqfId: selectedWaqf.id,
        defaultCurrency: selectedWaqf.currency,
        onSuccess: onClose
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-6", children: "No waqfs available. Create a waqf first." }) })
  ] }) });
}
function ContributionsPage() {
  const { data: waqfsData, isLoading } = useMyWaqfs();
  const [formOpen, setFormOpen] = reactExports.useState(false);
  const waqfs = waqfsData && waqfsData.length > 0 ? waqfsData : generateSampleWaqfs();
  const sampleContributions = generateSampleContributions();
  const totalWaqfsTracked = waqfs.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "Contributions",
      subtitle: "Transaction history across all your waqf endowments",
      actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          className: "gap-1.5",
          onClick: () => setFormOpen(true),
          "data-ocid": "add-contribution-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-4 w-4" }),
            "Add Contribution"
          ]
        }
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              className: "rounded-xl border border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5 p-5 flex items-center gap-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-full bg-primary/10 p-3 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownLeft, { className: "h-6 w-6" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-wide text-muted-foreground font-medium", children: "Total Contributions (all waqfs)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-bold font-mono text-foreground mt-0.5", children: [
                    totalWaqfsTracked,
                    " waqf",
                    totalWaqfsTracked !== 1 ? "s" : "",
                    " ",
                    "tracked"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    className: "gap-1.5 border-primary/30 text-primary hover:bg-primary/5",
                    onClick: () => setFormOpen(true),
                    "data-ocid": "add-contribution-banner-btn",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-4 w-4" }),
                      "Add Contribution"
                    ]
                  }
                ) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "by-waqf", "data-ocid": "contributions-tabs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                TabsTrigger,
                {
                  value: "by-waqf",
                  className: "gap-1.5",
                  "data-ocid": "tab-by-waqf",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutList, { className: "h-3.5 w-3.5" }),
                    "By Waqf"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                TabsTrigger,
                {
                  value: "history",
                  className: "gap-1.5",
                  "data-ocid": "tab-history",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "h-3.5 w-3.5" }),
                    "Contribution History"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "by-waqf", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 rounded-xl" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-5", children: waqfs.map((waqf, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              WaqfContributionsRow,
              {
                waqf,
                idx,
                fallbackContributions: sampleContributions
              },
              waqf.id.toString()
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "history", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 rounded-xl" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              ContributionHistoryView,
              {
                waqfs,
                fallbackContributions: sampleContributions
              }
            ) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ContributionFormModal,
          {
            open: formOpen,
            onClose: () => setFormOpen(false),
            waqfs
          }
        )
      ]
    }
  );
}
export {
  ContributionsPage as default
};
