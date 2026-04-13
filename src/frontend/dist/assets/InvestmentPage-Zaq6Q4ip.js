import { j as jsxRuntimeExports, I as InstrumentType, r as reactExports, D as DisbursementStatus, C as Currency, b as ue, l as useQueryClient, c as createActor, W as WaqfStatus, m as RebalanceStatus, d as Link, T as TriggerSource } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-qKIuzWMM.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { T as TrendingUp, L as Layout, f as ChartLine } from "./Layout-Bty2-QRa.js";
import { L as Label } from "./label-BC6NFawe.js";
import { S as Separator } from "./separator-Du7EKTTi.js";
import { u as useCreateDisbursement, a as useDisbursementsByWaqf } from "./useBeneficiary-hXdnHzAB.js";
import { c as createLucideIcon, X, b as useQuery, u as useActor } from "./x-BokeXKHc.js";
import { T as Textarea } from "./textarea-DN6e-g49.js";
import { u as useMutation } from "./useMutation-Cu0zlA2H.js";
import { C as CirclePlus } from "./circle-plus-CyEjPzZC.js";
import { T as Trash2 } from "./trash-2-BgXXx54b.js";
import { g as useAllWaqfs } from "./useWaqfs-mm6f_p4O.js";
import { g as generateSampleWaqfs, f as generateSampleRebalanceRecords, h as generateSampleGlobalRebalanceConfig, i as generateSampleTriggerHistory } from "./sampleData-Dwlfrh5p.js";
import { C as ChartColumn, Z as Zap } from "./zap-6we0COis.js";
import { C as Coins } from "./coins-DGrsjbUW.js";
import { R as RefreshCw } from "./refresh-cw-DfKsLkvJ.js";
import { m as motion } from "./proxy-BQgOXp39.js";
import { C as CircleCheck } from "./circle-check-Cp1A7dip.js";
import { S as Save } from "./save-DK9D_wri.js";
import { C as CircleAlert } from "./circle-alert-BcOVKzrg.js";
import { H as History } from "./history-DN8mAy-Q.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M20 7h-9", key: "3s1dr2" }],
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
];
const Settings2 = createLucideIcon("settings-2", __iconNode);
const INSTRUMENT_CONFIG = {
  [InstrumentType.Murabaha]: {
    label: "Murabaha",
    className: "bg-accent/15 text-accent-foreground border-accent/30"
  },
  [InstrumentType.Sukuk]: {
    label: "Sukuk",
    className: "bg-primary/10 text-primary border-primary/20"
  },
  [InstrumentType.Ijara]: {
    label: "Ijara",
    className: "bg-chart-3/10 text-foreground border-chart-3/20 bg-sky-100 text-sky-800 border-sky-200"
  },
  [InstrumentType.Musharakah]: {
    label: "Musharakah",
    className: "bg-purple-100 text-purple-800 border-purple-200"
  },
  [InstrumentType.CommodityMurabaha]: {
    label: "Commodity Murabaha",
    className: "bg-orange-100 text-orange-800 border-orange-200"
  }
};
function InstrumentBadge({
  type,
  className = ""
}) {
  const config = INSTRUMENT_CONFIG[type];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Badge,
    {
      variant: "outline",
      className: `text-xs font-medium whitespace-nowrap ${config.className} ${className}`,
      children: config.label
    }
  );
}
function formatCurrency$1(amount, currency) {
  const num = Number(amount);
  const symbols = {
    [Currency.NGN]: "₦",
    [Currency.USD]: "$",
    [Currency.GBP]: "£",
    [Currency.EUR]: "€"
  };
  return `${symbols[currency] ?? ""}${num.toLocaleString()}`;
}
function formatDate$1(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
function PortfolioDetailModal({
  open,
  onClose,
  waqf
}) {
  var _a, _b;
  const dialogRef = reactExports.useRef(null);
  const createDisbursement = useCreateDisbursement();
  const { data: existingDisbursements, isLoading: disbLoading } = useDisbursementsByWaqf((waqf == null ? void 0 : waqf.id) ?? null);
  const [disbRows, setDisbRows] = reactExports.useState([]);
  reactExports.useEffect(() => {
    var _a2, _b2;
    if (open) {
      (_a2 = dialogRef.current) == null ? void 0 : _a2.showModal();
      if (waqf) {
        setDisbRows(
          waqf.beneficiaries.map((b) => ({ beneficiary: b, amount: "" }))
        );
      }
    } else {
      (_b2 = dialogRef.current) == null ? void 0 : _b2.close();
    }
  }, [open, waqf]);
  function updateAmount(idx, value) {
    setDisbRows(
      (prev) => prev.map((r, i) => i === idx ? { ...r, amount: value } : r)
    );
  }
  async function handleDistribute(row) {
    if (!waqf || !row.amount || Number(row.amount) <= 0) {
      ue.error("Enter a valid amount.");
      return;
    }
    const MOCK_PRINCIPAL = {
      toText: () => "aaaaa-aa",
      isAnonymous: () => false,
      toUint8Array: () => new Uint8Array(),
      compareTo: () => "eq",
      toJSON: () => "aaaaa-aa",
      toString: () => "aaaaa-aa"
    };
    createDisbursement.mutate(
      {
        waqfId: waqf.id,
        beneficiaryPrincipal: MOCK_PRINCIPAL,
        amount: BigInt(Math.round(Number(row.amount) * 100)),
        currency: waqf.currency,
        notes: `Yield disbursement to ${row.beneficiary.name} (${row.beneficiary.relationship})`
      },
      {
        onSuccess: () => {
          ue.success(`Disbursement created for ${row.beneficiary.name}.`);
          updateAmount(
            disbRows.findIndex((r) => r.beneficiary === row.beneficiary),
            ""
          );
        },
        onError: () => ue.error("Failed to create disbursement.")
      }
    );
  }
  if (!waqf) return null;
  const totalYield = waqf.portfolio.reduce(
    (sum, e) => sum + Number(e.yieldAccrued),
    0
  );
  const totalValue = waqf.portfolio.reduce(
    (sum, e) => sum + Number(e.currentValue),
    0
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "dialog",
    {
      ref: dialogRef,
      className: "fixed inset-0 z-50 m-auto w-full max-w-2xl rounded-2xl border border-border bg-card p-0 shadow-2xl backdrop:bg-black/50 max-h-[90vh] overflow-hidden flex flex-col",
      onClose,
      "data-ocid": "portfolio-detail-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between border-b border-border px-6 py-4 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-foreground truncate", children: waqf.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "text-xs bg-primary/10 text-primary border-primary/20", children: [
                waqf.waqfType,
                " Waqf"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                waqf.portfolio.length,
                " instruments"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              "aria-label": "Close modal",
              className: "rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth shrink-0 ml-3",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-y-auto flex-1 p-6 space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-muted/30 p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Total Portfolio Value" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground mt-0.5", children: totalValue > 0 ? formatCurrency$1(
                BigInt(totalValue),
                ((_a = waqf.portfolio[0]) == null ? void 0 : _a.currency) ?? waqf.currency
              ) : formatCurrency$1(waqf.corpusAmount, waqf.currency) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-primary/20 bg-primary/5 p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Total Yield Accrued" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-primary mt-0.5", children: totalYield > 0 ? `+${formatCurrency$1(BigInt(totalYield), ((_b = waqf.portfolio[0]) == null ? void 0 : _b.currency) ?? waqf.currency)}` : "Accruing…" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-foreground text-sm mb-3 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-4 w-4 text-primary" }),
              "Portfolio Holdings"
            ] }),
            waqf.portfolio.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-muted/20 py-8 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No portfolio entries yet." }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/40 border-b border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Instrument" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Invested" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Current Value" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Yield" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground hidden sm:table-cell", children: "Date" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: waqf.portfolio.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "border-b border-border last:border-0 hover:bg-muted/20",
                  "data-ocid": "portfolio-detail-row",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(InstrumentBadge, { type: entry.instrumentType }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right text-xs font-medium text-foreground", children: formatCurrency$1(entry.amountInvested, entry.currency) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right text-xs text-foreground", children: formatCurrency$1(entry.currentValue, entry.currency) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right text-xs font-semibold text-primary", children: [
                      "+",
                      formatCurrency$1(entry.yieldAccrued, entry.currency)
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right text-xs text-muted-foreground hidden sm:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-3 w-3" }),
                      formatDate$1(entry.dateInvested)
                    ] }) })
                  ]
                },
                `${entry.instrumentType}-${i}`
              )) })
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm mb-1 flex items-center gap-2", children: "Distribute Yield to Beneficiaries" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "Yield distribution is a manual Admin action. Enter amounts and submit individually. No auto-triggering of beneficiary claims." }),
            disbLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-3/4" })
            ] }) : existingDisbursements && existingDisbursements.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 rounded-lg border border-border overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/40 px-3 py-2 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground", children: "Recent Disbursements" }) }),
              existingDisbursements.slice(0, 3).map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center justify-between px-3 py-2 border-b border-border last:border-0",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-foreground truncate max-w-[60%]", children: d.notes ?? "Disbursement" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground", children: formatCurrency$1(d.amount, d.currency) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Badge,
                        {
                          className: d.status === DisbursementStatus.Completed ? "text-xs bg-primary/10 text-primary border-primary/20" : "text-xs bg-accent/15 text-accent-foreground border-accent/30",
                          children: d.status
                        }
                      )
                    ] })
                  ]
                },
                d.id.toString()
              ))
            ] }) : null,
            waqf.beneficiaries.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No beneficiaries configured for this waqf." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: disbRows.map((row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "rounded-lg border border-border bg-muted/20 p-3",
                "data-ocid": "disbursement-row",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between gap-3 mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: row.beneficiary.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      row.beneficiary.relationship,
                      " ·",
                      " ",
                      Number(row.beneficiary.allocationPct),
                      "% allocation"
                    ] })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: `disb-amount-${idx}`, className: "sr-only", children: [
                        "Amount for ",
                        row.beneficiary.name
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          id: `disb-amount-${idx}`,
                          type: "number",
                          min: "0",
                          step: "0.01",
                          placeholder: `Amount in ${waqf.currency}`,
                          value: row.amount,
                          onChange: (e) => updateAmount(idx, e.target.value),
                          className: "w-full rounded border border-input bg-background px-3 py-1.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                          "data-ocid": "disbursement-amount-input"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "button",
                        size: "sm",
                        onClick: () => handleDistribute(row),
                        disabled: createDisbursement.isPending || !row.amount,
                        className: "text-xs shrink-0",
                        "data-ocid": "disbursement-submit-btn",
                        children: "Distribute"
                      }
                    )
                  ] })
                ]
              },
              `disb-${row.beneficiary.name}-${idx}`
            )) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border px-6 py-4 shrink-0 flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            onClick: onClose,
            "data-ocid": "portfolio-modal-close",
            children: "Close"
          }
        ) })
      ]
    }
  );
}
function useBackend() {
  return useActor(createActor);
}
function useProposeRebalance() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Not connected");
      return actor.proposeRebalance(req);
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({
        queryKey: ["rebalances", variables.waqfId.toString()]
      });
      qc.invalidateQueries({ queryKey: ["waqfs"] });
    }
  });
}
function useApproveRebalance() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      notes
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.approveRebalance(id, notes);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["rebalances"] });
    }
  });
}
function useExecuteRebalance() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      return actor.executeRebalance(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["rebalances"] });
      qc.invalidateQueries({ queryKey: ["waqfs"] });
    }
  });
}
function useGlobalRebalanceConfig() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["globalRebalanceConfig"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getGlobalRebalanceConfig();
    },
    enabled: !!actor && !isFetching
  });
}
function useSetGlobalRebalanceConfig() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (thresholds) => {
      if (!actor) throw new Error("Not connected");
      return actor.setGlobalRebalanceConfig(thresholds);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["globalRebalanceConfig"] });
    }
  });
}
function useRunDriftCheck() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.runDriftCheck();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["rebalances"] });
      qc.invalidateQueries({ queryKey: ["triggerHistory"] });
      qc.invalidateQueries({ queryKey: ["waqfs"] });
    }
  });
}
function useTriggerHistory(waqfId) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["triggerHistory", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTriggerHistory(null);
    },
    enabled: !!actor && !isFetching
  });
}
const INSTRUMENT_OPTIONS = [
  { value: InstrumentType.Sukuk, label: "Sukuk" },
  { value: InstrumentType.Murabaha, label: "Murabaha" },
  { value: InstrumentType.Ijara, label: "Ijara" },
  { value: InstrumentType.Musharakah, label: "Musharakah" },
  { value: InstrumentType.CommodityMurabaha, label: "Commodity Murabaha" }
];
const CURRENCY_OPTIONS = [
  { value: Currency.NGN, label: "NGN (₦)" },
  { value: Currency.USD, label: "USD ($)" },
  { value: Currency.GBP, label: "GBP (£)" },
  { value: Currency.EUR, label: "EUR (€)" }
];
function ProposeRebalanceModal({
  open,
  onClose,
  waqfs
}) {
  var _a;
  const dialogRef = reactExports.useRef(null);
  const firstFocusRef = reactExports.useRef(null);
  const proposeRebalance = useProposeRebalance();
  const activeWaqfs = waqfs.filter((w) => w.status === WaqfStatus.Active);
  const [selectedWaqfId, setSelectedWaqfId] = reactExports.useState(
    ((_a = activeWaqfs[0]) == null ? void 0 : _a.id.toString()) ?? ""
  );
  const [rows, setRows] = reactExports.useState([
    {
      instrumentType: InstrumentType.Sukuk,
      amount: "",
      currency: Currency.NGN
    }
  ]);
  const [notes, setNotes] = reactExports.useState("");
  reactExports.useEffect(() => {
    var _a2, _b, _c;
    if (open) {
      (_a2 = dialogRef.current) == null ? void 0 : _a2.showModal();
      setTimeout(() => {
        var _a3;
        return (_a3 = firstFocusRef.current) == null ? void 0 : _a3.focus();
      }, 50);
      setSelectedWaqfId(((_b = activeWaqfs[0]) == null ? void 0 : _b.id.toString()) ?? "");
      setRows([
        {
          instrumentType: InstrumentType.Sukuk,
          amount: "",
          currency: Currency.NGN
        }
      ]);
      setNotes("");
    } else {
      (_c = dialogRef.current) == null ? void 0 : _c.close();
    }
  }, [open, activeWaqfs]);
  function addRow() {
    setRows((prev) => [
      ...prev,
      {
        instrumentType: InstrumentType.Murabaha,
        amount: "",
        currency: Currency.NGN
      }
    ]);
  }
  function removeRow(idx) {
    setRows((prev) => prev.filter((_, i) => i !== idx));
  }
  function updateRow(idx, patch) {
    setRows((prev) => prev.map((r, i) => i === idx ? { ...r, ...patch } : r));
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (!selectedWaqfId) {
      ue.error("Please select a waqf.");
      return;
    }
    const validRows = rows.filter((r) => r.amount.trim() !== "");
    if (validRows.length === 0) {
      ue.error("At least one instrument allocation is required.");
      return;
    }
    const now = BigInt(Date.now()) * BigInt(1e6);
    proposeRebalance.mutate(
      {
        waqfId: BigInt(selectedWaqfId),
        instruments: validRows.map((r) => ({
          instrumentType: r.instrumentType,
          amountInvested: BigInt(Math.round(Number(r.amount) * 100)),
          currency: r.currency,
          dateInvested: now,
          currentValue: BigInt(Math.round(Number(r.amount) * 100)),
          yieldAccrued: BigInt(0)
        })),
        notes: notes.trim() || void 0
      },
      {
        onSuccess: () => {
          ue.success("Rebalance proposal submitted.");
          onClose();
        },
        onError: () => ue.error("Failed to submit proposal.")
      }
    );
  }
  if (!open) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "dialog",
    {
      ref: dialogRef,
      className: "fixed inset-0 z-50 m-auto w-full max-w-lg rounded-2xl border border-border bg-card p-0 shadow-2xl backdrop:bg-black/50",
      onClose,
      "data-ocid": "propose-rebalance-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border px-6 py-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-foreground", children: "Propose Portfolio Rebalance" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Shariah Board approval required before execution" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              "aria-label": "Close modal",
              className: "rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "p-6 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "rebalance-waqf-select", children: "Select Waqf" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                id: "rebalance-waqf-select",
                ref: firstFocusRef,
                value: selectedWaqfId,
                onChange: (e) => setSelectedWaqfId(e.target.value),
                className: "w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                "data-ocid": "rebalance-waqf-select",
                children: [
                  activeWaqfs.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "No active waqfs available" }),
                  activeWaqfs.map((w) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: w.id.toString(), children: [
                    w.name,
                    " (",
                    w.currency,
                    ")"
                  ] }, w.id.toString()))
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Instrument Allocations" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: addRow,
                  className: "flex items-center gap-1 text-xs text-primary hover:underline font-medium",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-3.5 w-3.5" }),
                    "Add instrument"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 max-h-52 overflow-y-auto pr-1", children: rows.map((row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-2 rounded-lg border border-border bg-muted/30 p-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "select",
                    {
                      value: row.instrumentType,
                      onChange: (e) => updateRow(idx, {
                        instrumentType: e.target.value
                      }),
                      className: "flex-1 rounded border border-input bg-background px-2 py-1.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring",
                      "aria-label": "Instrument type",
                      children: INSTRUMENT_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o.value, children: o.label }, o.value))
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      type: "number",
                      min: "0",
                      step: "0.01",
                      placeholder: "Amount",
                      value: row.amount,
                      onChange: (e) => updateRow(idx, { amount: e.target.value }),
                      className: "w-28 rounded border border-input bg-background px-2 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring",
                      "aria-label": "Amount"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "select",
                    {
                      value: row.currency,
                      onChange: (e) => updateRow(idx, { currency: e.target.value }),
                      className: "w-20 rounded border border-input bg-background px-2 py-1.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring",
                      "aria-label": "Currency",
                      children: CURRENCY_OPTIONS.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.value, children: c.label }, c.value))
                    }
                  ),
                  rows.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => removeRow(idx),
                      "aria-label": "Remove row",
                      className: "rounded p-1 text-destructive hover:bg-destructive/10 transition-smooth",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                    }
                  )
                ]
              },
              `row-${row.instrumentType}-${idx}-${row.currency}`
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "rebalance-notes", children: "Admin Notes (optional)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "rebalance-notes",
                placeholder: "Rationale for rebalancing — e.g. reduce Ijara exposure, increase Sukuk allocation for stability.",
                value: notes,
                onChange: (e) => setNotes(e.target.value),
                rows: 3,
                className: "resize-none text-sm",
                "data-ocid": "rebalance-notes-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-primary/20 bg-primary/5 px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
              "Shariah compliance:",
              " "
            ] }),
            "This proposal will be reviewed by the Shariah Board before execution. Only Shariah-approved instruments are permitted."
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-3 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: onClose,
                "data-ocid": "rebalance-modal-cancel",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: proposeRebalance.isPending || !selectedWaqfId,
                "data-ocid": "rebalance-modal-submit",
                children: proposeRebalance.isPending ? "Submitting…" : "Submit Proposal"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function formatCurrency(amount, currency) {
  const num = Number(amount);
  const symbols = {
    [Currency.NGN]: "₦",
    [Currency.USD]: "$",
    [Currency.GBP]: "£",
    [Currency.EUR]: "€"
  };
  return `${symbols[currency] ?? ""}${num.toLocaleString()}`;
}
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
function portfolioSummary(portfolio) {
  if (portfolio.length === 0) return "No instruments";
  const total = portfolio.reduce((s, e) => s + Number(e.amountInvested), 0);
  if (total === 0) return portfolio.map((e) => e.instrumentType).join(" · ");
  return portfolio.map((e) => {
    const pct = Math.round(Number(e.amountInvested) / total * 100);
    return `${e.instrumentType} ${pct}%`;
  }).join(" · ");
}
const WAQF_TYPE_COLORS = {
  Personal: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  Business: "bg-primary/10 text-primary border-primary/20",
  Family: "bg-accent/10 text-accent border-accent/20",
  Joint: "bg-muted text-foreground/70 border-border"
};
const STATUS_COLORS = {
  [RebalanceStatus.Proposed]: "bg-accent/15 text-accent-foreground border-accent/30",
  [RebalanceStatus.Approved]: "bg-primary/10 text-primary border-primary/20",
  [RebalanceStatus.Executed]: "bg-muted text-muted-foreground border-border"
};
const ALL_INSTRUMENTS = [
  InstrumentType.Sukuk,
  InstrumentType.Murabaha,
  InstrumentType.Ijara,
  InstrumentType.Musharakah,
  InstrumentType.CommodityMurabaha
];
const INSTRUMENT_LABELS = {
  [InstrumentType.Sukuk]: "Sukuk",
  [InstrumentType.Murabaha]: "Murabaha",
  [InstrumentType.Ijara]: "Ijara",
  [InstrumentType.Musharakah]: "Musharakah",
  [InstrumentType.CommodityMurabaha]: "Commodity Murabaha"
};
function TriggerSourceBadge({ source }) {
  if (source === TriggerSource.Automated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Badge,
      {
        variant: "outline",
        className: "text-xs bg-accent/15 text-accent border-accent/30 flex items-center gap-1 shrink-0",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-2.5 w-2.5" }),
          "Auto"
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Badge,
    {
      variant: "outline",
      className: "text-xs bg-primary/10 text-primary border-primary/20 flex items-center gap-1 shrink-0",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Settings2, { className: "h-2.5 w-2.5" }),
        "Manual"
      ]
    }
  );
}
function RebalanceCard({
  record,
  waqfs
}) {
  const approveRebalance = useApproveRebalance();
  const executeRebalance = useExecuteRebalance();
  const waqf = waqfs.find((w) => w.id === record.waqfId);
  function handleApprove() {
    approveRebalance.mutate(
      { id: record.id, notes: null },
      {
        onSuccess: () => ue.success("Rebalance approved."),
        onError: () => ue.error("Failed to approve.")
      }
    );
  }
  function handleExecute() {
    executeRebalance.mutate(record.id, {
      onSuccess: () => ue.success("Rebalance executed."),
      onError: () => ue.error("Failed to execute.")
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border border-border bg-card p-4 space-y-3",
      "data-ocid": "rebalance-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: (waqf == null ? void 0 : waqf.name) ?? `Waqf #${record.waqfId.toString()}` }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
              record.instruments.length,
              " instruments · Proposed",
              " ",
              formatDate(record.proposedAt)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriggerSourceBadge, { source: record.triggerSource }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: `text-xs ${STATUS_COLORS[record.status]}`,
                children: record.status
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: record.instruments.map((inst, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-1",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(InstrumentBadge, { type: inst.instrumentType }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: formatCurrency(inst.amountInvested, inst.currency) })
            ]
          },
          `${inst.instrumentType}-${i}`
        )) }),
        record.adminNotes && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground bg-muted/40 rounded-lg p-2 leading-relaxed", children: record.adminNotes }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          record.status === RebalanceStatus.Proposed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              onClick: handleApprove,
              disabled: approveRebalance.isPending,
              className: "text-xs",
              "data-ocid": "rebalance-approve-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5 mr-1" }),
                "Approve"
              ]
            }
          ),
          record.status === RebalanceStatus.Approved && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              onClick: handleExecute,
              disabled: executeRebalance.isPending,
              className: "text-xs",
              "data-ocid": "rebalance-execute-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3.5 w-3.5 mr-1" }),
                "Execute"
              ]
            }
          ),
          record.status === RebalanceStatus.Executed && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5 text-primary" }),
            "Executed"
          ] })
        ] })
      ]
    }
  );
}
function ThresholdRow({
  instrument,
  min,
  max,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_80px_80px] gap-3 items-center py-2.5 border-b border-border last:border-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(InstrumentBadge, { type: instrument }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground hidden sm:inline", children: INSTRUMENT_LABELS[instrument] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "number",
          min: 0,
          max: 100,
          value: min,
          onChange: (e) => onChange(instrument, "min", Number(e.target.value)),
          className: "w-full rounded-md border border-input bg-background px-2 py-1 text-xs text-foreground text-right focus:outline-none focus:ring-1 focus:ring-primary",
          "data-ocid": "threshold-min-input"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground pointer-events-none", children: "%" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "number",
          min: 0,
          max: 100,
          value: max,
          onChange: (e) => onChange(instrument, "max", Number(e.target.value)),
          className: "w-full rounded-md border border-input bg-background px-2 py-1 text-xs text-foreground text-right focus:outline-none focus:ring-1 focus:ring-primary",
          "data-ocid": "threshold-max-input"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground pointer-events-none", children: "%" })
    ] })
  ] });
}
function RebalanceTriggersPanel({ waqfs }) {
  const { data: backendConfig } = useGlobalRebalanceConfig();
  const { data: backendTriggers } = useTriggerHistory();
  const setConfig = useSetGlobalRebalanceConfig();
  const runDriftCheck = useRunDriftCheck();
  const config = backendConfig ?? generateSampleGlobalRebalanceConfig();
  const triggers = backendTriggers && backendTriggers.length > 0 ? backendTriggers : generateSampleTriggerHistory();
  const [thresholds, setThresholds] = reactExports.useState(() => {
    const map = {};
    for (const t of config.thresholds) {
      map[t.instrumentType] = { min: Number(t.minPct), max: Number(t.maxPct) };
    }
    for (const inst of ALL_INSTRUMENTS) {
      if (!map[inst]) map[inst] = { min: 5, max: 40 };
    }
    return map;
  });
  const [driftResults, setDriftResults] = reactExports.useState(null);
  function handleThresholdChange(instrument, field, val) {
    setThresholds((prev) => ({
      ...prev,
      [instrument]: { ...prev[instrument], [field]: val }
    }));
  }
  function handleSaveConfig() {
    const payload = ALL_INSTRUMENTS.map((inst) => ({
      instrumentType: inst,
      minPct: BigInt(thresholds[inst].min),
      maxPct: BigInt(thresholds[inst].max)
    }));
    setConfig.mutate(payload, {
      onSuccess: () => ue.success("Thresholds saved successfully."),
      onError: () => ue.error("Failed to save thresholds.")
    });
  }
  function handleRunDriftCheck() {
    runDriftCheck.mutate(void 0, {
      onSuccess: (results) => {
        setDriftResults(results);
        const drifted = results.filter((r) => r.hasDrift).length;
        if (drifted > 0) {
          ue.success(
            `Drift detected in ${drifted} portfolio(s). Rebalance proposal(s) auto-created.`
          );
        } else {
          ue.success("No drift detected. All portfolios within thresholds.");
        }
      },
      onError: () => ue.error("Drift check failed.")
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "threshold-config-panel", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-base flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Settings2, { className: "h-4 w-4 text-primary" }),
              "Global Threshold Configuration"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Set min/max allocation % for each instrument. Portfolios drifting outside these bounds will trigger auto-rebalance proposals." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              onClick: handleRunDriftCheck,
              disabled: runDriftCheck.isPending,
              variant: "outline",
              className: "shrink-0 text-xs",
              "data-ocid": "run-drift-check-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3.5 w-3.5 mr-1.5" }),
                runDriftCheck.isPending ? "Checking…" : "Run Drift Check"
              ]
            }
          )
        ] }),
        config.updatedAt > BigInt(0) && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-2 pt-2 border-t border-border", children: [
          "Last updated: ",
          formatDate(config.updatedAt),
          " · by",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-foreground/70", children: [
            config.updatedBy.toText().slice(0, 14),
            "…"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-1 pt-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_80px_80px] gap-3 pb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold uppercase tracking-wide text-muted-foreground", children: "Instrument" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold uppercase tracking-wide text-muted-foreground text-right", children: "Min %" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold uppercase tracking-wide text-muted-foreground text-right", children: "Max %" })
        ] }),
        ALL_INSTRUMENTS.map((inst) => {
          var _a, _b;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            ThresholdRow,
            {
              instrument: inst,
              min: ((_a = thresholds[inst]) == null ? void 0 : _a.min) ?? 5,
              max: ((_b = thresholds[inst]) == null ? void 0 : _b.max) ?? 40,
              onChange: handleThresholdChange
            },
            inst
          );
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            onClick: handleSaveConfig,
            disabled: setConfig.isPending,
            className: "text-xs",
            "data-ocid": "save-thresholds-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "h-3.5 w-3.5 mr-1.5" }),
              setConfig.isPending ? "Saving…" : "Save Thresholds"
            ]
          }
        ) })
      ] })
    ] }),
    driftResults && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 6 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.25 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "card-elevated border-primary/20",
            "data-ocid": "drift-results-panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-4 w-4 text-accent" }),
                "Drift Check Results"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "space-y-2 pt-0", children: driftResults.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "No portfolios checked." }) : driftResults.map((r) => {
                const w = waqfs.find((wq) => wq.id === r.waqfId);
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: `flex items-start gap-3 rounded-lg p-2.5 ${r.hasDrift ? "bg-accent/10 border border-accent/20" : "bg-primary/5 border border-primary/10"}`,
                    children: [
                      r.hasDrift ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-4 w-4 text-accent shrink-0 mt-0.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-primary shrink-0 mt-0.5" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground", children: (w == null ? void 0 : w.name) ?? `Waqf #${r.waqfId}` }),
                        r.hasDrift ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1 mt-1", children: r.driftedInstruments.map((inst) => /* @__PURE__ */ jsxRuntimeExports.jsx(InstrumentBadge, { type: inst }, inst)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "All instruments within thresholds" }),
                        r.proposalId && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-accent mt-1", children: [
                          "Proposal #",
                          r.proposalId.toString(),
                          " auto-created"
                        ] })
                      ] })
                    ]
                  },
                  r.waqfId.toString()
                );
              }) })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "trigger-history-panel", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-base flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "h-4 w-4 text-primary" }),
          "Trigger History"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "All automated drift detections across waqf portfolios" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0", children: triggers.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-10 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "h-8 w-8 text-muted-foreground/30 mx-auto mb-2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "No drift triggers recorded yet." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Run a drift check to start tracking portfolio deviations." })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0 rounded-lg border border-border overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 border-b border-border px-4 py-2.5 hidden sm:grid sm:grid-cols-[1fr_auto_auto_auto] gap-4 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold uppercase tracking-wide text-muted-foreground", children: "Waqf / Detected" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold uppercase tracking-wide text-muted-foreground", children: "Drifted Instruments" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold uppercase tracking-wide text-muted-foreground", children: "Source" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold uppercase tracking-wide text-muted-foreground text-right", children: "Proposal" })
        ] }),
        triggers.map((trigger, idx) => {
          const w = waqfs.find((wq) => wq.id === trigger.waqfId);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: -6 },
              animate: { opacity: 1, x: 0 },
              transition: { delay: idx * 0.06 },
              className: "border-b border-border last:border-0 hover:bg-muted/20 transition-smooth",
              "data-ocid": "trigger-history-row",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:hidden p-4 space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: (w == null ? void 0 : w.name) ?? `Waqf #${trigger.waqfId}` }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: formatDate(trigger.detectedAt) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TriggerSourceBadge, { source: trigger.triggerSource })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1", children: trigger.driftedInstruments.map((inst) => /* @__PURE__ */ jsxRuntimeExports.jsx(InstrumentBadge, { type: inst }, inst)) }),
                  trigger.proposalId ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-primary font-medium", children: [
                    "Proposal #",
                    trigger.proposalId.toString(),
                    " created"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "No proposal generated" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden sm:grid sm:grid-cols-[1fr_auto_auto_auto] gap-4 items-center px-4 py-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: (w == null ? void 0 : w.name) ?? `Waqf #${trigger.waqfId}` }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: formatDate(trigger.detectedAt) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1 justify-start", children: trigger.driftedInstruments.map((inst) => /* @__PURE__ */ jsxRuntimeExports.jsx(InstrumentBadge, { type: inst }, inst)) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TriggerSourceBadge, { source: trigger.triggerSource }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right", children: trigger.proposalId ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-primary", children: [
                    "#",
                    trigger.proposalId.toString()
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "—" }) })
                ] })
              ]
            },
            trigger.id.toString()
          );
        })
      ] }) })
    ] })
  ] });
}
function AdminInvestmentPage() {
  const { data: backendWaqfs, isLoading } = useAllWaqfs();
  const waqfs = backendWaqfs && backendWaqfs.length > 0 ? backendWaqfs : generateSampleWaqfs();
  const activeWaqfs = waqfs.filter(
    (w) => w.status === WaqfStatus.Active && w.portfolio.length > 0
  );
  const rebalanceRecords = generateSampleRebalanceRecords();
  const pendingRebalances = rebalanceRecords.filter(
    (r) => r.status === RebalanceStatus.Proposed
  ).length;
  const totalPortfolioValue = waqfs.flatMap((w) => w.portfolio).reduce((sum, e) => sum + Number(e.currentValue), 0);
  const totalYield = waqfs.flatMap((w) => w.portfolio).reduce((sum, e) => sum + Number(e.yieldAccrued), 0);
  const [activeTab, setActiveTab] = reactExports.useState("portfolios");
  const [proposeOpen, setProposeOpen] = reactExports.useState(false);
  const [detailWaqf, setDetailWaqf] = reactExports.useState(null);
  const statCards = [
    {
      label: "Total Corpus Under Management",
      value: `₦${totalPortfolioValue.toLocaleString()}`,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-5 w-5" })
    },
    {
      label: "Total Yield Accrued",
      value: `₦${totalYield.toLocaleString()}`,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-5 w-5" })
    },
    {
      label: "Active Waqfs",
      value: activeWaqfs.length,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { className: "h-5 w-5" })
    },
    {
      label: "Pending Rebalances",
      value: pendingRebalances,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-5 w-5" })
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "Investment Portfolio",
      subtitle: "Monitor Waqf portfolios, manage rebalancing and yield distribution",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-6 space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: "Portfolio Management" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: () => setProposeOpen(true),
                className: "rebalance-action hidden sm:flex items-center gap-2",
                "data-ocid": "propose-rebalance-trigger",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-4 w-4" }),
                  "Propose Rebalance"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: statCards.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 8 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: i * 0.07 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", "data-ocid": "stat-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-primary/10 p-2.5 text-primary shrink-0", children: s.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-24 mb-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl font-bold text-foreground", children: s.value }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-tight", children: s.label })
                ] })
              ] }) })
            },
            s.label
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 p-1 bg-muted/40 rounded-xl w-fit border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setActiveTab("portfolios"),
                className: `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${activeTab === "portfolios" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
                "data-ocid": "tab-portfolios",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-4 w-4" }),
                  "Portfolios & Queue"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setActiveTab("triggers"),
                className: `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${activeTab === "triggers" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
                "data-ocid": "tab-triggers",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-4 w-4" }),
                  "Rebalance Triggers",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "text-[10px] bg-accent/15 text-accent border-accent/30 ml-1",
                      children: "Auto"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/admin/forecast",
                className: `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${activeTab === "forecast" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
                "data-ocid": "tab-forecast",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChartLine, { className: "h-4 w-4" }),
                  "Yield Forecasting",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "text-[10px] bg-primary/10 text-primary border-primary/20 ml-1",
                      children: "25yr"
                    }
                  )
                ]
              }
            )
          ] }),
          activeTab === "portfolios" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-base font-bold text-foreground flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-4 w-4 text-primary" }),
                  "Active Waqf Portfolios"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  activeWaqfs.length,
                  " waqfs with holdings"
                ] })
              ] }),
              isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full" }, i)) }) : activeWaqfs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "py-12 text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-10 w-10 text-muted-foreground/30 mx-auto mb-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "No active portfolios" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Active Waqfs with portfolio entries will appear here." })
              ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border overflow-hidden", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 border-b border-border px-4 py-3 hidden sm:grid sm:grid-cols-[1fr_auto_auto_auto_auto] gap-4 items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground", children: "Waqf" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground", children: "Type" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground text-right", children: "Instruments" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground text-right", children: "Portfolio Value" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground text-right", children: "Yield" })
                ] }),
                activeWaqfs.map((waqf, idx) => {
                  var _a;
                  const totalVal = waqf.portfolio.reduce(
                    (s, e) => s + Number(e.currentValue),
                    0
                  );
                  const totalYieldWaqf = waqf.portfolio.reduce(
                    (s, e) => s + Number(e.yieldAccrued),
                    0
                  );
                  const currency = ((_a = waqf.portfolio[0]) == null ? void 0 : _a.currency) ?? waqf.currency;
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0, x: -8 },
                      animate: { opacity: 1, x: 0 },
                      transition: { delay: idx * 0.06 },
                      className: "border-b border-border last:border-0 hover:bg-muted/20 transition-smooth",
                      "data-ocid": "portfolio-table-row",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:hidden p-4 space-y-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground truncate", children: waqf.name }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: portfolioSummary(waqf.portfolio) })
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Badge,
                              {
                                variant: "outline",
                                className: `text-xs shrink-0 ${WAQF_TYPE_COLORS[waqf.waqfType] ?? "bg-muted text-muted-foreground border-border"}`,
                                children: waqf.waqfType
                              }
                            )
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: formatCurrency(BigInt(totalVal), currency) }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-primary", children: [
                              "+",
                              formatCurrency(BigInt(totalYieldWaqf), currency)
                            ] })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Button,
                            {
                              size: "sm",
                              variant: "outline",
                              onClick: () => setDetailWaqf(waqf),
                              className: "w-full text-xs",
                              "data-ocid": "manage-portfolio-btn",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "h-3.5 w-3.5 mr-1.5" }),
                                "Manage Portfolio"
                              ]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden sm:grid sm:grid-cols-[1fr_auto_auto_auto_auto] gap-4 items-center px-4 py-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground truncate", children: waqf.name }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 truncate", children: portfolioSummary(waqf.portfolio) })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Badge,
                            {
                              variant: "outline",
                              className: `text-xs whitespace-nowrap ${WAQF_TYPE_COLORS[waqf.waqfType] ?? "bg-muted text-muted-foreground border-border"}`,
                              children: waqf.waqfType
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 flex-wrap justify-end", children: [
                            [
                              ...new Set(
                                waqf.portfolio.map(
                                  (e) => e.instrumentType
                                )
                              )
                            ].slice(0, 2).map((type) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                              InstrumentBadge,
                              {
                                type
                              },
                              type
                            )),
                            waqf.portfolio.length > 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground self-center", children: [
                              "+",
                              waqf.portfolio.length - 2
                            ] })
                          ] }) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground text-right whitespace-nowrap", children: formatCurrency(BigInt(totalVal), currency) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-primary whitespace-nowrap", children: [
                              "+",
                              formatCurrency(BigInt(totalYieldWaqf), currency)
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              Button,
                              {
                                size: "sm",
                                variant: "outline",
                                onClick: () => setDetailWaqf(waqf),
                                className: "text-xs mt-1",
                                "data-ocid": "manage-portfolio-btn",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "h-3 w-3 mr-1" }),
                                  "Manage"
                                ]
                              }
                            )
                          ] })
                        ] })
                      ]
                    },
                    waqf.id.toString()
                  );
                })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-base font-bold text-foreground flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-4 w-4 text-primary" }),
                  "Rebalance Queue"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    onClick: () => setProposeOpen(true),
                    className: "text-xs sm:hidden",
                    "data-ocid": "propose-rebalance-trigger-sm",
                    children: "+ Propose"
                  }
                )
              ] }),
              rebalanceRecords.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "py-10 text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-8 w-8 text-muted-foreground/30 mx-auto mb-2" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "No proposals yet." })
              ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: rebalanceRecords.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, y: 6 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.1 },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(RebalanceCard, { record: r, waqfs })
                },
                r.id.toString()
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "geometric-accent-star rounded-xl border border-primary/20 bg-primary/5 p-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground mb-1", children: "Shariah-Compliant Instruments Only" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "All portfolio instruments are pre-approved: Sukuk, Murabaha, Ijara, Musharakah, and Commodity Murabaha. Rebalances require Shariah Board approval before execution." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 flex flex-wrap gap-1.5", children: ALL_INSTRUMENTS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(InstrumentBadge, { type: t }, t)) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-sm font-display", children: "Rebalance Summary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "space-y-2 pt-0", children: [
                  {
                    label: "Proposed",
                    count: rebalanceRecords.filter(
                      (r) => r.status === RebalanceStatus.Proposed
                    ).length,
                    color: "text-accent"
                  },
                  {
                    label: "Approved",
                    count: rebalanceRecords.filter(
                      (r) => r.status === RebalanceStatus.Approved
                    ).length,
                    color: "text-primary"
                  },
                  {
                    label: "Executed",
                    count: rebalanceRecords.filter(
                      (r) => r.status === RebalanceStatus.Executed
                    ).length,
                    color: "text-muted-foreground"
                  }
                ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center justify-between",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: item.label }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `text-sm font-bold font-display ${item.color}`,
                          children: item.count
                        }
                      )
                    ]
                  },
                  item.label
                )) })
              ] })
            ] })
          ] }),
          activeTab === "triggers" && /* @__PURE__ */ jsxRuntimeExports.jsx(RebalanceTriggersPanel, { waqfs })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ProposeRebalanceModal,
          {
            open: proposeOpen,
            onClose: () => setProposeOpen(false),
            waqfs
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          PortfolioDetailModal,
          {
            open: detailWaqf !== null,
            onClose: () => setDetailWaqf(null),
            waqf: detailWaqf
          }
        )
      ]
    }
  );
}
export {
  AdminInvestmentPage as default
};
