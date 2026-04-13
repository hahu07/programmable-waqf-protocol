import { j as jsxRuntimeExports, D as DisbursementStatus, C as Currency } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { b as TableRow, e as TableCell } from "./table-CYm2ED7u.js";
import { C as CircleCheck } from "./circle-check-Cp1A7dip.js";
import { C as Clock } from "./clock-Ce7VK6Hr.js";
const CURRENCY_SYMBOLS = {
  [Currency.NGN]: "₦",
  [Currency.USD]: "$",
  [Currency.GBP]: "£",
  [Currency.EUR]: "€"
};
function formatCurrency(amount, currency) {
  const num = Number(amount);
  return `${CURRENCY_SYMBOLS[currency] ?? ""}${num.toLocaleString()}`;
}
function formatDate(ts) {
  return new Date(Number(ts / BigInt(1e6))).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function DisbursementRow({
  disbursement: d,
  waqfName
}) {
  const displayName = waqfName ?? `Waqf #${d.waqfId.toString()}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    TableRow,
    {
      className: "hover:bg-muted/30 transition-colors",
      "data-ocid": "disbursement-table-row",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-medium text-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate block max-w-[180px]", title: displayName, children: displayName }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-muted-foreground text-sm whitespace-nowrap", children: formatDate(d.disbursedAt) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right font-display font-bold whitespace-nowrap", children: formatCurrency(d.amount, d.currency) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs border-border font-mono", children: d.currency }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: d.status === DisbursementStatus.Completed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-primary/10 text-primary border-primary/20 gap-1 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3" }),
          "Completed"
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-accent/10 text-accent-foreground border-accent/20 gap-1 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
          "Pending"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          TableCell,
          {
            className: "text-muted-foreground text-xs max-w-[220px] truncate",
            title: d.notes ?? "",
            children: d.notes ?? "—"
          }
        )
      ]
    }
  );
}
export {
  DisbursementRow as D,
  formatDate as a,
  formatCurrency as f
};
