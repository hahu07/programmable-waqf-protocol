import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  Coins,
  Layers,
  Scale,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import { Layout } from "../../components/Layout";
import { StatusBadge } from "../../components/StatusBadge";
import { ApprovalReviewModal } from "../../components/admin/ApprovalReviewModal";
import { AuditLogTable } from "../../components/admin/AuditLogTable";
import { useAuditLog } from "../../hooks/useAuditLog";
import { useAllCauses } from "../../hooks/useCauses";
import { useAllWaqfs, usePendingApprovals } from "../../hooks/useWaqfs";
import {
  generateSampleAuditEntries,
  generateSampleCauses,
  generateSampleWaqfs,
} from "../../lib/sampleData";
import {
  ActionType,
  type Cause,
  CauseStatus,
  Currency,
  type Waqf,
  WaqfStatus,
} from "../../types";

type ReviewSubject =
  | { type: "cause"; entity: Cause }
  | { type: "waqf"; entity: Waqf }
  | null;

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  [Currency.NGN]: "₦",
  [Currency.USD]: "$",
  [Currency.GBP]: "£",
  [Currency.EUR]: "€",
};

function formatCorpus(amount: number, currency: Currency): string {
  const sym = CURRENCY_SYMBOLS[currency];
  if (amount >= 1_000_000_000)
    return `${sym}${(amount / 1_000_000_000).toFixed(2)}B`;
  if (amount >= 1_000_000) return `${sym}${(amount / 1_000_000).toFixed(2)}M`;
  if (amount >= 1_000) return `${sym}${(amount / 1_000).toFixed(0)}K`;
  return `${sym}${amount.toLocaleString()}`;
}

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  sub?: string;
}) {
  return (
    <Card className="card-elevated" data-ocid="stat-card">
      <CardContent className="pt-5 pb-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-muted-foreground">{label}</span>
          <div className="rounded-lg bg-primary/10 p-2">
            <Icon className="h-4 w-4 text-primary" />
          </div>
        </div>
        <p className="text-2xl font-bold font-display text-foreground">
          {value}
        </p>
        {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
      </CardContent>
    </Card>
  );
}

const WORKFLOW_STAGES = [
  {
    label: "Draft",
    description: "Awaiting submission",
    color: "bg-muted/60 text-muted-foreground border-muted-foreground/20",
  },
  {
    label: "Under Review",
    description: "Shariah Board reviewing",
    color: "bg-accent/10 text-accent border-accent/30",
  },
  {
    label: "Approved",
    description: "Active & deployed",
    color: "bg-primary/10 text-primary border-primary/30",
  },
];

export default function AdminGovernancePage() {
  const { data: pendingData } = usePendingApprovals();
  const { data: liveWaqfs } = useAllWaqfs();
  const { data: liveCauses } = useAllCauses();
  const { data: auditRaw } = useAuditLog();

  const waqfs = liveWaqfs?.length ? liveWaqfs : generateSampleWaqfs();
  const causes = liveCauses?.length ? liveCauses : generateSampleCauses();
  const audit = auditRaw?.length ? auditRaw : generateSampleAuditEntries();

  const pendingWaqfs = pendingData?.waqfs.length
    ? pendingData.waqfs
    : waqfs.filter((w) => w.status === WaqfStatus.PendingApproval);
  const pendingCauses = pendingData?.causes.length
    ? pendingData.causes
    : causes.filter((c) => c.status === CauseStatus.UnderReview);

  const [reviewSubject, setReviewSubject] = useState<ReviewSubject>(null);

  // Corpus by currency (active waqfs)
  const currencies = [Currency.NGN, Currency.USD, Currency.GBP, Currency.EUR];
  const corpusByCurrency = currencies.map((cur) => ({
    currency: cur,
    total: waqfs
      .filter((w) => w.currency === cur && w.status === WaqfStatus.Active)
      .reduce((s, w) => s + Number(w.corpusAmount), 0),
    count: waqfs.filter(
      (w) => w.currency === cur && w.status === WaqfStatus.Active,
    ).length,
  }));

  const activeWaqfs = waqfs.filter((w) => w.status === WaqfStatus.Active);
  const approvedCauses = causes.filter(
    (c) => c.status === CauseStatus.Approved,
  );

  // Cause allocation breakdown
  const causeAllocMap: Record<
    string,
    { name: string; category: string; waqfCount: number; totalPct: number }
  > = {};
  for (const waqf of waqfs) {
    for (const alloc of waqf.causeAllocations) {
      const key = alloc.causeId.toString();
      const cause = causes.find((c) => c.id === alloc.causeId);
      if (!causeAllocMap[key]) {
        causeAllocMap[key] = {
          name: cause?.name ?? `Cause #${key}`,
          category: cause?.category ?? "—",
          waqfCount: 0,
          totalPct: 0,
        };
      }
      causeAllocMap[key].waqfCount += 1;
      causeAllocMap[key].totalPct += Number(alloc.percentage);
    }
  }
  const causeAllocRows = Object.values(causeAllocMap);

  // Governance audit (Created/Submitted/Approved only, last 20)
  const govActions = new Set([
    ActionType.Created,
    ActionType.Submitted,
    ActionType.Approved,
  ]);
  const governanceAudit = audit
    .filter((e) => govActions.has(e.action))
    .sort((a, b) => Number(b.timestamp - a.timestamp))
    .slice(0, 20);

  return (
    <Layout
      title="Governance"
      subtitle="Platform overview, corpus breakdown, and audit trail"
    >
      <div className="p-6 space-y-6">
        {/* Workflow state machine */}
        <Card className="card-elevated">
          <CardHeader className="pb-3">
            <CardTitle className="text-heading text-base flex items-center gap-2">
              <Scale className="h-4 w-4 text-primary" />
              Shariah Approval Workflow
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              {WORKFLOW_STAGES.map((stage, idx) => (
                <div key={stage.label} className="flex items-center gap-3">
                  <div
                    className={`rounded-xl border px-5 py-3 min-w-[150px] ${stage.color}`}
                  >
                    <p className="font-semibold text-sm">{stage.label}</p>
                    <p className="text-xs mt-0.5 opacity-75">
                      {stage.description}
                    </p>
                  </div>
                  {idx < WORKFLOW_STAGES.length - 1 && (
                    <span className="text-muted-foreground/40 hidden sm:block text-lg">
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Summary stats */}
        <section>
          <h2 className="text-heading text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-4">
            Corpus Breakdown (Active Waqfs)
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {corpusByCurrency.map(({ currency, total, count }) => (
              <StatCard
                key={currency}
                icon={Coins}
                label={`Total Corpus (${currency})`}
                value={total > 0 ? formatCorpus(total, currency) : "—"}
                sub={
                  count > 0
                    ? `${count} active waqf${count !== 1 ? "s" : ""}`
                    : "No active waqfs"
                }
              />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-4 mt-4">
            <StatCard
              icon={Layers}
              label="Active Waqfs"
              value={activeWaqfs.length}
              sub="Currently active"
            />
            <StatCard
              icon={CheckCircle2}
              label="Approved Causes"
              value={approvedCauses.length}
              sub="Shariah-approved"
            />
            <StatCard
              icon={Clock}
              label="Pending Reviews"
              value={pendingWaqfs.length + pendingCauses.length}
              sub="Awaiting Shariah Board"
            />
          </div>
        </section>

        {/* Cause allocation breakdown */}
        <section>
          <h2 className="text-heading text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-4">
            Cause Allocation Breakdown
          </h2>
          <Card className="card-elevated overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-separate border-spacing-0">
                <thead>
                  <tr className="bg-muted/40">
                    {[
                      "Cause Name",
                      "Category",
                      "Waqfs Referencing",
                      "Total Allocated %",
                    ].map((col) => (
                      <th
                        key={col}
                        className="px-4 py-3 text-left font-semibold text-foreground border-b border-border text-xs uppercase tracking-wide"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {causeAllocRows.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-4 py-8 text-center text-muted-foreground text-sm"
                      >
                        No cause allocations found.
                      </td>
                    </tr>
                  ) : (
                    causeAllocRows.map((row, idx) => (
                      <tr
                        key={row.name}
                        className={cn(
                          idx % 2 === 0 ? "bg-background" : "bg-muted/10",
                        )}
                        data-ocid="governance-alloc-row"
                      >
                        <td className="px-4 py-3 border-b border-border/50 font-medium text-foreground">
                          {row.name}
                        </td>
                        <td className="px-4 py-3 border-b border-border/50">
                          <span className="status-badge text-xs bg-accent/10 text-accent border border-accent/20">
                            #{row.category}
                          </span>
                        </td>
                        <td className="px-4 py-3 border-b border-border/50 text-center font-semibold text-foreground">
                          {row.waqfCount}
                        </td>
                        <td className="px-4 py-3 border-b border-border/50 text-right font-bold text-primary pr-6">
                          {row.totalPct}%
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </section>

        {/* Pending approvals */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="card-elevated">
            <CardHeader className="pb-3">
              <CardTitle className="text-heading text-sm flex items-center gap-2">
                <Building2 className="h-4 w-4 text-primary" />
                Pending Waqfs ({pendingWaqfs.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {pendingWaqfs.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-6">
                  No pending waqfs 🎉
                </p>
              ) : (
                <div className="space-y-2">
                  {pendingWaqfs.map((w) => (
                    <div
                      key={w.id.toString()}
                      className="flex items-center gap-3 rounded-lg border border-border p-3"
                      data-ocid="pending-waqf-card"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-foreground truncate">
                          {w.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(
                            Number(w.createdAt) / 1_000_000,
                          ).toLocaleDateString("en-GB")}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <StatusBadge status={w.status} />
                        <button
                          type="button"
                          className="rounded border border-border px-2 py-1 text-xs hover:bg-muted transition-smooth"
                          onClick={() =>
                            setReviewSubject({ type: "waqf", entity: w })
                          }
                          data-ocid="review-pending-waqf-btn"
                        >
                          Review
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="card-elevated">
            <CardHeader className="pb-3">
              <CardTitle className="text-heading text-sm flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-accent" />
                Pending Causes ({pendingCauses.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {pendingCauses.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-6">
                  No pending causes 🎉
                </p>
              ) : (
                <div className="space-y-2">
                  {pendingCauses.map((c) => (
                    <div
                      key={c.id.toString()}
                      className="flex items-center gap-3 rounded-lg border border-border p-3"
                      data-ocid="pending-cause-card"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-foreground truncate">
                          {c.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {c.category} ·{" "}
                          {new Date(
                            Number(c.createdAt) / 1_000_000,
                          ).toLocaleDateString("en-GB")}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <StatusBadge status={c.status} />
                        <button
                          type="button"
                          className="rounded border border-border px-2 py-1 text-xs hover:bg-muted transition-smooth"
                          onClick={() =>
                            setReviewSubject({ type: "cause", entity: c })
                          }
                          data-ocid="review-pending-cause-btn"
                        >
                          Review
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Governance audit trail */}
        <section>
          <h2 className="text-heading text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-4">
            Governance Audit Trail
            <span className="ml-2 text-xs font-normal text-muted-foreground/60">
              (Created · Submitted · Approved events)
            </span>
          </h2>
          <Card className="card-elevated overflow-hidden">
            <AuditLogTable entries={governanceAudit} />
          </Card>
        </section>
      </div>

      <ApprovalReviewModal
        subject={reviewSubject}
        open={!!reviewSubject}
        onClose={() => setReviewSubject(null)}
      />
    </Layout>
  );
}
