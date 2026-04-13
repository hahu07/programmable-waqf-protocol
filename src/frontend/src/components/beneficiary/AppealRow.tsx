import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Clock,
  Eye,
  Scale,
} from "lucide-react";
import { AppealDecision, AppealStatus } from "../../backend";
import type { Appeal } from "../../backend";

// ─── Badge helpers ────────────────────────────────────────────────────────────

export function AppealStatusBadge({ status }: { status: AppealStatus }) {
  const variants: Record<
    AppealStatus,
    { className: string; icon: React.ReactNode; label: string }
  > = {
    [AppealStatus.Submitted]: {
      className: "bg-muted text-muted-foreground border-border",
      icon: <Clock className="h-3 w-3" />,
      label: "Submitted",
    },
    [AppealStatus.AdminReview]: {
      className: "bg-accent/15 text-accent border-accent/30",
      icon: <Clock className="h-3 w-3" />,
      label: "Admin Review",
    },
    [AppealStatus.ShariahReview]: {
      className: "bg-blue-500/10 text-blue-600 border-blue-500/30",
      icon: <Scale className="h-3 w-3" />,
      label: "Shariah Review",
    },
    [AppealStatus.Resolved]: {
      className: "bg-primary/10 text-primary border-primary/30",
      icon: <CheckCircle2 className="h-3 w-3" />,
      label: "Resolved",
    },
  };

  const v = variants[status] ?? variants[AppealStatus.Submitted];
  return (
    <Badge
      className={`${v.className} inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5`}
    >
      {v.icon}
      {v.label}
    </Badge>
  );
}

export function AppealDecisionBadge({
  decision,
}: {
  decision: AppealDecision | undefined;
}) {
  if (!decision)
    return <span className="text-xs text-muted-foreground">—</span>;
  const variants: Record<AppealDecision, { className: string; label: string }> =
    {
      [AppealDecision.Accept]: {
        className: "bg-primary/10 text-primary border-primary/30",
        label: "Accepted",
      },
      [AppealDecision.Reject]: {
        className: "bg-destructive/10 text-destructive border-destructive/30",
        label: "Rejected",
      },
      [AppealDecision.Escalate]: {
        className: "bg-blue-500/10 text-blue-600 border-blue-500/30",
        label: "Escalated",
      },
    };
  const v = variants[decision];
  return (
    <Badge className={`${v.className} text-xs font-medium px-2 py-0.5`}>
      {v.label}
    </Badge>
  );
}

// ─── Grounds label ────────────────────────────────────────────────────────────

export function groundsLabel(grounds: string): string {
  const map: Record<string, string> = {
    CalculationError: "Calculation Error",
    EligibilityDispute: "Eligibility Dispute",
    DelayedPayment: "Delayed Payment",
    Other: "Other",
  };
  return map[grounds] ?? grounds;
}

// ─── Date formatter ───────────────────────────────────────────────────────────

export function formatTimestamp(ts: bigint): string {
  const ms = Number(ts / BigInt(1_000_000));
  return new Date(ms).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// ─── Final decision from appeal ───────────────────────────────────────────────

export function resolvedDecision(appeal: Appeal): AppealDecision | undefined {
  if (appeal.status !== AppealStatus.Resolved) return undefined;
  if (appeal.shariahDecision) return appeal.shariahDecision.decision;
  if (appeal.adminDecision) return appeal.adminDecision.decision;
  return undefined;
}

// ─── AppealRow table row ──────────────────────────────────────────────────────

interface AppealRowProps {
  appeal: Appeal;
  onOpen: (appeal: Appeal) => void;
}

export function AppealRow({ appeal, onOpen }: AppealRowProps) {
  const decision = resolvedDecision(appeal);
  const latestNotes =
    appeal.shariahDecision?.notes ??
    appeal.adminDecision?.notes ??
    appeal.decisionNotes ??
    "";

  return (
    <TableRow
      className="cursor-pointer hover:bg-muted/40 transition-smooth group"
      onClick={() => onOpen(appeal)}
      data-ocid="appeal-row"
    >
      <TableCell className="font-mono text-xs text-muted-foreground">
        #{appeal.claimId.toString()}
      </TableCell>
      <TableCell className="text-sm font-medium">
        {groundsLabel(appeal.grounds)}
      </TableCell>
      <TableCell className="text-xs text-muted-foreground">
        {formatTimestamp(appeal.submissionDate)}
      </TableCell>
      <TableCell>
        <AppealStatusBadge status={appeal.status} />
      </TableCell>
      <TableCell>
        <AppealDecisionBadge decision={decision} />
      </TableCell>
      <TableCell className="max-w-[200px]">
        {latestNotes ? (
          <p className="text-xs text-muted-foreground line-clamp-1 italic">
            {latestNotes}
          </p>
        ) : (
          <span className="text-xs text-muted-foreground">—</span>
        )}
      </TableCell>
      <TableCell>
        <Button
          variant="ghost"
          size="sm"
          className="opacity-0 group-hover:opacity-100 transition-smooth"
          onClick={(e) => {
            e.stopPropagation();
            onOpen(appeal);
          }}
          aria-label="View appeal details"
          data-ocid="view-appeal-btn"
        >
          <Eye className="h-3.5 w-3.5 mr-1" />
          View
        </Button>
      </TableCell>
    </TableRow>
  );
}

// ─── Eligible claim indicator ─────────────────────────────────────────────────

export function EligibleAppealIndicator({
  onAppeal,
}: {
  onAppeal: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onAppeal}
      className="inline-flex items-center gap-1 text-xs text-destructive hover:underline font-medium"
      data-ocid="appeal-eligible-btn"
    >
      <AlertCircle className="h-3 w-3" />
      Appeal
      <ChevronRight className="h-3 w-3" />
    </button>
  );
}
