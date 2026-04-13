import { r as reactExports, A as ActionType, j as jsxRuntimeExports, E as EntityType } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-qKIuzWMM.js";
import { I as Input } from "./input-BIbW73hK.js";
import { L as Layout, h as ClipboardCheck, a as ChevronRight } from "./Layout-Bty2-QRa.js";
import { H as HistoryTable } from "./HistoryTable-DBAHzJJb.js";
import { a as useAuditLog } from "./useAuditLog-DoZIcH4z.js";
import { d as generateSampleAuditEntries } from "./sampleData-Dwlfrh5p.js";
import { S as Search } from "./search-BdbgBu5N.js";
import { C as ChevronLeft } from "./chevron-left-BaSwYCZr.js";
import "./x-BokeXKHc.js";
const PAGE_SIZE = 10;
function ShariahHistoryPage() {
  const { data: liveAudit, isLoading } = useAuditLog();
  const [search, setSearch] = reactExports.useState("");
  const [outcomeFilter, setOutcomeFilter] = reactExports.useState("all");
  const [entityFilter, setEntityFilter] = reactExports.useState("all");
  const [page, setPage] = reactExports.useState(1);
  const allEntries = (liveAudit == null ? void 0 : liveAudit.length) ? liveAudit : generateSampleAuditEntries();
  const reviewedEntries = allEntries.filter(
    (e) => e.action === ActionType.Approved || e.action === ActionType.Rejected
  );
  const filtered = reactExports.useMemo(() => {
    return reviewedEntries.filter((e) => {
      const matchesSearch = !search || e.entityName.toLowerCase().includes(search.toLowerCase()) || e.notes.toLowerCase().includes(search.toLowerCase());
      const matchesOutcome = outcomeFilter === "all" || outcomeFilter === "approved" && e.action === ActionType.Approved || outcomeFilter === "rejected" && e.action === ActionType.Rejected;
      const matchesEntity = entityFilter === "all" || e.entityType === entityFilter;
      return matchesSearch && matchesOutcome && matchesEntity;
    });
  }, [reviewedEntries, search, outcomeFilter, entityFilter]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginatedEntries = filtered.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );
  const approvedCount = reviewedEntries.filter(
    (e) => e.action === ActionType.Approved
  ).length;
  const rejectedCount = reviewedEntries.filter(
    (e) => e.action === ActionType.Rejected
  ).length;
  function handleFilterChange(type, value) {
    setPage(1);
    if (type === "outcome") setOutcomeFilter(value);
    else setEntityFilter(value);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Approval History",
      subtitle: "Complete record of all Shariah Board review decisions",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/5 px-4 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardCheck, { className: "h-4 w-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-primary", children: [
              approvedCount,
              " Approved"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardCheck, { className: "h-4 w-4 text-destructive" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-destructive", children: [
              rejectedCount,
              " Rejected"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-4 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardCheck, { className: "h-4 w-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-muted-foreground", children: [
              reviewedEntries.length,
              " Total Reviews"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 items-start sm:items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Search by entity name or notes…",
                value: search,
                onChange: (e) => {
                  setSearch(e.target.value);
                  setPage(1);
                },
                className: "pl-9",
                "data-ocid": "history-search"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 flex-wrap", children: [
            ["all", "approved", "rejected"].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => handleFilterChange("outcome", f),
                className: `px-3 py-1.5 rounded-full text-xs font-medium transition-smooth border capitalize ${outcomeFilter === f ? f === "approved" ? "bg-primary text-primary-foreground border-primary" : f === "rejected" ? "bg-destructive text-destructive-foreground border-destructive" : "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"}`,
                "data-ocid": `history-outcome-filter-${f}`,
                children: f === "all" ? "All Outcomes" : f
              },
              f
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs self-center px-1", children: "|" }),
            ["all", EntityType.Waqf, EntityType.Cause].map(
              (f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => handleFilterChange("entity", f),
                  className: `px-3 py-1.5 rounded-full text-xs font-medium transition-smooth border ${entityFilter === f ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"}`,
                  "data-ocid": `history-entity-filter-${f}`,
                  children: f === "all" ? "All Types" : f
                },
                f
              )
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-heading text-base flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardCheck, { className: "h-4 w-4 text-primary" }),
            "Decision History",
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
              entries: paginatedEntries,
              emptyMessage: "No reviewed items match your current filters."
            }
          ) })
        ] }),
        totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "Showing ",
            (page - 1) * PAGE_SIZE + 1,
            "–",
            Math.min(page * PAGE_SIZE, filtered.length),
            " of ",
            filtered.length
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: () => setPage((p) => Math.max(1, p - 1)),
                disabled: page === 1,
                "data-ocid": "history-prev-btn",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground px-2", children: [
              page,
              " / ",
              totalPages
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: () => setPage((p) => Math.min(totalPages, p + 1)),
                disabled: page === totalPages,
                "data-ocid": "history-next-btn",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
              }
            )
          ] })
        ] })
      ] })
    }
  );
}
export {
  ShariahHistoryPage as default
};
