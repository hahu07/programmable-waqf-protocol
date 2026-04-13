import { r as reactExports, j as jsxRuntimeExports, E as EntityType } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-qKIuzWMM.js";
import { I as Input } from "./input-BIbW73hK.js";
import { L as Layout, e as ScrollText } from "./Layout-Bty2-QRa.js";
import { H as HistoryTable } from "./HistoryTable-DBAHzJJb.js";
import { a as useAuditLog } from "./useAuditLog-DoZIcH4z.js";
import { d as generateSampleAuditEntries } from "./sampleData-Dwlfrh5p.js";
import { S as Search } from "./search-BdbgBu5N.js";
import "./x-BokeXKHc.js";
function ShariahAuditPage() {
  const { data: liveAudit, isLoading } = useAuditLog();
  const [search, setSearch] = reactExports.useState("");
  const [entityFilter, setEntityFilter] = reactExports.useState("all");
  const allEntries = (liveAudit == null ? void 0 : liveAudit.length) ? liveAudit : generateSampleAuditEntries();
  const filtered = reactExports.useMemo(() => {
    return allEntries.filter((e) => {
      const matchesSearch = !search || e.entityName.toLowerCase().includes(search.toLowerCase()) || e.action.toLowerCase().includes(search.toLowerCase()) || e.actorRole.toLowerCase().includes(search.toLowerCase());
      const matchesEntity = entityFilter === "all" || e.entityType === entityFilter;
      return matchesSearch && matchesEntity;
    });
  }, [allEntries, search, entityFilter]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Audit Trail",
      subtitle: "Immutable record of all governance decisions on the Internet Computer",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-primary/20 bg-primary/5 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed italic border-l-2 border-primary/40 pl-3", children: "Every entry below is cryptographically sealed on the Internet Computer blockchain. No record may be modified or deleted — this is the foundation of Shariah-compliant governance transparency in accordance with AAOIFI Governance Standard No. 8." }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 items-start sm:items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Search by entity, action, or role…",
                value: search,
                onChange: (e) => setSearch(e.target.value),
                className: "pl-9",
                "data-ocid": "audit-search"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: ["all", EntityType.Waqf, EntityType.Cause].map(
            (f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setEntityFilter(f),
                className: `px-3 py-1.5 rounded-full text-xs font-medium transition-smooth border ${entityFilter === f ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"}`,
                "data-ocid": `audit-filter-${f}`,
                children: f === "all" ? "All Types" : f
              },
              f
            )
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-heading text-base flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollText, { className: "h-4 w-4 text-primary" }),
            "Audit Entries",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "bg-primary/10 text-primary border-primary/30",
                children: filtered.length
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0 pb-2", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 p-4", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-12 rounded-lg bg-muted animate-pulse"
            },
            i
          )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            HistoryTable,
            {
              entries: filtered,
              emptyMessage: "No audit entries match your current filters."
            }
          ) })
        ] })
      ] })
    }
  );
}
export {
  ShariahAuditPage as default
};
