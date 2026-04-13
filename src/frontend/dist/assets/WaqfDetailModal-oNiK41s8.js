import { r as reactExports, e as WaqfType, j as jsxRuntimeExports, f as cn, d as Link } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { C as Card, b as CardHeader, a as CardContent } from "./card-qKIuzWMM.js";
import { b as generateSampleSuccessionRules, c as generateSampleContributions } from "./sampleData-Dwlfrh5p.js";
import { S as StatusBadge } from "./StatusBadge-BgRTK3xg.js";
import { U as Users } from "./users-8E-gWJyb.js";
import { H as House } from "./house-Q96qfSv8.js";
import { B as Briefcase } from "./briefcase-CZ77Rh2B.js";
import { U as User } from "./user-D4RUTJhY.js";
import { C as ChevronDown } from "./chevron-up-DNiBIG-X.js";
import { C as Coins } from "./coins-DGrsjbUW.js";
import { C as Clock } from "./clock-Ce7VK6Hr.js";
import { C as Calendar } from "./calendar-DnrIl2i_.js";
import { a as ChevronRight, b as TriangleAlert } from "./Layout-Bty2-QRa.js";
import { C as CircleCheck } from "./circle-check-Cp1A7dip.js";
import { G as GitBranch } from "./git-branch-DnEaKb0x.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BndN302w.js";
import { S as Separator } from "./separator-Du7EKTTi.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-CYm2ED7u.js";
import { b as useContributions } from "./useWaqfs-mm6f_p4O.js";
import { C as ContributionTable, a as ContributionForm } from "./ContributionTable-XVqMRCBk.js";
function getBeneficiaryLabel(entry) {
  if (entry.__kind__ === "Named") return entry.Named.name;
  return entry.Category.categoryName;
}
function getBeneficiaryPct(entry) {
  if (entry.__kind__ === "Named")
    return `${Number(entry.Named.allocationPct)}%`;
  return `${Number(entry.Category.allocationPercent)}%`;
}
function getTotalBeneficiaryCount(waqf) {
  var _a, _b;
  const legacy = ((_a = waqf.beneficiaries) == null ? void 0 : _a.length) ?? 0;
  const structured = ((_b = waqf.beneficiaryEntries) == null ? void 0 : _b.length) ?? 0;
  return structured > 0 ? structured : legacy;
}
const WAQF_TYPE_CONFIG = {
  [WaqfType.Personal]: {
    label: "Personal",
    Icon: User,
    className: "bg-blue-500/10 text-blue-600 border-blue-500/20"
  },
  [WaqfType.Business]: {
    label: "Business",
    Icon: Briefcase,
    className: "bg-primary/10 text-primary border-primary/20"
  },
  [WaqfType.Family]: {
    label: "Family",
    Icon: House,
    className: "bg-accent/10 text-accent border-accent/20"
  },
  [WaqfType.Joint]: {
    label: "Joint",
    Icon: Users,
    className: "bg-muted text-foreground/70 border-border"
  }
};
function formatAmount$1(amount, currency) {
  const symbols = {
    NGN: "₦",
    USD: "$",
    GBP: "£",
    EUR: "€"
  };
  const symbol = symbols[currency] ?? currency;
  const num = Number(amount);
  if (num >= 1e9)
    return `${symbol}${(num / 1e9).toFixed(1)}B`;
  if (num >= 1e6) return `${symbol}${(num / 1e6).toFixed(1)}M`;
  if (num >= 1e3) return `${symbol}${(num / 1e3).toFixed(1)}K`;
  return `${symbol}${num.toLocaleString()}`;
}
function formatDate$1(ts) {
  const ms = Number(ts / BigInt(1e6));
  return new Date(ms).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
function WaqfCard({ waqf, onClick, className }) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const lastContributed = waqf.lastContributedAt ? formatDate$1(waqf.lastContributedAt) : "No contributions yet";
  const typeConfig = WAQF_TYPE_CONFIG[waqf.waqfType] ?? WAQF_TYPE_CONFIG[WaqfType.Business];
  const TypeIcon = typeConfig.Icon;
  const isFamily = waqf.waqfType === WaqfType.Family;
  const allRules = generateSampleSuccessionRules();
  const successionRules = isFamily ? allRules.find((r) => r.waqfId === waqf.id) : null;
  const hasSuccessionRules = isFamily && !!(successionRules == null ? void 0 : successionRules.primaryHeir);
  const descriptionLong = waqf.description && waqf.description.length > 80;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: cn(
        "card-elevated cursor-pointer group hover:border-primary/40 transition-smooth overflow-hidden",
        className
      ),
      onClick: () => onClick(waqf),
      "data-ocid": "waqf-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 w-full rounded-t-lg bg-gradient-to-r from-primary/60 via-accent/60 to-primary/30" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3 pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1 overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-heading truncate text-base font-bold leading-tight text-foreground group-hover:text-primary transition-smooth", children: waqf.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: cn(
                  "mt-1 text-xs text-muted-foreground w-full min-w-0 break-words overflow-hidden",
                  expanded ? "whitespace-normal" : "line-clamp-2"
                ),
                children: waqf.description
              }
            ),
            descriptionLong && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: (e) => {
                  e.stopPropagation();
                  setExpanded((v) => !v);
                },
                className: "mt-1 flex items-center gap-0.5 text-xs font-medium text-primary hover:text-primary/80 transition-colors",
                "data-ocid": "waqf-card-expand-toggle",
                "aria-expanded": expanded,
                children: [
                  expanded ? "Hide details" : "View details",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ChevronDown,
                    {
                      className: cn(
                        "h-3 w-3 transition-transform duration-200",
                        expanded && "rotate-180"
                      )
                    }
                  )
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1.5 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: waqf.status, className: "text-xs" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: cn(
                  "gap-1 text-xs px-2 py-0.5 h-5 border",
                  typeConfig.className
                ),
                "data-ocid": "waqf-type-badge",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TypeIcon, { className: "h-2.5 w-2.5" }),
                  typeConfig.label
                ]
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md bg-muted/50 px-3 py-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { className: "h-3 w-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Corpus" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 font-mono text-sm font-bold text-foreground", children: formatAmount$1(waqf.corpusAmount, waqf.currency) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "mt-1 text-xs px-1.5 py-0 h-4", children: waqf.currency })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md bg-muted/50 px-3 py-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Endowment" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-sm font-semibold text-primary", children: "Perpetual" }),
              (() => {
                const count = getTotalBeneficiaryCount(waqf);
                return /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  count,
                  " beneficiar",
                  count === 1 ? "y" : "ies"
                ] });
              })()
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3 w-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "Created ",
                formatDate$1(waqf.createdAt)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "Last: ",
                lastContributed
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3.5 w-3.5 text-primary opacity-0 group-hover:opacity-100 transition-smooth" })
            ] })
          ] }),
          expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "mt-3 pt-3 border-t border-border",
              onClick: (e) => e.stopPropagation(),
              onKeyDown: (e) => e.stopPropagation(),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2 flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-3 w-3" }),
                  "Beneficiaries"
                ] }),
                (() => {
                  var _a;
                  const entries = ((_a = waqf.beneficiaryEntries) == null ? void 0 : _a.length) ? waqf.beneficiaryEntries : null;
                  const legacy = waqf.beneficiaries ?? [];
                  if (entries && entries.length > 0) {
                    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: entries.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex items-center justify-between rounded-md bg-muted/40 px-2.5 py-1.5",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-foreground font-medium truncate", children: getBeneficiaryLabel(entry) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono font-bold text-primary ml-2 shrink-0", children: getBeneficiaryPct(entry) })
                        ]
                      },
                      `entry-${getBeneficiaryLabel(entry)}-${i}`
                    )) });
                  }
                  if (legacy.length > 0) {
                    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: legacy.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex items-center justify-between rounded-md bg-muted/40 px-2.5 py-1.5",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-foreground font-medium truncate", children: b.name }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono font-bold text-primary ml-2 shrink-0", children: [
                            Number(b.allocationPct),
                            "%"
                          ] })
                        ]
                      },
                      `legacy-${b.name}-${i}`
                    )) });
                  }
                  return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground italic", children: "No beneficiaries specified." });
                })()
              ]
            }
          ),
          isFamily && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "mt-3 pt-3 border-t border-border flex items-center justify-between gap-2",
              onClick: (e) => e.stopPropagation(),
              onKeyDown: (e) => e.stopPropagation(),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5", children: hasSuccessionRules ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-xs text-primary font-medium",
                      "data-ocid": "succession-rules-set-indicator",
                      children: "Succession rules set"
                    }
                  )
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-3.5 w-3.5 text-[#f59e0b]" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-xs text-[#f59e0b] font-medium",
                      "data-ocid": "succession-rules-unset-indicator",
                      children: "No succession rules"
                    }
                  )
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/donor/waqfs/$waqfId/succession",
                    params: { waqfId: waqf.id.toString() },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        size: "sm",
                        variant: "outline",
                        className: "h-6 text-xs gap-1 border-primary/30 text-primary hover:bg-primary/5",
                        "data-ocid": "manage-succession-btn",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(GitBranch, { className: "h-3 w-3" }),
                          "Manage Succession"
                        ]
                      }
                    )
                  }
                )
              ]
            }
          )
        ] })
      ]
    }
  );
}
const CURRENCY_SYMBOLS = {
  NGN: "₦",
  USD: "$",
  GBP: "£",
  EUR: "€"
};
function formatAmount(amount, currency) {
  const sym = CURRENCY_SYMBOLS[currency] ?? currency;
  return `${sym}${Number(amount).toLocaleString()}`;
}
function formatDate(ts) {
  const ms = Number(ts / BigInt(1e6));
  return new Date(ms).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}
