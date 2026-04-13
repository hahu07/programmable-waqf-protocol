import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { motion } from "motion/react";
import { Layout } from "../../components/Layout";
import {
  formatCurrency,
  formatDate,
} from "../../components/beneficiary/DisbursementRow";
import { useMyDisbursements } from "../../hooks/useBeneficiary";
import { useMyWaqfs } from "../../hooks/useWaqfs";
import {
  generateSampleDisbursements,
  generateSampleWaqfs,
} from "../../lib/sampleData";
import { DisbursementStatus, WaqfType } from "../../types";

// Islamic 8-point star ornament as inline SVG
function StarOrnament({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 2L19 11H28.5L21.5 16.5L24 26L16 21L8 26L10.5 16.5L3.5 11H13Z"
        fill="currentColor"
        opacity="0.15"
      />
      <path
        d="M16 5L18.5 12.5H26.5L20.5 17L22.5 24.5L16 20.5L9.5 24.5L11.5 17L5.5 12.5H13.5Z"
        fill="currentColor"
        opacity="0.1"
      />
    </svg>
  );
}

const WAQF_TYPE_COLORS: Record<WaqfType, string> = {
  [WaqfType.Personal]: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  [WaqfType.Business]: "bg-primary/10 text-primary border-primary/20",
  [WaqfType.Family]: "bg-accent/10 text-accent-foreground border-accent/20",
  [WaqfType.Joint]:
    "bg-secondary/10 text-secondary-foreground border-secondary/20",
};

// Beneficiary waqfs from sample data filtered to those with disbursements
const BENEFICIARY_WAQF_IDS = new Set([1, 4, 6]);

