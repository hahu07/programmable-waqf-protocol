import { j as jsxRuntimeExports, r as reactExports, A as ActionType, R as Role, f as cn, E as EntityType } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { c as Building2, B as BookOpen } from "./Layout-Bty2-QRa.js";
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
const ACTION_COLORS = {
  [ActionType.Created]: "bg-primary/10 text-primary border-primary/30",
  [ActionType.Updated]: "bg-muted text-muted-foreground border-border",
  [ActionType.Submitted]: "bg-accent/10 text-accent border-accent/30",
  [ActionType.Approved]: "bg-primary/10 text-primary border-primary/30",
  [ActionType.Rejected]: "bg-destructive/10 text-destructive border-destructive/30",
  [ActionType.AdminApproved]: "bg-blue-500/10 text-blue-700 border-blue-400/30",
  [ActionType.ReopenedForReview]: "bg-yellow-500/10 text-yellow-700 border-yellow-400/30",
  [ActionType.Escalated]: "bg-accent/10 text-accent border-accent/30",
  [ActionType.Appealed]: "bg-destructive/10 text-destructive border-destructive/30",
  [ActionType.ShariahApproved]: "bg-primary/10 text-primary border-primary/30",
  [ActionType.DisputeRaised]: "bg-destructive/10 text-destructive border-destructive/30",
  [ActionType.MediationAttempted]: "bg-yellow-500/10 text-yellow-700 border-yellow-400/30",
  [ActionType.DisputeEscalated]: "bg-accent/10 text-accent border-accent/30",
  [ActionType.DisputeResolved]: "bg-primary/10 text-primary border-primary/30",
  [ActionType.PaymentApproved]: "bg-primary/10 text-primary border-primary/30",
  [ActionType.PaymentRejected]: "bg-destructive/10 text-destructive border-destructive/30"
};
const ROLE_COLORS = {
  [Role.ShariahBoard]: "bg-primary/10 text-primary border-primary/30",
  [Role.Admin]: "bg-accent/10 text-accent border-accent/30",
  [Role.Donor]: "bg-muted text-muted-foreground border-border",
  [Role.Beneficiary]: "bg-muted text-muted-foreground border-border"
};
function HistoryRow({ entry }) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const isDecision = entry.action === ActionType.Approved || entry.action === ActionType.Rejected;
  const truncatedNotes = entry.notes.length > 80 ? `${entry.notes.slice(0, 80)}…` : entry.notes;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      className: "border-b border-border hover:bg-muted/20 transition-smooth",
      "data-ocid": "history-row",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground font-mono whitespace-nowrap", children: formatDate(entry.timestamp) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: cn(
              "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium border",
              ROLE_COLORS[entry.actorRole]
            ),
            children: entry.actorRole === Role.ShariahBoard ? "Shariah Board" : entry.actorRole
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
          entry.entityType === EntityType.Waqf ? /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-3.5 w-3.5 text-accent flex-shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-3.5 w-3.5 text-primary flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: cn(
                "text-xs flex-shrink-0",
                entry.entityType === EntityType.Waqf ? "bg-accent/10 text-accent border-accent/30" : "bg-primary/10 text-primary border-primary/30"
              ),
              children: entry.entityType
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground truncate max-w-[160px]", children: entry.entityName }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: isDecision ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: cn(
              "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold border",
              ACTION_COLORS[entry.action]
            ),
            children: entry.action
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: entry.action }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 max-w-[200px]", children: entry.notes ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground italic", children: expanded ? entry.notes : truncatedNotes }),
          entry.notes.length > 80 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "mt-0.5 text-primary text-xs hover:underline",
              onClick: () => setExpanded((v) => !v),
              children: expanded ? "Show less" : "Show more"
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground/40", children: "—" }) })
      ]
    }
  );
}
function HistoryTable({
  entries,
  emptyMessage = "No history entries found."
}) {
  if (entries.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-center justify-center py-12 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: emptyMessage }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", "data-ocid": "history-table", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/30", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Date" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Actor Role" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Type" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Entity Name" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Outcome" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Notes" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: entries.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsx(HistoryRow, { entry }, entry.id.toString())) })
  ] }) });
}
export {
  HistoryTable as H
};
