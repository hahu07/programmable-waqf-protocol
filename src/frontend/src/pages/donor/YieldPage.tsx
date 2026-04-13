import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  ArrowRightIcon,
  CoinsIcon,
  InfoIcon,
  LandmarkIcon,
  PercentIcon,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { Layout } from "../../components/Layout";
import { useMyWaqfs } from "../../hooks/useWaqfs";
import { generateSampleWaqfs } from "../../lib/sampleData";
import {
  Currency,
  InstrumentType,
  type InvestmentEntry,
  type Waqf,
  WaqfStatus,
  WaqfType,
} from "../../types";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  [Currency.NGN]: "₦",
  [Currency.USD]: "$",
  [Currency.GBP]: "£",
  [Currency.EUR]: "€",
};

function formatCurrency(amount: bigint, currency: Currency): string {
  const num = Number(amount);
  const sym = CURRENCY_SYMBOLS[currency] ?? "";
  return `${sym}${num.toLocaleString()}`;
}

const INSTRUMENT_LABELS: Record<InstrumentType, string> = {
  [InstrumentType.Sukuk]: "Sukuk",
  [InstrumentType.Murabaha]: "Murabaha",
  [InstrumentType.Ijara]: "Ijara",
  [InstrumentType.Musharakah]: "Musharakah",
  [InstrumentType.CommodityMurabaha]: "Commodity Murabaha",
};

const WAQF_TYPE_LABELS: Record<WaqfType, string> = {
  [WaqfType.Personal]: "Personal",
  [WaqfType.Business]: "Business",
  [WaqfType.Family]: "Family",
  [WaqfType.Joint]: "Joint",
};

// ─── Sub-components ────────────────────────────────────────────────────────────

function InstrumentRow({ entry }: { entry: InvestmentEntry }) {
  const yieldPct =
    entry.amountInvested > 0n
      ? (
          (Number(entry.yieldAccrued) / Number(entry.amountInvested)) *
          100
        ).toFixed(2)
      : "0.00";
  const isPositive = entry.yieldAccrued > 0n;

  return (
    <div className="flex items-center justify-between py-2.5 border-b border-border last:border-0">
      <div className="flex items-start gap-3 min-w-0">
        <span className="investment-badge shrink-0 mt-0.5">
          {INSTRUMENT_LABELS[entry.instrumentType]}
        </span>
        <div className="min-w-0">
          <p className="text-sm text-foreground font-medium leading-snug">
            {formatCurrency(entry.amountInvested, entry.currency)} invested
          </p>
          <p className="text-xs text-muted-foreground">
            Current value: {formatCurrency(entry.currentValue, entry.currency)}
          </p>
        </div>
      </div>
      <div className="text-right shrink-0 ml-3">
        <div className="flex items-center gap-1 justify-end">
          {isPositive ? (
            <TrendingUp className="h-3.5 w-3.5 text-primary" />
          ) : (
            <TrendingDown className="h-3.5 w-3.5 text-destructive" />
          )}
          <p
            className={`text-sm font-display font-bold ${isPositive ? "text-primary" : "text-destructive"}`}
          >
            {isPositive ? "+" : ""}
            {formatCurrency(entry.yieldAccrued, entry.currency)}
          </p>
        </div>
        <p className="text-xs text-muted-foreground">{yieldPct}% return</p>
      </div>
    </div>
  );
}

