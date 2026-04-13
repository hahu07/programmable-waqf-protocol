import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { BookOpen, Building2 } from "lucide-react";
import { useState } from "react";
import type { AuditEntry } from "../../types";
import { ActionType, EntityType, Role } from "../../types";

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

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

const ROLE_COLORS: Record<Role, string> = {
  [Role.ShariahBoard]: "bg-primary/10 text-primary border-primary/30",
  [Role.Admin]: "bg-accent/10 text-accent border-accent/30",
  [Role.Donor]: "bg-muted text-muted-foreground border-border",
  [Role.Beneficiary]: "bg-muted text-muted-foreground border-border",
};

interface HistoryRowProps {
  entry: AuditEntry;
}

function HistoryRow({ entry }: HistoryRowProps) {
  const [expanded, setExpanded] = useState(false);
  const isDecision =
    entry.action === ActionType.Approved ||
    entry.action === ActionType.Rejected;
  const truncatedNotes =
    entry.notes.length > 80 ? `${entry.notes.slice(0, 80)}…` : entry.notes;

  return (
    <tr
      className="border-b border-border hover:bg-muted/20 transition-smooth"
      data-ocid="history-row"
    >
      <td className="px-4 py-3 text-xs text-muted-foreground font-mono whitespace-nowrap">
        {formatDate(entry.timestamp)}
      </td>
      <td className="px-4 py-3">
        <span
          className={cn(
            "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium border",
            ROLE_COLORS[entry.actorRole],
          )}
        >
          {entry.actorRole === Role.ShariahBoard
            ? "Shariah Board"
            : entry.actorRole}
        </span>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2 min-w-0">
          {entry.entityType === EntityType.Waqf ? (
            <Building2 className="h-3.5 w-3.5 text-accent flex-shrink-0" />
          ) : (
            <BookOpen className="h-3.5 w-3.5 text-primary flex-shrink-0" />
          )}
          <Badge
            variant="outline"
            className={cn(
              "text-xs flex-shrink-0",
              entry.entityType === EntityType.Waqf
                ? "bg-accent/10 text-accent border-accent/30"
                : "bg-primary/10 text-primary border-primary/30",
            )}
          >
            {entry.entityType}
          </Badge>
        </div>
      </td>
      <td className="px-4 py-3">
        <p className="text-xs font-medium text-foreground truncate max-w-[160px]">
          {entry.entityName}
        </p>
      </td>
      <td className="px-4 py-3">
        {isDecision ? (
          <span
            className={cn(
              "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold border",
              ACTION_COLORS[entry.action],
            )}
          >
            {entry.action}
          </span>
        ) : (
          <span className="text-xs text-muted-foreground">{entry.action}</span>
        )}
      </td>
      <td className="px-4 py-3 max-w-[200px]">
        {entry.notes ? (
          <div>
            <p className="text-xs text-muted-foreground italic">
              {expanded ? entry.notes : truncatedNotes}
            </p>
            {entry.notes.length > 80 && (
              <button
                type="button"
                className="mt-0.5 text-primary text-xs hover:underline"
                onClick={() => setExpanded((v) => !v)}
              >
                {expanded ? "Show less" : "Show more"}
              </button>
            )}
          </div>
        ) : (
          <span className="text-xs text-muted-foreground/40">—</span>
        )}
      </td>
    </tr>
  );
}

interface HistoryTableProps {
  entries: AuditEntry[];
  emptyMessage?: string;
}

export function HistoryTable({
  entries,
  emptyMessage = "No history entries found.",
}: HistoryTableProps) {
  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-sm text-muted-foreground">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto" data-ocid="history-table">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/30">
            <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Date
            </th>
            <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Actor Role
            </th>
            <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Type
            </th>
            <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Entity Name
            </th>
            <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Outcome
            </th>
            <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Notes
            </th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <HistoryRow key={entry.id.toString()} entry={entry} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