export default function BeneficiaryDashboard() {
  const { data: backendDisbursements, isLoading: disbLoading } =
    useMyDisbursements();
  const { data: backendWaqfs, isLoading: waqfLoading } = useMyWaqfs();

  const disbursements =
    backendDisbursements && backendDisbursements.length > 0
      ? backendDisbursements
      : generateSampleDisbursements();

  const waqfs =
    backendWaqfs && backendWaqfs.length > 0
      ? backendWaqfs
      : generateSampleWaqfs().filter((w) =>
          BENEFICIARY_WAQF_IDS.has(Number(w.id)),
        );

  const isLoading = disbLoading || waqfLoading;

  // Build waqf name map for disbursements
  const waqfNameMap = new Map(waqfs.map((w) => [w.id.toString(), w]));

  const completedDisbursements = disbursements.filter(
    (d) => d.status === DisbursementStatus.Completed,
  );
  const totalReceived = completedDisbursements.reduce(
    (sum, d) => sum + Number(d.amount),
    0,
  );
  const pendingCount = disbursements.filter(
    (d) => d.status === DisbursementStatus.Pending,
  ).length;

  // Per-waqf totals
  const perWaqfTotals = new Map<string, number>();
  for (const d of completedDisbursements) {
    const key = d.waqfId.toString();
    perWaqfTotals.set(key, (perWaqfTotals.get(key) ?? 0) + Number(d.amount));
  }

  const stats = [
    {
      label: "Linked Waqfs",
      value: waqfs.length,
      icon: <Users className="h-5 w-5" />,
      ocid: "stat-linked-waqfs",
    },
    {
      label: "Total Received",
      value: `₦${totalReceived.toLocaleString()}`,
      icon: <Wallet className="h-5 w-5" />,
      ocid: "stat-total-received",
    },
    {
      label: "Pending Disbursements",
      value: pendingCount,
      icon: <Clock className="h-5 w-5" />,
      ocid: "stat-pending",
    },
  ];

  const recentDisbursements = [...disbursements]
    .sort((a, b) => Number(b.disbursedAt - a.disbursedAt))
    .slice(0, 3);

  return (
    <Layout
      title="Beneficiary Dashboard"
      subtitle="Your waqf allocations and yield disbursements"
    >
      <div className="p-4 lg:p-6 space-y-6">
        {/* Greeting banner */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden rounded-xl bg-card border border-border p-5 flex items-center gap-4"
          data-ocid="beneficiary-greeting"
        >
          <StarOrnament className="absolute right-4 top-2 w-16 h-16 text-primary" />
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-xl shrink-0">
            🌿
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold text-foreground">
              Assalamu Alaykum
            </h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              Welcome to your Beneficiary portal. Waqf yield disbursements are
              managed here with full transparency and Shariah compliance.
            </p>
          </div>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card
                className="card-elevated geometric-accent-star"
                data-ocid={s.ocid}
              >
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="rounded-lg bg-primary/10 p-2.5 text-primary shrink-0">
                    {s.icon}
                  </div>
                  <div className="min-w-0">
                    {isLoading ? (
                      <Skeleton className="h-6 w-24 mb-1" />
                    ) : (
                      <p className="font-display text-xl font-bold text-foreground">
                        {s.value}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {s.label}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Waqf allocation cards grid */}
        <section>
          <h3 className="font-display text-base font-bold text-foreground mb-3 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            My Waqf Allocations
          </h3>
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-44 w-full" />
              ))}
            </div>
          ) : waqfs.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-16 rounded-xl border border-border bg-muted/20"
              data-ocid="empty-waqfs"
            >
              <StarOrnament className="w-16 h-16 text-primary mb-3" />
              <p className="text-sm font-medium text-foreground">
                No waqfs allocated yet
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Your waqf allocations will appear here once assigned by an
                Admin.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {waqfs.map((w, i) => {
                const myTotal = perWaqfTotals.get(w.id.toString()) ?? 0;
                const myBeneficiary = w.beneficiaries[0];
                const allocPct = myBeneficiary
                  ? Number(myBeneficiary.allocationPct)
                  : 0;
                const typeColor =
                  WAQF_TYPE_COLORS[w.waqfType] ??
                  "bg-muted text-muted-foreground border-border";

                return (
                  <motion.div
                    key={w.id.toString()}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.07 }}
                  >
                    <Card
                      className="card-elevated relative overflow-hidden"
                      data-ocid="waqf-allocation-card"
                    >
                      {/* Geometric corner ornament */}
                      <div className="absolute top-0 right-0 w-20 h-20 pointer-events-none">
                        <StarOrnament className="w-full h-full text-primary" />
                      </div>
                      <CardHeader className="pb-2 pr-12">
                        <div className="flex items-start gap-2">
                          <CardTitle className="text-sm font-display font-bold text-foreground line-clamp-2 flex-1">
                            {w.name}
                          </CardTitle>
                        </div>
                        <Badge className={`${typeColor} text-xs w-fit mt-1`}>
                          {w.waqfType} Waqf
                        </Badge>
                      </CardHeader>
                      <CardContent className="space-y-3 pt-0">
                        {/* Allocation bar */}
                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-muted-foreground">
                              My Allocation
                            </span>
                            <span className="font-semibold text-primary">
                              {allocPct}%
                            </span>
                          </div>
                          <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                            <div
                              className="h-full rounded-full bg-primary transition-smooth"
                              style={{ width: `${Math.min(allocPct, 100)}%` }}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="yield-summary">
                            <p className="text-muted-foreground">
                              Total Received
                            </p>
                            <p className="font-display font-bold text-foreground mt-0.5">
                              {myTotal > 0
                                ? `₦${myTotal.toLocaleString()}`
                                : "—"}
                            </p>
                          </div>
                          <div className="yield-summary">
                            <p className="text-muted-foreground">Corpus</p>
                            <p className="font-display font-bold text-foreground mt-0.5">
                              {formatCurrency(w.corpusAmount, w.currency)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            {w.status}
                          </Badge>
                          <Link
                            to="/beneficiary/disbursements"
                            className="text-xs text-primary hover:underline flex items-center gap-1 font-medium transition-smooth"
                            data-ocid="view-disbursements-link"
                          >
                            View Disbursements{" "}
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}
        </section>

        {/* Geometric divider */}
        <div className="geometric-divider" />

        {/* Recent disbursements */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display text-base font-bold text-foreground flex items-center gap-2">
              <Wallet className="h-4 w-4 text-primary" />
              Recent Disbursements
            </h3>
            <Link
              to="/beneficiary/disbursements"
              className="text-xs text-primary hover:underline flex items-center gap-1 font-medium"
              data-ocid="view-all-disbursements-link"
            >
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : recentDisbursements.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-12 rounded-xl border border-border bg-muted/20 text-center"
              data-ocid="empty-disbursements"
            >
              <Wallet className="h-8 w-8 text-muted-foreground/30 mb-2" />
              <p className="text-sm text-muted-foreground">
                No disbursements yet
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {recentDisbursements.map((d, i) => {
                const waqf = waqfNameMap.get(d.waqfId.toString());
                return (
                  <motion.div
                    key={d.id.toString()}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.06 }}
                  >
                    <Card
                      className="card-elevated arabesque-border"
                      data-ocid="recent-disbursement-card"
                    >
                      <CardContent className="p-3">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <p className="text-xs text-muted-foreground line-clamp-1 flex-1">
                            {waqf?.name ?? `Waqf #${d.waqfId.toString()}`}
                          </p>
                          {d.status === DisbursementStatus.Completed ? (
                            <Badge className="bg-primary/10 text-primary border-primary/20 gap-1 text-xs shrink-0">
                              <CheckCircle2 className="h-2.5 w-2.5" />
                              Done
                            </Badge>
                          ) : (
                            <Badge className="bg-accent/10 text-accent-foreground border-accent/20 gap-1 text-xs shrink-0">
                              <Clock className="h-2.5 w-2.5" />
                              Pending
                            </Badge>
                          )}
                        </div>
                        <p className="font-display font-bold text-lg text-foreground">
                          {formatCurrency(d.amount, d.currency)}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {formatDate(d.disbursedAt)}
                        </p>
                        {d.notes && (
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-1 italic">
                            {d.notes}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}
        </section>

        {/* Yield info callout */}
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex gap-3">
          <TrendingUp className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-foreground">
              How yield disbursements work
            </p>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
              Yield from Shariah-compliant investments accrues in each Waqf
              portfolio. The Admin manually triggers disbursements to named
              beneficiaries per the Waqf deed's allocation percentages. The
              original corpus is never distributed — only the yield.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
