import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  CreditCard,
  PlusCircle,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { Layout } from "../../components/Layout";
import { StatusBadge } from "../../components/StatusBadge";
import { WaqfCard } from "../../components/donor/WaqfCard";
import { WaqfDetailModal } from "../../components/donor/WaqfDetailModal";
import { useAllCauses } from "../../hooks/useCauses";
import { useMyContributions, useMyWaqfs } from "../../hooks/useWaqfs";
import {
  generateSampleCauses,
  generateSampleWaqfs,
} from "../../lib/sampleData";
import {
  type Cause,
  type Contribution,
  type Waqf,
  WaqfStatus,
} from "../../types";

interface StatCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  icon: React.ReactNode;
  isLoading?: boolean;
}

function StatCard({ label, value, subValue, icon, isLoading }: StatCardProps) {
  return (
    <Card className="card-elevated" data-ocid="stat-card">
      <CardContent className="p-4 flex items-center gap-4">
        <div className="rounded-lg bg-primary/10 p-2.5 text-primary shrink-0">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
            {label}
          </p>
          {isLoading ? (
            <>
              <Skeleton className="h-6 w-16 mt-1" />
              {subValue !== undefined && (
                <Skeleton className="h-3.5 w-24 mt-1" />
              )}
            </>
          ) : (
            <>
              <p className="text-2xl font-bold font-mono text-foreground leading-tight">
                {value}
              </p>
              {subValue && (
                <p className="text-xs text-muted-foreground font-mono mt-0.5 truncate">
                  {subValue}
                </p>
              )}
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function formatCorpus(waqfs: Waqf[]): string {
  const total = waqfs.reduce((sum, w) => {
    if (w.currency === "NGN") return sum + Number(w.corpusAmount);
    return sum;
  }, 0);
  if (total >= 1_000_000_000) return `₦${(total / 1_000_000_000).toFixed(1)}B`;
  if (total >= 1_000_000) return `₦${(total / 1_000_000).toFixed(0)}M`;
  return `₦${total.toLocaleString()}`;
}

function formatPaymentTotal(contributions: Contribution[]): string {
  const completed = contributions.filter((c) => {
    const status =
      typeof c.paymentStatus === "object"
        ? Object.keys(c.paymentStatus as Record<string, unknown>)[0]
        : String(c.paymentStatus);
    return status === "Completed";
  });
  const total = completed.reduce((sum, c) => sum + Number(c.amount), 0);
  if (total >= 1_000_000_000)
    return `NGN ${(total / 1_000_000_000).toFixed(1)}B total paid`;
  if (total >= 1_000_000)
    return `NGN ${(total / 1_000_000).toFixed(1)}M total paid`;
  if (total >= 1_000) return `NGN ${(total / 1_000).toFixed(0)}K total paid`;
  return `NGN ${total.toLocaleString()} total paid`;
}

export default function DashboardPage() {
  const { data: waqfsData, isLoading } = useMyWaqfs();
  const { data: contributionsData, isLoading: isContributionsLoading } =
    useMyContributions();
  const { data: causesData } = useAllCauses();

  const [selectedWaqf, setSelectedWaqf] = useState<Waqf | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const waqfs =
    waqfsData && waqfsData.length > 0 ? waqfsData : generateSampleWaqfs();
  const causes: Cause[] =
    causesData && causesData.length > 0 ? causesData : generateSampleCauses();
  const contributions: Contribution[] = contributionsData ?? [];

  const activeCount = waqfs.filter(
    (w) => w.status === WaqfStatus.Active,
  ).length;
  const pendingCount = waqfs.filter(
    (w) => w.status === WaqfStatus.PendingApproval,
  ).length;
  const paymentCount = contributions.length;
  const paymentSubValue = formatPaymentTotal(contributions);
  const recentWaqfs = waqfs.slice(0, 3);
  const recentCauses = causes.slice(0, 3);

  function openDetail(waqf: Waqf) {
    setSelectedWaqf(waqf);
    setModalOpen(true);
  }

  return (
    <Layout
      title="Donor Dashboard"
      subtitle="Manage your waqf endowments and track impact"
      actions={
        <Link to="/donor/waqfs/create">
          <Button size="sm" className="gap-1.5" data-ocid="create-waqf-btn">
            <PlusCircle className="h-4 w-4" />
            New Waqf
          </Button>
        </Link>
      }
    >
      <div className="p-6 space-y-8">
        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 lg:grid-cols-5 gap-4"
        >
          <StatCard
            label="Total Waqfs"
            value={waqfs.length}
            icon={<BookOpen className="h-5 w-5" />}
            isLoading={isLoading}
          />
          <StatCard
            label="Corpus (NGN)"
            value={formatCorpus(waqfs)}
            icon={<TrendingUp className="h-5 w-5" />}
            isLoading={isLoading}
          />
          <StatCard
            label="Total Payments"
            value={paymentCount}
            subValue={paymentSubValue}
            icon={<CreditCard className="h-5 w-5" />}
            isLoading={isContributionsLoading}
          />
          <StatCard
            label="Active Waqfs"
            value={activeCount}
            icon={<CheckCircle2 className="h-5 w-5" />}
            isLoading={isLoading}
          />
          <StatCard
            label="Pending Approval"
            value={pendingCount}
            icon={<Clock className="h-5 w-5" />}
            isLoading={isLoading}
          />
        </motion.div>

        {/* Islamic banner CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="relative overflow-hidden rounded-xl border border-primary/20 bg-gradient-to-br from-primary/5 via-card to-accent/5 p-6"
        >
          <div className="relative z-10">
            <h2 className="text-heading text-2xl font-bold text-foreground">
              Waqf Creation Wizard
            </h2>
            <p className="text-sm text-muted-foreground mt-1 max-w-lg">
              Establish a lasting legacy through a Shariah-compliant
              programmable waqf. Choose your causes, set beneficiaries, and let
              the endowment grow perpetually.
            </p>
            <Link to="/donor/waqfs/create">
              <Button className="mt-4 gap-2" data-ocid="hero-create-waqf-btn">
                <PlusCircle className="h-4 w-4" />
                Create Your Waqf
              </Button>
            </Link>
          </div>
          <div className="absolute top-0 right-0 h-32 w-32 opacity-10 text-primary pointer-events-none">
            <svg
              viewBox="0 0 100 100"
              className="h-full w-full"
              aria-hidden="true"
            >
              <polygon points="0,0 100,0 100,100" fill="currentColor" />
            </svg>
          </div>
        </motion.div>

        {/* Two-column lower: recent waqfs + recent causes */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Recent Waqfs — occupies 2/3 */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="xl:col-span-2"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-heading text-lg font-bold">Recent Waqfs</h2>
              <Link
                to="/donor/waqfs"
                className="text-sm text-primary hover:underline transition-smooth"
                data-ocid="view-all-waqfs-link"
              >
                View all →
              </Link>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-48 rounded-xl" />
                ))}
              </div>
            ) : recentWaqfs.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/20 py-16 text-center"
                data-ocid="empty-waqfs-state"
              >
                <BookOpen className="h-10 w-10 text-muted-foreground/40 mb-3" />
                <p className="text-base font-semibold text-foreground">
                  No waqfs yet
                </p>
                <p className="text-sm text-muted-foreground mt-1 max-w-xs">
                  Create your first waqf to begin your journey of perpetual
                  charity.
                </p>
                <Link to="/donor/waqfs/create">
                  <Button
                    className="mt-4 gap-2"
                    data-ocid="empty-create-waqf-btn"
                  >
                    <PlusCircle className="h-4 w-4" />
                    Create your first waqf
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recentWaqfs.map((waqf, i) => (
                  <motion.div
                    key={waqf.id.toString()}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <WaqfCard waqf={waqf} onClick={openDetail} />
                  </motion.div>
                ))}
              </div>
            )}
          </motion.section>

          {/* Recent Causes — occupies 1/3 */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="xl:col-span-1"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-heading text-lg font-bold">Active Causes</h2>
            </div>
            <div className="space-y-3" data-ocid="recent-causes-list">
              {recentCauses.map((cause, i) => (
                <motion.div
                  key={cause.id.toString()}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="rounded-lg border border-border bg-card p-3 hover:border-primary/30 transition-smooth"
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="text-sm font-semibold text-foreground line-clamp-1">
                      {cause.name}
                    </p>
                    <StatusBadge
                      status={cause.status}
                      className="text-xs shrink-0"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {cause.description}
                  </p>
                  <div className="mt-2 flex items-center gap-1">
                    <span className="text-xs bg-muted/50 rounded px-2 py-0.5 text-muted-foreground">
                      {cause.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        </div>
      </div>

      <WaqfDetailModal
        waqf={selectedWaqf}
        causes={causes}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </Layout>
  );
}