function WaqfYieldCard({ waqf, index }: { waqf: Waqf; index: number }) {
  const totalYield = waqf.portfolio.reduce(
    (sum, e) => sum + Number(e.yieldAccrued),
    0,
  );
  const totalInvested = waqf.portfolio.reduce(
    (sum, e) => sum + Number(e.amountInvested),
    0,
  );
  const yieldPct =
    totalInvested > 0
      ? ((totalYield / totalInvested) * 100).toFixed(2)
      : "0.00";
  const sym = CURRENCY_SYMBOLS[waqf.currency] ?? "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.07 }}
    >
      <Card
        className="card-elevated geometric-accent-star overflow-hidden"
        data-ocid="waqf-yield-card"
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <CardTitle className="font-display text-base leading-tight truncate">
                {waqf.name}
              </CardTitle>
              <p className="text-xs text-muted-foreground mt-1">
                Corpus:{" "}
                <span className="font-semibold text-foreground">
                  {formatCurrency(waqf.corpusAmount, waqf.currency)}
                </span>
              </p>
            </div>
            <div className="flex flex-col items-end gap-1.5 shrink-0">
              <Badge
                className={
                  waqf.status === WaqfStatus.Active
                    ? "status-active text-xs"
                    : waqf.status === WaqfStatus.PendingApproval
                      ? "status-under-review text-xs"
                      : "status-draft text-xs"
                }
              >
                {waqf.status}
              </Badge>
              <Badge
                variant="outline"
                className="text-xs border-border text-muted-foreground"
              >
                {WAQF_TYPE_LABELS[waqf.waqfType]}
              </Badge>
            </div>
          </div>

          {/* Yield summary strip */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="yield-summary text-center">
              <p className="text-xs text-muted-foreground mb-0.5">
                Instruments
              </p>
              <p className="font-display font-bold text-foreground text-sm">
                {waqf.portfolio.length}
              </p>
            </div>
            <div className="yield-summary text-center border-primary/30 bg-primary/8">
              <p className="text-xs text-muted-foreground mb-0.5">
                Total Yield
              </p>
              <p className="font-display font-bold text-primary text-sm">
                {totalYield > 0 ? `${sym}${totalYield.toLocaleString()}` : "—"}
              </p>
            </div>
            <div className="yield-summary text-center">
              <p className="text-xs text-muted-foreground mb-0.5">Return</p>
              <p className="font-display font-bold text-accent text-sm">
                {yieldPct}%
              </p>
            </div>
          </div>
        </CardHeader>

        {waqf.portfolio.length > 0 ? (
          <CardContent className="pt-0 pb-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
              Investment Breakdown
            </p>
            {waqf.portfolio.map((entry, i) => (
              <InstrumentRow
                key={`${entry.instrumentType}-${i}`}
                entry={entry}
              />
            ))}
          </CardContent>
        ) : (
          <CardContent className="pt-0 pb-4">
            <div className="rounded-lg bg-muted/40 border border-border px-3 py-4 text-center space-y-1.5">
              <p className="text-xs font-semibold text-foreground">
                Portfolio setup in progress
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-xs mx-auto">
                The platform will assign Shariah-compliant instruments — Sukuk,
                Murabaha, Ijara, Musharakah — once the waqf corpus is fully
                funded. Check back shortly.
              </p>
            </div>
          </CardContent>
        )}

        {/* Admin distribution note */}
        <div className="mx-4 mb-4 flex items-start gap-2 rounded-lg bg-muted/50 border border-border px-3 py-2.5">
          <InfoIcon className="h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            Yield distribution is managed by the Fund Administrator.
          </p>
        </div>
      </Card>
    </motion.div>
  );
}

// ─── Islamic geometric empty state ornament ───────────────────────────────────

function EmptyState() {
  return (
    <Card className="card-elevated">
      <CardContent className="py-16 text-center">
        {/* SVG geometric ornament */}
        <div className="flex justify-center mb-6">
          <svg
            width="80"
            height="80"
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Outer 8-point star */}
            <path
              d="M40 4 L46 20 L62 14 L56 30 L72 36 L56 42 L62 58 L46 52 L40 68 L34 52 L18 58 L24 42 L8 36 L24 30 L18 14 L34 20 Z"
              fill="currentColor"
              className="text-primary/15"
            />
            {/* Inner 8-point star */}
            <path
              d="M40 14 L44.5 25 L56 20.5 L51.5 32 L62.5 36 L51.5 40 L56 51.5 L44.5 47 L40 58 L35.5 47 L24 51.5 L28.5 40 L17.5 36 L28.5 32 L24 20.5 L35.5 25 Z"
              fill="currentColor"
              className="text-accent/20"
            />
            {/* Center diamond */}
            <rect
              x="35"
              y="35"
              width="10"
              height="10"
              transform="rotate(45 40 40)"
              fill="currentColor"
              className="text-primary/30"
            />
          </svg>
        </div>
        <p className="font-display text-base font-bold text-foreground mb-1">
          No Yield Data Yet
        </p>
        <p className="text-sm text-muted-foreground max-w-xs mx-auto leading-relaxed">
          Once your Waqf is active and investments are allocated, yield accrual
          data will appear here.
        </p>
        <p className="text-xs text-muted-foreground mt-3 italic">
          Create your first Waqf to begin tracking Islamic investment returns.
        </p>
      </CardContent>
    </Card>
  );
}

