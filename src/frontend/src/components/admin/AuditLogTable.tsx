import { cn } from "@/lib/utils";
import { ArrowUpDown, ChevronDown, ChevronUp, ScrollText } from "lucide-react";
import { useState } from "react";
import type { AuditEntry } from "../../types";
import { ActionType, EntityType, Role } from "../../types";

const ACTION_COLORS: Record<ActionType, string> = {
  [ActionType.Created]: "bg-primary/10 text-primary border-primary/30",
  [ActionType.Updated]: "bg-muted text-muted-foreground border-border",
  [ActionType.Submitted]: "bg-accent/10 text-accent border-accent/30",
  [ActionType.Approved]: "bg-primary/10 text-primary border-primary/30",
  [ActionType.Rejected]:
    "bg-destructive/10 text-destructive border-destructive/30",
  [ActionType.AdminApproved]: "bg-blue-500/10 text-blue-700 border-blue-400/30",
  [ActionType.ReopenedForReview]:
    "bg-yellow-500/10 text-yellow-700 border-yellow-400/30",
  [ActionType.Escalated]: "bg-accent/10 text-accent border-accent/30",
  [ActionType.Appealed]:
    "bg-destructive/10 text-destructive border-destructive/30",
  [ActionType.ShariahApproved]: "bg-primary/10 text-primary border-primary/30",
  [ActionType.DisputeRaised]:
    "bg-destructive/10 text-destructive border-destructive/30",
  [ActionType.MediationAttempted]:
    "bg-yellow-500/10 text-yellow-700 border-yellow-400/30",
  [ActionType.DisputeEscalated]: "bg-accent/10 text-accent border-accent/30",
  [ActionType.DisputeResolved]: "bg-primary/10 text-primary border-primary/30",
  [ActionType.PaymentApproved]: "bg-primary/10 text-primary border-primary/30",
  [ActionType.PaymentRejected]:
    "bg-destructive/10 text-destructive border-destructive/30",
};

const ENTITY_TYPE_COLORS: Record<EntityType, string> = {
  [EntityType.Waqf]: "bg-secondary/10 text-secondary border-secondary/20",
  [EntityType.Cause]: "bg-accent/10 text-accent border-accent/20",
  [EntityType.Contribution]: "bg-primary/10 text-primary border-primary/20",
  [EntityType.Rebalance]: "bg-muted text-muted-foreground border-border",
  [EntityType.Disbursement]: "bg-muted text-muted-foreground border-border",
  [EntityType.Appeal]: "bg-yellow-500/10 text-yellow-700 border-yellow-400/30",
  [EntityType.Claim]: "bg-blue-500/10 text-blue-700 border-blue-400/30",
  [EntityType.Succession]: "bg-primary/10 text-primary border-primary/20",
  [EntityType.Dispute]:
    "bg-destructive/10 text-destructive border-destructive/30",
};

function formatTimestamp(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function roleLabel(role: Role): string {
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

interface AuditLogTableProps {
  entries: AuditEntry[];
  className?: string;
}

type SortDir = "asc" | "desc";

export function AuditLogTable({ entries, className }: AuditLogTableProps) {
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const sorted = [...entries].sort((a, b) => {
    const diff = Number(a.timestamp - b.timestamp);
    return sortDir === "desc" ? -diff : diff;
  });

  if (entries.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-12 text-center"
        data-ocid="audit-empty-state"
      >
        <ScrollText className="h-10 w-10 text-muted-foreground/30 mb-3" />
        <p className="text-sm font-medium text-muted-foreground">
          No audit entries yet
        </p>
        <p className="text-xs text-muted-foreground/60 mt-1">
          Governance actions will appear here once recorded on-chain.
        </p>
      </div>
    );
  }

  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="w-full text-sm min-w-[640px] border-separate border-spacing-0">
        <thead>
          <tr className="bg-muted/40">
            <th
              className="px-4 py-3 text-left font-semibold text-foreground border-b border-border whitespace-nowrap text-xs uppercase tracking-wide"
              data-ocid="audit-sort-timestamp"
            >
              <button
                type="button"
                className="inline-flex items-center gap-1 cursor-pointer select-none"
                onClick={() =>
                  setSortDir((d) => (d === "desc" ? "asc" : "desc"))
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ")
                    setSortDir((d) => (d === "desc" ? "asc" : "desc"));
                }}
                aria-label={`Sort by timestamp ${sortDir === "desc" ? "ascending" : "descending"}`}
              >
                Timestamp
                {sortDir === "desc" ? (
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                ) : sortDir === "asc" ? (
                  <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" />
                ) : (
                  <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground" />
                )}
              </button>
            </th>
            {["Actor", "Action", "Entity Type", "Entity", "Notes"].map((h) => (
              <th
                key={h}
                className="px-4 py-3 text-left font-semibold text-foreground border-b border-border text-xs uppercase tracking-wide whitespace-nowrap"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((entry, idx) => (
            <tr
              key={entry.id.toString()}
              className={cn(
                "transition-colors hover:bg-primary/5",
                idx % 2 === 0 ? "bg-background" : "bg-muted/10",
              )}
              data-ocid="audit-table-row"
            >
              {/* Timestamp */}
              <td className="px-4 py-3 border-b border-border/50 whitespace-nowrap">
                <span className="font-mono text-xs text-muted-foreground">
                  {formatTimestamp(entry.timestamp)}
                </span>
              </td>

              {/* Actor */}
              <td className="px-4 py-3 border-b border-border/50 whitespace-nowrap">
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs font-medium text-foreground">
                    {roleLabel(entry.actorRole)}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground/60">
                    {entry.actorPrincipal.toText().slice(0, 10)}…
                  </span>
                </div>
              </td>

              {/* Action */}
              <td className="px-4 py-3 border-b border-border/50 whitespace-nowrap">
                <span
                  className={cn(
                    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border",
                    ACTION_COLORS[entry.action],
                  )}
                >
                  {entry.action}
                </span>
              </td>

              {/* Entity Type */}
              <td className="px-4 py-3 border-b border-border/50 whitespace-nowrap">
                <span
                  className={cn(
                    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border",
                    ENTITY_TYPE_COLORS[entry.entityType],
                  )}
                >
                  {entry.entityType}
                </span>
              </td>

              {/* Entity name + ID */}
              <td className="px-4 py-3 border-b border-border/50 max-w-[180px]">
                <span className="text-xs font-medium text-foreground line-clamp-1 block">
                  {entry.entityName}
                </span>
                <span className="font-mono text-xs text-muted-foreground/60">
                  #{entry.entityId.toString()}
                </span>
              </td>

              {/* Notes */}
              <td className="px-4 py-3 border-b border-border/50 max-w-[260px]">
                <span className="text-xs text-muted-foreground italic line-clamp-2 leading-relaxed">
                  {entry.notes || "—"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
