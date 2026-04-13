import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  CheckCircle,
  ClipboardList,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "../../components/Layout";
import { StatusBadge } from "../../components/StatusBadge";
import { ReviewModal } from "../../components/shariah/ReviewModal";
import { useAuth } from "../../contexts/AuthContext";
import { useAuditLog } from "../../hooks/useAuditLog";
import { useApproveCause, useRejectCause } from "../../hooks/useCauses";
import { usePendingApprovals } from "../../hooks/useWaqfs";
import {
  generateSampleAuditEntries,
  generateSampleCauses,
} from "../../lib/sampleData";
import type { Cause } from "../../types";
import { ActionType, CauseStatus, Role } from "../../types";

function StatCard({
  label,
  value,
  icon: Icon,
  colorClass,
}: {
  label: string;
  value: number;
  icon: React.ElementType;
  colorClass: string;
}) {
  return (
    <Card className="card-elevated">
      <CardContent className="pt-5 pb-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-muted-foreground mb-1">{label}</p>
            <p className={`font-display text-2xl font-bold ${colorClass}`}>
              {value}
            </p>
          </div>
          <Icon className={`h-5 w-5 mt-1 ${colorClass} opacity-60`} />
        </div>
      </CardContent>
    </Card>
  );
}

export default function ShariahDashboard() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const { data: pending, isLoading: pendingLoading } = usePendingApprovals();
  const { data: liveAudit } = useAuditLog();
  const approveCause = useApproveCause();
  const rejectCause = useRejectCause();

  const [reviewTarget, setReviewTarget] = useState<{
    type: "cause";
    entity: Cause;
  } | null>(null);

  const pendingCauses = pending?.causes?.length
    ? pending.causes
    : generateSampleCauses().filter(
        (c) => c.status === CauseStatus.UnderReview,
      );

  const auditEntries = liveAudit?.length
    ? liveAudit
    : generateSampleAuditEntries();

  const approvedThisMonth = auditEntries.filter((e) => {
    const now = Date.now();
    const ts = Number(e.timestamp) / 1_000_000;
    const isThisMonth =
      new Date(ts).getMonth() === new Date(now).getMonth() &&
      new Date(ts).getFullYear() === new Date(now).getFullYear();
    return e.action === ActionType.Approved && isThisMonth;
  }).length;

  const rejectedThisMonth = auditEntries.filter((e) => {
    const now = Date.now();
    const ts = Number(e.timestamp) / 1_000_000;
    const isThisMonth =
      new Date(ts).getMonth() === new Date(now).getMonth() &&
      new Date(ts).getFullYear() === new Date(now).getFullYear();
    return e.action === ActionType.Rejected && isThisMonth;
  }).length;

  const topPendingCauses = pendingCauses.slice(0, 5);
  const recentAudit = auditEntries.slice(0, 5);

  async function handleApprove(notes: string) {
    if (!reviewTarget) return;
    try {
      await approveCause.mutateAsync({ id: reviewTarget.entity.id, notes });
      toast.success("Cause approved successfully.");
    } catch {
      toast.error("Approval failed. Please try again.");
    }
    setReviewTarget(null);
  }

  async function handleReject(notes: string) {
    if (!reviewTarget) return;
    try {
      await rejectCause.mutateAsync({ id: reviewTarget.entity.id, notes });
      toast.success("Cause rejected with notes.");
    } catch {
      toast.error("Rejection failed. Please try again.");
    }
    setReviewTarget(null);
  }

  return (
    <Layout
      title="Shariah Board Dashboard"
      subtitle={`As-salamu alaykum, ${profile?.name?.split(" ").pop() ?? "Sheikh"}`}
    >
      {reviewTarget && (
        <ReviewModal
          target={reviewTarget}
          onApprove={handleApprove}
          onReject={handleReject}
          onClose={() => setReviewTarget(null)}
          isPending={approveCause.isPending || rejectCause.isPending}
        />
      )}

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Causes Pending Review"
            value={pendingCauses.length}
            icon={ClipboardList}
            colorClass="text-accent"
          />
          <StatCard
            label="Approved This Month"
            value={approvedThisMonth}
            icon={CheckCircle}
            colorClass="text-primary"
          />
          <StatCard
            label="Rejected This Month"
            value={rejectedThisMonth}
            icon={TrendingUp}
            colorClass="text-destructive"
          />
          <StatCard
            label="Board Members"
            value={3}
            icon={ShieldCheck}
            colorClass="text-primary"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pending Causes Summary */}
          <Card className="card-elevated">
            <CardHeader className="pb-3">
              <CardTitle className="text-heading text-base flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <ClipboardList className="h-4 w-4 text-accent" />
                  Causes Pending Review ({pendingCauses.length})
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate({ to: "/shariah/pending" })}
                  data-ocid="view-all-pending-btn"
                >
                  View all
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {pendingLoading ? (
                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-12 rounded-lg" />
                  ))}
                </div>
              ) : topPendingCauses.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-6">
                  All causes reviewed ✓
                </p>
              ) : (
                <div className="space-y-2">
                  {topPendingCauses.map((cause) => (
                    <button
                      key={cause.id.toString()}
                      type="button"
                      className="w-full flex items-center gap-3 rounded-lg border border-border p-3 hover:bg-muted/30 transition-smooth text-left"
                      onClick={() =>
                        setReviewTarget({ type: "cause", entity: cause })
                      }
                      data-ocid="pending-summary-row"
                    >
                      <BookOpen className="h-4 w-4 text-primary flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-xs truncate">
                          {cause.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Cause ·{" "}
                          {new Date(
                            Number(cause.createdAt) / 1_000_000,
                          ).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "short",
                          })}
                        </p>
                      </div>
                      <StatusBadge status={cause.status} />
                    </button>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Audit */}
          <Card className="card-elevated">
            <CardHeader className="pb-3">
              <CardTitle className="text-heading text-base flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  Recent Audit Trail
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate({ to: "/shariah/audit" })}
                  data-ocid="view-audit-btn"
                >
                  Full trail
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-0">
                {recentAudit.map((entry, idx) => (
                  <div
                    key={entry.id.toString()}
                    className="flex gap-3 text-sm"
                    data-ocid="audit-entry"
                  >
                    <div className="flex flex-col items-center">
                      <div
                        className={`h-2 w-2 rounded-full mt-1.5 flex-shrink-0 ${
                          entry.action === ActionType.Approved
                            ? "bg-primary"
                            : entry.action === ActionType.Rejected
                              ? "bg-destructive"
                              : "bg-accent"
                        }`}
                      />
                      {idx < recentAudit.length - 1 && (
                        <div className="w-px flex-1 bg-border mt-1" />
                      )}
                    </div>
                    <div className="pb-3 min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-medium text-xs text-foreground truncate">
                          {entry.entityName}
                        </p>
                        <span
                          className={`text-xs flex-shrink-0 font-medium ${
                            entry.action === ActionType.Approved
                              ? "text-primary"
                              : entry.action === ActionType.Rejected
                                ? "text-destructive"
                                : "text-muted-foreground"
                          }`}
                        >
                          {entry.action}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {entry.actorRole === Role.ShariahBoard
                          ? "Shariah Board"
                          : entry.actorRole}{" "}
                        · {entry.entityType}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Shariah board notice */}
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-primary mb-1">
                Shariah Governance Mandate
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                All cause approval and rejection decisions are cryptographically
                sealed on the Internet Computer blockchain. Every action creates
                an immutable audit record — this is the foundation of
                Shariah-compliant governance transparency in accordance with
                AAOIFI Governance Standard No. 8.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