function CauseName({
  causeId,
  causes
}) {
  const cause = causes.find((c) => c.id === causeId);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: (cause == null ? void 0 : cause.name) ?? `Cause #${causeId.toString()}` });
}
function normalizeBeneficiaries(waqf) {
  const entries = waqf.beneficiaryEntries ?? [];
  if (entries.length > 0) {
    return entries.map((entry, i) => {
      if (entry.__kind__ === "Named") {
        return {
          key: `named-${entry.Named.name}-${i}`,
          name: entry.Named.name,
          relationship: entry.Named.relationship ?? "—",
          allocationPct: `${Number(entry.Named.allocationPct)}%`
        };
      }
      return {
        key: `cat-${entry.Category.categoryName}-${i}`,
        name: entry.Category.categoryName,
        relationship: "Category",
        allocationPct: `${Number(entry.Category.allocationPercent)}%`
      };
    });
  }
  return (waqf.beneficiaries ?? []).map((b, i) => ({
    key: `legacy-${b.name}-${i}`,
    name: b.name,
    relationship: b.relationship ?? "—",
    allocationPct: `${Number(b.allocationPct)}%`
  }));
}
function WaqfDetailModal({
  waqf,
  causes,
  open,
  onOpenChange
}) {
  const waqfId = (waqf == null ? void 0 : waqf.id) ?? null;
  const { data: contributions, isLoading: contribLoading } = useContributions(waqfId);
  const displayContributions = contributions && contributions.length > 0 ? contributions : generateSampleContributions().filter(
    (c) => waqf && c.waqfId === waqf.id
  );
  if (!waqf) return null;
  const beneficiaryRows = normalizeBeneficiaries(waqf);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-3xl max-h-[90vh] overflow-y-auto",
      "data-ocid": "waqf-detail-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-1 rounded-t-lg bg-gradient-to-r from-primary via-accent to-primary/40" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { className: "pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "text-heading text-xl font-bold pr-8", children: waqf.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: waqf.status, className: "shrink-0 mt-0.5" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: waqf.description })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3 mt-1", children: [
          {
            label: "Corpus",
            value: formatAmount(waqf.corpusAmount, waqf.currency)
          },
          { label: "Currency", value: waqf.currency },
          {
            label: "Endowment",
            value: "Perpetual (No End Date)"
          },
          { label: "Created", value: formatDate(waqf.createdAt) }
        ].map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md bg-muted/40 px-3 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground mt-0.5 truncate font-mono", children: value })
        ] }, label)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h4", { className: "flex items-center gap-2 text-sm font-semibold text-foreground mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-4 w-4 text-primary" }),
            "Beneficiaries (",
            beneficiaryRows.length,
            ")"
          ] }),
          beneficiaryRows.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground italic", children: "No beneficiaries specified." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/40 hover:bg-muted/40", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs uppercase tracking-wide text-muted-foreground", children: "Name / Category" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs uppercase tracking-wide text-muted-foreground", children: "Type" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs uppercase tracking-wide text-muted-foreground text-right", children: "Allocation %" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: beneficiaryRows.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "hover:bg-muted/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-medium", children: b.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-muted-foreground text-sm", children: b.relationship }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right font-mono font-semibold text-primary", children: b.allocationPct })
            ] }, b.key)) })
          ] }) })
        ] }),
        waqf.causeAllocations.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm font-semibold text-foreground mb-2", children: "Cause Allocations" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: waqf.causeAllocations.map((ca) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "secondary",
              className: "gap-1.5 px-3 py-1 text-xs",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CauseName, { causeId: ca.causeId, causes }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-accent", children: [
                  ca.percentage.toString(),
                  "%"
                ] })
              ]
            },
            ca.causeId.toString()
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm font-semibold text-foreground mb-2", children: "Contribution History" }),
          contribLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ContributionTable, { contributions: displayContributions })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ContributionForm, { waqfId: waqf.id, defaultCurrency: waqf.currency })
      ]
    }
  ) });
}
export {
  WaqfCard as W,
  WaqfDetailModal as a
};
