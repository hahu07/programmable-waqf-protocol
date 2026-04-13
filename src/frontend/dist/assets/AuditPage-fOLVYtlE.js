import { r as reactExports, j as jsxRuntimeExports, E as EntityType, A as ActionType } from "./index-NLdnOD_h.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-qKIuzWMM.js";
import { I as Input } from "./input-BIbW73hK.js";
import { L as Label } from "./label-BC6NFawe.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DyCn8EmA.js";
import { L as Layout, e as ScrollText } from "./Layout-Bty2-QRa.js";
import { A as AuditLogTable } from "./AuditLogTable-CEaaBiwG.js";
import { a as useAuditLog } from "./useAuditLog-DoZIcH4z.js";
import { d as generateSampleAuditEntries } from "./sampleData-Dwlfrh5p.js";
import { S as Search } from "./search-BdbgBu5N.js";
import { X } from "./x-BokeXKHc.js";
import "./index-C18hCNjy.js";
import "./index-DfaodXJo.js";
import "./index-C315ZKXR.js";
import "./index-CslqWXfd.js";
import "./chevron-up-DNiBIG-X.js";
function AdminAuditPage() {
  const { data: liveAudit } = useAuditLog();
  const allEntries = (liveAudit == null ? void 0 : liveAudit.length) ? liveAudit : generateSampleAuditEntries();
  const [entityFilter, setEntityFilter] = reactExports.useState("All");
  const [actionFilter, setActionFilter] = reactExports.useState("All");
  const [dateFrom, setDateFrom] = reactExports.useState("");
  const [dateTo, setDateTo] = reactExports.useState("");
  const [search, setSearch] = reactExports.useState("");
  function clearFilters() {
    setEntityFilter("All");
    setActionFilter("All");
    setDateFrom("");
    setDateTo("");
    setSearch("");
  }
  const filtered = allEntries.filter((e) => {
    if (entityFilter !== "All" && e.entityType !== entityFilter) return false;
    if (actionFilter !== "All" && e.action !== actionFilter) return false;
    if (dateFrom) {
      const from = new Date(dateFrom).getTime();
      if (Number(e.timestamp / BigInt(1e6)) < from) return false;
    }
    if (dateTo) {
      const to = new Date(dateTo).getTime() + 864e5;
      if (Number(e.timestamp / BigInt(1e6)) > to) return false;
    }
    if (search) {
      const q = search.toLowerCase();
      if (!e.entityName.toLowerCase().includes(q) && !e.notes.toLowerCase().includes(q) && !e.actorRole.toLowerCase().includes(q))
        return false;
    }
    return true;
  });
  const hasFilters = entityFilter !== "All" || actionFilter !== "All" || dateFrom || dateTo || search;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Audit Log",
      subtitle: "Immutable on-chain record of all governance actions",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", "data-ocid": "audit-filters", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4 pb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Entity Type" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: entityFilter,
                  onValueChange: (v) => setEntityFilter(v),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        className: "h-8 text-sm",
                        "data-ocid": "audit-entity-filter",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "All", children: "All" }),
                      Object.values(EntityType).map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: t, children: t }, t))
                    ] })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Action" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: actionFilter,
                  onValueChange: (v) => setActionFilter(v),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        className: "h-8 text-sm",
                        "data-ocid": "audit-action-filter",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "All", children: "All" }),
                      Object.values(ActionType).map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: a, children: a }, a))
                    ] })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "From Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "date",
                  value: dateFrom,
                  onChange: (e) => setDateFrom(e.target.value),
                  className: "h-8 text-sm",
                  "data-ocid": "audit-date-from"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "To Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "date",
                  value: dateTo,
                  onChange: (e) => setDateTo(e.target.value),
                  className: "h-8 text-sm",
                  "data-ocid": "audit-date-to"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: "Search by entity, actor, or notes...",
                  value: search,
                  onChange: (e) => setSearch(e.target.value),
                  className: "pl-8 h-8 text-sm",
                  "data-ocid": "audit-search"
                }
              )
            ] }),
            hasFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                size: "sm",
                onClick: clearFilters,
                className: "h-8 text-xs",
                "data-ocid": "audit-clear-filters",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5 mr-1" }),
                  "Clear"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground shrink-0", children: [
              filtered.length,
              " of ",
              allEntries.length,
              " entries"
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-heading text-base flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollText, { className: "h-4 w-4 text-primary" }),
            "Governance Audit Trail",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-normal ml-1", children: [
              "(",
              allEntries.length,
              " total · immutable on-chain)"
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AuditLogTable, { entries: filtered }) })
        ] })
      ] })
    }
  );
}
export {
  AdminAuditPage as default
};