// ─── Stat card ────────────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  icon,
  ocid,
  accent,
  isLoading,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  ocid: string;
  accent?: boolean;
  isLoading: boolean;
}) {
  return (
    <Card className="card-elevated" data-ocid={ocid}>
      <CardContent className="p-4 flex items-center gap-4">
        <div
          className={`rounded-lg p-2.5 shrink-0 ${accent ? "bg-accent/15 text-accent" : "bg-primary/10 text-primary"}`}
        >
          {icon}
        </div>
        <div className="min-w-0">
          {isLoading ? (
            <Skeleton className="h-6 w-24 mb-1" />
          ) : (
            <p className="font-display text-xl font-bold text-foreground truncate">
              {value}
            </p>
          )}
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DonorYieldPage() {
  const { data: backendWaqfs, isLoading } = useMyWaqfs();

  const waqfs =
    backendWaqfs && backendWaqfs.length > 0
      ? backendWaqfs
      : generateSampleWaqfs();

  const activeWaqfs = waqfs.filter((w) => w.status === WaqfStatus.Active);

  const allEntries = waqfs.flatMap((w) => w.portfolio);
  const totalYield = allEntries.reduce(
    (sum, e) => sum + Number(e.yieldAccrued),
    0,
  );
  const totalInvested = allEntries.reduce(
    (sum, e) => sum + Number(e.amountInvested),
    0,
  );

  // Corpus = sum of active waqf corpus amounts (NGN-denominated for display)
  const totalCorpusNGN = activeWaqfs.reduce(
    (sum, w) => sum + Number(w.corpusAmount),
    0,
  );

  const yieldPct =
    totalInvested > 0
      ? ((totalYield / totalInvested) * 100).toFixed(2)
      : "0.00";

  const stats = [
    {
      label: "Total Yield Accrued",
      value: totalYield > 0 ? `₦${totalYield.toLocaleString()}` : "—",
      icon: <TrendingUp className="h-5 w-5" />,
      ocid: "stat-total-yield",
      accent: false,
    },
    {
      label: "Total Active Corpus",
      value: `₦${totalCorpusNGN.toLocaleString()}`,
      icon: <LandmarkIcon className="h-5 w-5" />,
      ocid: "stat-total-corpus",
      accent: false,
    },
    {
      label: "Overall Yield Rate",
      value: `${yieldPct}%`,
      icon: <PercentIcon className="h-5 w-5" />,
      ocid: "stat-yield-pct",
      accent: true,
    },
    {
      label: "Active Waqfs",
      value: activeWaqfs.length,
      icon: <CoinsIcon className="h-5 w-5" />,
      ocid: "stat-active-waqfs",
      accent: false,
    },
  ];

  return (
    <Layout
      title="Yield Tracking"
      subtitle="Track Shariah-compliant investment returns across all your Waqf portfolios"
    >
      <div className="p-4 lg:p-6 space-y-6">
        {/* Header stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <StatCard {...s} isLoading={isLoading} />
            </motion.div>
          ))}
        </div>

        {/* Capital preservation notice */}
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.35 }}
          className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex gap-3 arabesque-border"
          data-ocid="capital-preservation-notice"
        >
          <LandmarkIcon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold font-display text-foreground">
              Capital Preservation Principle
            </p>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
              In accordance with Shariah principles, the Waqf corpus is
              perpetual and inviolable. Only the yield generated from
              Shariah-compliant instruments — Sukuk, Murabaha, Ijara, Musharakah
              — is distributed to beneficiaries. The corpus is never reduced.
              Distributions are authorised exclusively by the Fund
              Administrator.
            </p>
          </div>
        </motion.div>

        {/* Waqf yield breakdown */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <CoinsIcon className="h-4 w-4 text-primary" />
            <h2 className="font-display text-base font-bold text-foreground">
              Waqf Yield Breakdown
            </h2>
            <span className="text-xs text-muted-foreground ml-auto">
              {waqfs.length} waqf{waqfs.length !== 1 ? "s" : ""} · read-only
              view
            </span>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-64 w-full rounded-xl" />
              ))}
            </div>
          ) : waqfs.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {waqfs.map((w, i) => (
                <WaqfYieldCard key={w.id.toString()} waqf={w} index={i} />
              ))}
            </div>
          )}
        </div>

        {/* Geometric divider */}
        <div className="geometric-divider" aria-hidden="true" />

        {/* Forecast CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-xl border border-accent/30 bg-accent/5 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          data-ocid="forecast-cta"
        >
          <div className="flex items-start gap-3 min-w-0">
            <div className="rounded-lg bg-accent/15 p-2.5 shrink-0">
              <TrendingUp className="h-5 w-5 text-accent" />
            </div>
            <div className="min-w-0">
              <p className="font-display font-bold text-foreground text-sm">
                View Yield Forecasts
              </p>
              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                See 25-year projections across Conservative, Moderate, and
                Aggressive scenarios for all your Waqfs.
              </p>
            </div>
          </div>
          <Link
            to="/donor/forecast"
            className="inline-flex items-center gap-2 shrink-0 rounded-lg bg-accent text-accent-foreground px-4 py-2 text-sm font-semibold hover:opacity-90 transition-smooth"
            data-ocid="forecast-cta-link"
          >
            View Yield Forecasts
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* Footer note */}
        <p className="text-xs text-muted-foreground text-center pb-2">
          Yield data reflects accrued returns on Shariah-compliant instruments
          only. Figures shown are indicative and subject to final confirmation
          by the Fund Administrator.
        </p>
      </div>
    </Layout>
  );
}
