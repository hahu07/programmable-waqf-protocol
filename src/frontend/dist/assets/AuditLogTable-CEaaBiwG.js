import { r as reactExports, j as jsxRuntimeExports, f as cn, R as Role, A as ActionType, E as EntityType } from "./index-NLdnOD_h.js";
import { e as ScrollText } from "./Layout-Bty2-QRa.js";
import { C as ChevronDown, a as ChevronUp } from "./chevron-up-DNiBIG-X.js";
import { c as createLucideIcon } from "./x-BokeXKHc.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
  ["path", { d: "M17 20V4", key: "1ejh1v" }],
  ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
  ["path", { d: "M7 4v16", key: "1glfcx" }]
];
const ArrowUpDown = createLucideIcon("arrow-up-down", __iconNode);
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
const ENTITY_TYPE_COLORS = {
  [EntityType.Waqf]: "bg-secondary/10 text-secondary border-secondary/20",
  [EntityType.Cause]: "bg-accent/10 text-accent border-accent/20",
  [EntityType.Contribution]: "bg-primary/10 text-primary border-primary/20",
  [EntityType.Rebalance]: "bg-muted text-muted-foreground border-border",
  [EntityType.Disbursement]: "bg-muted text-muted-foreground border-border",
  [EntityType.Appeal]: "bg-yellow-500/10 text-yellow-700 border-yellow-400/30",
  [EntityType.Claim]: "bg-blue-500/10 text-blue-700 border-blue-400/30",
  [EntityType.Succession]: "bg-primary/10 text-primary border-primary/20",
  [EntityType.Dispute]: "bg-destructive/10 text-destructive border-destructive/30"
};
function formatTimestamp(ts) {
  return new Date(Number(ts) / 1e6).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function roleLabel(role) {
  switch (role) {
    case Role.ShariahBoard:
      return "Shariah Board";
    case Role.Admin:
      return "Admin";
    case Role.Donor:
      return "Donor";
    default:
      return String(role);
  }
}
function AuditLogTable({ entries, className }) {
  const [sortDir, setSortDir] = reactExports.useState("desc");
  const sorted = [...entries].sort((a, b) => {
    const diff = Number(a.timestamp - b.timestamp);
    return sortDir === "desc" ? -diff : diff;
  });
  if (entries.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-12 text-center",
        "data-ocid": "audit-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollText, { className: "h-10 w-10 text-muted-foreground/30 mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-muted-foreground", children: "No audit entries yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/60 mt-1", children: "Governance actions will appear here once recorded on-chain." })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("overflow-x-auto", className), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm min-w-[640px] border-separate border-spacing-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "th",
        {
          className: "px-4 py-3 text-left font-semibold text-foreground border-b border-border whitespace-nowrap text-xs uppercase tracking-wide",
          "data-ocid": "audit-sort-timestamp",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "inline-flex items-center gap-1 cursor-pointer select-none",
              onClick: () => setSortDir((d) => d === "desc" ? "asc" : "desc"),
              onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ")
                  setSortDir((d) => d === "desc" ? "asc" : "desc");
              },
              "aria-label": `Sort by timestamp ${sortDir === "desc" ? "ascending" : "descending"}`,
              children: [
                "Timestamp",
                sortDir === "desc" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-3.5 w-3.5 text-muted-foreground" }) : sortDir === "asc" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-3.5 w-3.5 text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpDown, { className: "h-3.5 w-3.5 text-muted-foreground" })
              ]
            }
          )
        }
      ),
      ["Actor", "Action", "Entity Type", "Entity", "Notes"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "th",
        {
          className: "px-4 py-3 text-left font-semibold text-foreground border-b border-border text-xs uppercase tracking-wide whitespace-nowrap",
          children: h
        },
        h
      ))
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sorted.map((entry, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "tr",
      {
        className: cn(
          "transition-colors hover:bg-primary/5",
          idx % 2 === 0 ? "bg-background" : "bg-muted/10"
        ),
        "data-ocid": "audit-table-row",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 border-b border-border/50 whitespace-nowrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-muted-foreground", children: formatTimestamp(entry.timestamp) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 border-b border-border/50 whitespace-nowrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground", children: roleLabel(entry.actorRole) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-muted-foreground/60", children: [
              entry.actorPrincipal.toText().slice(0, 10),
              "…"
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 border-b border-border/50 whitespace-nowrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: cn(
                "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border",
                ACTION_COLORS[entry.action]
              ),
              children: entry.action
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 border-b border-border/50 whitespace-nowrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: cn(
                "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border",
                ENTITY_TYPE_COLORS[entry.entityType]
              ),
              children: entry.entityType
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 border-b border-border/50 max-w-[180px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground line-clamp-1 block", children: entry.entityName }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-muted-foreground/60", children: [
              "#",
              entry.entityId.toString()
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 border-b border-border/50 max-w-[260px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground italic line-clamp-2 leading-relaxed", children: entry.notes || "—" }) })
        ]
      },
      entry.id.toString()
    )) })
  ] }) });
}
export {
  AuditLogTable as A
};
