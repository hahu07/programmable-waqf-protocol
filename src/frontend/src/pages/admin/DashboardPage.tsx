import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  CreditCard,
} from "lucide-react";
import { Layout } from "../../components/Layout";
import { StatusBadge } from "../../components/StatusBadge";
import { AuditLogTable } from "../../components/admin/AuditLogTable";
import { useAuth } from "../../contexts/AuthContext";
import { useRecentAuditEntries } from "../../hooks/useAuditLog";
import { useAllCauses, usePendingCauses } from "../../hooks/useCauses";
import { usePendingBankTransfers } from "../../hooks/usePayments";
import { useAllWaqfs } from "../../hooks/useWaqfs";
import {
  generateSampleAuditEntries,
  generateSampleCauses,
  generateSampleWaqfs,
} from "../../lib/sampleData";
import { CauseStatus, Currency, WaqfStatus } from "../../types";

function StatCard({
  label,
  value,
  icon: Icon,
  accent,
  isLoading,
}: {
  label: string;
  value: number | string;
  icon: React.ElementType;
  accent?: boolean;
  isLoading?: boolean;
}) {
  return (
    <Card className="card-elevated" data-ocid="stat-card">
      <CardContent className="pt-5 pb-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-muted-foreground mb-1.5 font-medium">
              {label}
            </p>
            {isLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <p
                className={`font-display text-3xl font-bold ${accent ? "text-accent" : "text-primary"}`}
              >
                {value}
              </p>
            )}
          </div>
          <div
            className={`rounded-lg p-2 mt-1 ${accent ? "bg-accent/10" : "bg-primary/10"}`}
          >
            <Icon
              className={`h-5 w-5 ${accent ? "text-accent" : "text-primary"}`}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function AdminDashboard() {
  const { profile } = useAuth();
  const navigate = useNavigate();

  const { data: liveWaqfs, isLoading: loadingWaqfs } = useAllWaqfs();
  const { data: liveCauses, isLoading: loadingCauses } = useAllCauses();
  const { data: pendingCausesData } = usePendingCauses();
  const { data: recentAuditData } = useRecentAuditEntries(10);
  const { data: pendingTransfersData } = usePendingBankTransfers();

  const pendingTransfers = pendingTransfersData?.length ?? 0;

  const waqfs = liveWaqfs?.length ? liveWaqfs : generateSampleWaqfs();
  const causes = liveCauses?.length ? liveCauses : generateSampleCauses();
  const auditEntries = recentAuditData?.length
    ? recentAuditData
    : generateSampleAuditEntries().slice(0, 10);

  const activeWaqfs = waqfs.filter(
    (w) => w.status === WaqfStatus.Active,
  ).length;
  const approvedCauses = causes.filter(
    (c) => c.status === CauseStatus.Approved,
  ).length;
  const pendingCount =
    waqfs.filter((w) => w.status === WaqfStatus.PendingApproval).length +
    (pendingCausesData?.length ??
      causes.filter((c) => c.status === CauseStatus.UnderReview).length);

  const totalCorpusNGN = waqfs
    .filter((w) => w.currency === Currency.NGN)
    .reduce((s, w) => s + Number(w.corpusAmount), 0);
  const corpusDisplay =
    totalCorpusNGN >= 1_000_000_000
      ? `₦${(totalCorpusNGN / 1_000_000_000).toFixed(1)}B`
      : totalCorpusNGN >= 1_000_000
        ? `₦${(totalCorpusNGN / 1_000_000).toFixed(0)}M`
        : `₦${totalCorpusNGN.toLocaleString()}`;

  const isLoading = loadingWaqfs || loadingCauses;

  const stats = [
    { label: "Active Waqfs", value: activeWaqfs, icon: Building2 },
    { label: "Total Corpus (NGN)", value: corpusDisplay, icon: CheckCircle2 },
    { label: "Approved Causes", value: approvedCauses, icon: BookOpen },
    {
      label: "Pending Approvals",
      value: pendingCount,
      icon: Clock,
      accent: true,
    },
  ];

  const pendingItems = [
    ...waqfs
      .filter((w) => w.status === WaqfStatus.PendingApproval)
      .slice(0, 2)
      .map((w) => ({ name: w.name, status: w.status, key: `w-${w.id}` })),
    ...causes
      .filter((c) => c.status === CauseStatus.UnderReview)
      .slice(0, 2)
      .map((c) => ({ name: c.name, status: c.status, key: `c-${c.id}` })),
  ].slice(0, 4);

  return (
    <Layout
      title="Admin Overview"
      subtitle={`Signed in as ${profile?.name ?? "Administrator"}`}
    >
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((s) => (
            <StatCard
              key={s.label}
              label={s.label}
              value={s.value}
              icon={s.icon}
              accent={s.accent}
              isLoading={isLoading}
            />
          ))}
        </div>

        {/* Audit + quick links */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Recent audit table */}
          <Card className="card-elevated lg:col-span-3 overflow-hidden">
            <CardHeader className="pb-3">
              <CardTitle className="text-heading text-base flex items-center justify-between">
                <span>Recent Audit Activity</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs"
                  onClick={() => navigate({ to: "/admin/audit" })}
                  data-ocid="view-full-audit-btn"
                >
                  Full log
                  <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {isLoading ? (
                <div className="space-y-3 p-6">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Skeleton key={i} className="h-12 w-full" />
                  ))}
                </div>
              ) : (
                <AuditLogTable entries={auditEntries} />
              )}
            </CardContent>
          </Card>

          {/* Right panel */}
          <div className="lg:col-span-2 space-y-4">
            {/* Pending */}
            <Card className="card-elevated">
              <CardHeader className="pb-2">
                <CardTitle className="text-heading text-sm flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-accent" />
                    Pending ({pendingCount})
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs"
                    onClick={() => navigate({ to: "/admin/governance" })}
                    data-ocid="view-approvals-btn"
                  >
                    Review
                    <ArrowRight className="ml-1 h-3 w-3" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {pendingItems.map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center gap-2 rounded-lg border border-border p-2.5"
                      data-ocid="pending-item"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium truncate">
                          {item.name}
                        </p>
                      </div>
                      <StatusBadge status={item.status} />
                    </div>
                  ))}
                  {pendingCount === 0 && (
                    <p className="text-xs text-muted-foreground text-center py-3">
                      No pending items 🎉
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Quick links */}
            <Card className="card-elevated">
              <CardHeader className="pb-2">
                <CardTitle className="text-heading text-sm">
                  Quick Links
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {[
                  {
                    label: "Manage Causes",
                    to: "/admin/causes",
                    icon: BookOpen,
                    badge: 0,
                  },
                  {
                    label: "View All Waqfs",
                    to: "/admin/waqfs",
                    icon: Building2,
                    badge: 0,
                  },
                  {
                    label: "Approvals Board",
                    to: "/admin/governance",
                    icon: Clock,
                    badge: 0,
                  },
                  {
                    label: "Full Audit Log",
                    to: "/admin/audit",
                    icon: CheckCircle2,
                    badge: 0,
                  },
                  {
                    label: "Payment Approvals",
                    to: "/admin/payments",
                    icon: CreditCard,
                    badge: pendingTransfers,
                  },
                ].map((link) => (
                  <Button
                    key={link.to}
                    variant="outline"
                    size="sm"
                    className="w-full justify-start text-xs"
                    onClick={() => navigate({ to: link.to })}
                    data-ocid={`quick-link-${link.to.replace("/admin/", "")}`}
                  >
                    <link.icon className="mr-2 h-3.5 w-3.5 text-primary" />
                    {link.label}
                    {link.badge > 0 && (
                      <span className="ml-1.5 inline-flex items-center justify-center rounded-full bg-accent/20 text-accent text-[10px] font-bold px-1.5 py-0.5 min-w-[18px]">
                        {link.badge}
                      </span>
                    )}
                    <ArrowRight className="ml-auto h-3 w-3 text-muted-foreground" />
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
