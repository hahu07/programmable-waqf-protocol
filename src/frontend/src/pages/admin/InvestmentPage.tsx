import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  AlertCircle,
  BarChart3,
  CheckCircle2,
  CoinsIcon,
  ExternalLink,
  History,
  LineChart,
  RefreshCw,
  Save,
  Settings2,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "../../components/Layout";
import { InstrumentBadge } from "../../components/investment/InstrumentBadge";
import { PortfolioDetailModal } from "../../components/investment/PortfolioDetailModal";
import { ProposeRebalanceModal } from "../../components/investment/ProposeRebalanceModal";
import {
  useApproveRebalance,
  useExecuteRebalance,
  useGlobalRebalanceConfig,
  useRunDriftCheck,
  useSetGlobalRebalanceConfig,
  useTriggerHistory,
} from "../../hooks/useInvestment";
import { useAllWaqfs } from "../../hooks/useWaqfs";
import {
  generateSampleGlobalRebalanceConfig,
  generateSampleRebalanceRecords,
  generateSampleTriggerHistory,
  generateSampleWaqfs,
} from "../../lib/sampleData";
import {
  Currency,
  InstrumentType,
  type RebalanceRecord,
  RebalanceStatus,
  TriggerSource,
  type Waqf,
  WaqfStatus,
} from "../../types";

type Tab = "portfolios" | "triggers" | "forecast";

function formatCurrency(amount: bigint, currency: Currency): string {
  const num = Number(amount);
  const symbols: Record<Currency, string> = {
    [Currency.NGN]: "₦",
    [Currency.USD]: "$",
    [Currency.GBP]: "£",
    [Currency.EUR]: "€",
  };
  return `${symbols[currency] ?? ""}${num.toLocaleString()}`;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Summarise portfolio as "Murabaha 40% · Sukuk 35% · Ijara 25%" */
function portfolioSummary(portfolio: Waqf["portfolio"]): string {
  if (portfolio.length === 0) return "No instruments";
  const total = portfolio.reduce((s, e) => s + Number(e.amountInvested), 0);
  if (total === 0) return portfolio.map((e) => e.instrumentType).join(" · ");
  return portfolio
    .map((e) => {
      const pct = Math.round((Number(e.amountInvested) / total) * 100);
      return `${e.instrumentType} ${pct}%`;
    })
    .join(" · ");
}

const WAQF_TYPE_COLORS: Record<string, string> = {
  Personal: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  Business: "bg-primary/10 text-primary border-primary/20",
  Family: "bg-accent/10 text-accent border-accent/20",
  Joint: "bg-muted text-foreground/70 border-border",
};

const STATUS_COLORS: Record<RebalanceStatus, string> = {
  [RebalanceStatus.Proposed]:
    "bg-accent/15 text-accent-foreground border-accent/30",
  [RebalanceStatus.Approved]: "bg-primary/10 text-primary border-primary/20",
  [RebalanceStatus.Executed]: "bg-muted text-muted-foreground border-border",
};

const ALL_INSTRUMENTS = [
  InstrumentType.Sukuk,
  InstrumentType.Murabaha,
  InstrumentType.Ijara,
  InstrumentType.Musharakah,
  InstrumentType.CommodityMurabaha,
];

const INSTRUMENT_LABELS: Record<InstrumentType, string> = {
  [InstrumentType.Sukuk]: "Sukuk",
  [InstrumentType.Murabaha]: "Murabaha",
  [InstrumentType.Ijara]: "Ijara",
  [InstrumentType.Musharakah]: "Musharakah",
  [InstrumentType.CommodityMurabaha]: "Commodity Murabaha",
};

function TriggerSourceBadge({ source }: { source: TriggerSource }) {
  if (source === TriggerSource.Automated) {
    return (
      <Badge
        variant="outline"
        className="text-xs bg-accent/15 text-accent border-accent/30 flex items-center gap-1 shrink-0"
      >
        <Zap className="h-2.5 w-2.5" />
        Auto
      </Badge>
    );
  }
  return (
    <Badge
      variant="outline"
      className="text-xs bg-primary/10 text-primary border-primary/20 flex items-center gap-1 shrink-0"
    >
      <Settings2 className="h-2.5 w-2.5" />
      Manual
    </Badge>
  );
}

function RebalanceCard({
  record,
  waqfs,
}: { record: RebalanceRecord; waqfs: Waqf[] }) {
  const approveRebalance = useApproveRebalance();
  const executeRebalance = useExecuteRebalance();
  const waqf = waqfs.find((w) => w.id === record.waqfId);

  function handleApprove() {
    approveRebalance.mutate(
      { id: record.id, notes: null },
      {
        onSuccess: () => toast.success("Rebalance approved."),
        onError: () => toast.error("Failed to approve."),
      },
    );
  }

  function handleExecute() {
    executeRebalance.mutate(record.id, {
      onSuccess: () => toast.success("Rebalance executed."),
      onError: () => toast.error("Failed to execute."),
    });
  }

  return (
    <div
      className="rounded-xl border border-border bg-card p-4 space-y-3"
      data-ocid="rebalance-card"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground truncate">
            {waqf?.name ?? `Waqf #${record.waqfId.toString()}`}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {record.instruments.length} instruments · Proposed{" "}
            {formatDate(record.proposedAt)}
          </p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <TriggerSourceBadge source={record.triggerSource} />
          <Badge
            variant="outline"
            className={`text-xs ${STATUS_COLORS[record.status]}`}
          >
            {record.status}
          </Badge>
        </div>
      </div>

      {/* Proposed instruments */}
      <div className="flex flex-wrap gap-1.5">
        {record.instruments.map((inst, i) => (
          <div
            key={`${inst.instrumentType}-${i}`}
            className="flex items-center gap-1"
          >
            <InstrumentBadge type={inst.instrumentType} />
            <span className="text-xs text-muted-foreground">
              {formatCurrency(inst.amountInvested, inst.currency)}
            </span>
          </div>
        ))}
      </div>

      {record.adminNotes && (
        <p className="text-xs text-muted-foreground bg-muted/40 rounded-lg p-2 leading-relaxed">
          {record.adminNotes}
        </p>
      )}

      <div className="flex gap-2">
        {record.status === RebalanceStatus.Proposed && (
          <Button
            size="sm"
            variant="outline"
            onClick={handleApprove}
            disabled={approveRebalance.isPending}
            className="text-xs"
            data-ocid="rebalance-approve-btn"
          >
            <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
            Approve
          </Button>
        )}
        {record.status === RebalanceStatus.Approved && (
          <Button
            size="sm"
            onClick={handleExecute}
            disabled={executeRebalance.isPending}
            className="text-xs"
            data-ocid="rebalance-execute-btn"
          >
            <RefreshCw className="h-3.5 w-3.5 mr-1" />
            Execute
          </Button>
        )}
        {record.status === RebalanceStatus.Executed && (
          <span className="text-xs text-muted-foreground flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
            Executed
          </span>
        )}
      </div>
    </div>
  );
}

/** Threshold row — min/max editable number inputs */
function ThresholdRow({
  instrument,
  min,
  max,
  onChange,
}: {
  instrument: InstrumentType;
  min: number;
  max: number;
  onChange: (
    instrument: InstrumentType,
    field: "min" | "max",
    val: number,
  ) => void;
}) {
  return (
    <div className="grid grid-cols-[1fr_80px_80px] gap-3 items-center py-2.5 border-b border-border last:border-0">
      <div className="flex items-center gap-2">
        <InstrumentBadge type={instrument} />
        <span className="text-xs text-muted-foreground hidden sm:inline">
          {INSTRUMENT_LABELS[instrument]}
        </span>
      </div>
      <div className="relative">
        <input
          type="number"
          min={0}
          max={100}
          value={min}
          onChange={(e) => onChange(instrument, "min", Number(e.target.value))}
          className="w-full rounded-md border border-input bg-background px-2 py-1 text-xs text-foreground text-right focus:outline-none focus:ring-1 focus:ring-primary"
          data-ocid="threshold-min-input"
        />
        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground pointer-events-none">
          %
        </span>
      </div>
      <div className="relative">
        <input
          type="number"
          min={0}
          max={100}
          value={max}
          onChange={(e) => onChange(instrument, "max", Number(e.target.value))}
          className="w-full rounded-md border border-input bg-background px-2 py-1 text-xs text-foreground text-right focus:outline-none focus:ring-1 focus:ring-primary"
          data-ocid="threshold-max-input"
        />
        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground pointer-events-none">
          %
        </span>
      </div>
    </div>
  );
}

/** Rebalance Triggers tab content */
function RebalanceTriggersPanel({ waqfs }: { waqfs: Waqf[] }) {
  const { data: backendConfig } = useGlobalRebalanceConfig();
  const { data: backendTriggers } = useTriggerHistory();
  const setConfig = useSetGlobalRebalanceConfig();
  const runDriftCheck = useRunDriftCheck();

  const config = backendConfig ?? generateSampleGlobalRebalanceConfig();
  const triggers =
    backendTriggers && backendTriggers.length > 0
      ? backendTriggers
      : generateSampleTriggerHistory();

  // Local editable state for thresholds
  const [thresholds, setThresholds] = useState<
    Record<InstrumentType, { min: number; max: number }>
  >(() => {
    const map = {} as Record<InstrumentType, { min: number; max: number }>;
    for (const t of config.thresholds) {
      map[t.instrumentType] = { min: Number(t.minPct), max: Number(t.maxPct) };
    }
    // fill any missing instruments with defaults
    for (const inst of ALL_INSTRUMENTS) {
      if (!map[inst]) map[inst] = { min: 5, max: 40 };
    }
    return map;
  });

  const [driftResults, setDriftResults] = useState<Array<{
    waqfId: bigint;
    hasDrift: boolean;
    driftedInstruments: InstrumentType[];
    proposalId?: bigint;
  }> | null>(null);

  function handleThresholdChange(
    instrument: InstrumentType,
    field: "min" | "max",
    val: number,
  ) {
    setThresholds((prev) => ({
      ...prev,
      [instrument]: { ...prev[instrument], [field]: val },
    }));
  }

  function handleSaveConfig() {
    const payload = ALL_INSTRUMENTS.map((inst) => ({
      instrumentType: inst,
      minPct: BigInt(thresholds[inst].min),
      maxPct: BigInt(thresholds[inst].max),
    }));
    setConfig.mutate(payload, {
      onSuccess: () => toast.success("Thresholds saved successfully."),
      onError: () => toast.error("Failed to save thresholds."),
    });
  }

  function handleRunDriftCheck() {
    runDriftCheck.mutate(undefined, {
      onSuccess: (results) => {
        setDriftResults(results);
        const drifted = results.filter((r) => r.hasDrift).length;
        if (drifted > 0) {
          toast.success(
            `Drift detected in ${drifted} portfolio(s). Rebalance proposal(s) auto-created.`,
          );
        } else {
          toast.success("No drift detected. All portfolios within thresholds.");
        }
      },
      onError: () => toast.error("Drift check failed."),
    });
  }

  return (
    <div className="space-y-6">
      {/* Panel 1 — Global Threshold Configuration */}
      <Card className="card-elevated" data-ocid="threshold-config-panel">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <CardTitle className="font-display text-base flex items-center gap-2">
                <Settings2 className="h-4 w-4 text-primary" />
                Global Threshold Configuration
              </CardTitle>
              <p className="text-xs text-muted-foreground mt-1">
                Set min/max allocation % for each instrument. Portfolios
                drifting outside these bounds will trigger auto-rebalance
                proposals.
              </p>
            </div>
            <Button
              size="sm"
              onClick={handleRunDriftCheck}
              disabled={runDriftCheck.isPending}
              variant="outline"
              className="shrink-0 text-xs"
              data-ocid="run-drift-check-btn"
            >
              <Zap className="h-3.5 w-3.5 mr-1.5" />
              {runDriftCheck.isPending ? "Checking…" : "Run Drift Check"}
            </Button>
          </div>
          {config.updatedAt > BigInt(0) && (
            <p className="text-xs text-muted-foreground mt-2 pt-2 border-t border-border">
              Last updated: {formatDate(config.updatedAt)} · by{" "}
              <span className="font-mono text-foreground/70">
                {config.updatedBy.toText().slice(0, 14)}…
              </span>
            </p>
          )}
        </CardHeader>
        <CardContent className="space-y-1 pt-0">
          {/* Column headers */}
          <div className="grid grid-cols-[1fr_80px_80px] gap-3 pb-1">
            <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              Instrument
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground text-right">
              Min %
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground text-right">
              Max %
            </span>
          </div>
          {ALL_INSTRUMENTS.map((inst) => (
            <ThresholdRow
              key={inst}
              instrument={inst}
              min={thresholds[inst]?.min ?? 5}
              max={thresholds[inst]?.max ?? 40}
              onChange={handleThresholdChange}
            />
          ))}
          <div className="pt-3">
            <Button
              size="sm"
              onClick={handleSaveConfig}
              disabled={setConfig.isPending}
              className="text-xs"
              data-ocid="save-thresholds-btn"
            >
              <Save className="h-3.5 w-3.5 mr-1.5" />
              {setConfig.isPending ? "Saving…" : "Save Thresholds"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Drift check inline results */}
      {driftResults && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <Card
            className="card-elevated border-primary/20"
            data-ocid="drift-results-panel"
          >
            <CardHeader className="pb-2">
              <CardTitle className="font-display text-sm flex items-center gap-2">
                <Zap className="h-4 w-4 text-accent" />
                Drift Check Results
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 pt-0">
              {driftResults.length === 0 ? (
                <p className="text-xs text-muted-foreground">
                  No portfolios checked.
                </p>
              ) : (
                driftResults.map((r) => {
                  const w = waqfs.find((wq) => wq.id === r.waqfId);
                  return (
                    <div
                      key={r.waqfId.toString()}
                      className={`flex items-start gap-3 rounded-lg p-2.5 ${r.hasDrift ? "bg-accent/10 border border-accent/20" : "bg-primary/5 border border-primary/10"}`}
                    >
                      {r.hasDrift ? (
                        <AlertCircle className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-foreground">
                          {w?.name ?? `Waqf #${r.waqfId}`}
                        </p>
                        {r.hasDrift ? (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {r.driftedInstruments.map((inst) => (
                              <InstrumentBadge key={inst} type={inst} />
                            ))}
                          </div>
                        ) : (
                          <p className="text-xs text-muted-foreground mt-0.5">
                            All instruments within thresholds
                          </p>
                        )}
                        {r.proposalId && (
                          <p className="text-[10px] text-accent mt-1">
                            Proposal #{r.proposalId.toString()} auto-created
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Panel 2 — Trigger History */}
      <Card className="card-elevated" data-ocid="trigger-history-panel">
        <CardHeader className="pb-3">
          <CardTitle className="font-display text-base flex items-center gap-2">
            <History className="h-4 w-4 text-primary" />
            Trigger History
          </CardTitle>
          <p className="text-xs text-muted-foreground mt-1">
            All automated drift detections across waqf portfolios
          </p>
        </CardHeader>
        <CardContent className="pt-0">
          {triggers.length === 0 ? (
            <div className="py-10 text-center">
              <History className="h-8 w-8 text-muted-foreground/30 mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">
                No drift triggers recorded yet.
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Run a drift check to start tracking portfolio deviations.
              </p>
            </div>
          ) : (
            <div className="space-y-0 rounded-lg border border-border overflow-hidden">
              {/* Table header */}
              <div className="bg-muted/40 border-b border-border px-4 py-2.5 hidden sm:grid sm:grid-cols-[1fr_auto_auto_auto] gap-4 items-center">
                <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                  Waqf / Detected
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                  Drifted Instruments
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                  Source
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground text-right">
                  Proposal
                </span>
              </div>
              {triggers.map((trigger, idx) => {
                const w = waqfs.find((wq) => wq.id === trigger.waqfId);
                return (
                  <motion.div
                    key={trigger.id.toString()}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.06 }}
                    className="border-b border-border last:border-0 hover:bg-muted/20 transition-smooth"
                    data-ocid="trigger-history-row"
                  >
                    {/* Mobile */}
                    <div className="sm:hidden p-4 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-foreground truncate">
                            {w?.name ?? `Waqf #${trigger.waqfId}`}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {formatDate(trigger.detectedAt)}
                          </p>
                        </div>
                        <TriggerSourceBadge source={trigger.triggerSource} />
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {trigger.driftedInstruments.map((inst) => (
                          <InstrumentBadge key={inst} type={inst} />
                        ))}
                      </div>
                      {trigger.proposalId ? (
                        <p className="text-xs text-primary font-medium">
                          Proposal #{trigger.proposalId.toString()} created
                        </p>
                      ) : (
                        <p className="text-xs text-muted-foreground">
                          No proposal generated
                        </p>
                      )}
                    </div>

                    {/* Desktop */}
                    <div className="hidden sm:grid sm:grid-cols-[1fr_auto_auto_auto] gap-4 items-center px-4 py-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {w?.name ?? `Waqf #${trigger.waqfId}`}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {formatDate(trigger.detectedAt)}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1 justify-start">
                        {trigger.driftedInstruments.map((inst) => (
                          <InstrumentBadge key={inst} type={inst} />
                        ))}
                      </div>
                      <TriggerSourceBadge source={trigger.triggerSource} />
                      <div className="text-right">
                        {trigger.proposalId ? (
                          <span className="text-xs font-semibold text-primary">
                            #{trigger.proposalId.toString()}
                          </span>
                        ) : (
                          <span className="text-xs text-muted-foreground">
                            —
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default function AdminInvestmentPage() {
  const { data: backendWaqfs, isLoading } = useAllWaqfs();
  const waqfs =
    backendWaqfs && backendWaqfs.length > 0
      ? backendWaqfs
      : generateSampleWaqfs();

  const activeWaqfs = waqfs.filter(
    (w) => w.status === WaqfStatus.Active && w.portfolio.length > 0,
  );

  const rebalanceRecords = generateSampleRebalanceRecords();
  const pendingRebalances = rebalanceRecords.filter(
    (r) => r.status === RebalanceStatus.Proposed,
  ).length;

  const totalPortfolioValue = waqfs
    .flatMap((w) => w.portfolio)
    .reduce((sum, e) => sum + Number(e.currentValue), 0);

  const totalYield = waqfs
    .flatMap((w) => w.portfolio)
    .reduce((sum, e) => sum + Number(e.yieldAccrued), 0);

  const [activeTab, setActiveTab] = useState<Tab>("portfolios");
  const [proposeOpen, setProposeOpen] = useState(false);
  const [detailWaqf, setDetailWaqf] = useState<Waqf | null>(null);

  const statCards = [
    {
      label: "Total Corpus Under Management",
      value: `₦${totalPortfolioValue.toLocaleString()}`,
      icon: <BarChart3 className="h-5 w-5" />,
    },
    {
      label: "Total Yield Accrued",
      value: `₦${totalYield.toLocaleString()}`,
      icon: <TrendingUp className="h-5 w-5" />,
    },
    {
      label: "Active Waqfs",
      value: activeWaqfs.length,
      icon: <CoinsIcon className="h-5 w-5" />,
    },
    {
      label: "Pending Rebalances",
      value: pendingRebalances,
      icon: <RefreshCw className="h-5 w-5" />,
    },
  ];

  return (
    <Layout
      title="Investment Portfolio"
      subtitle="Monitor Waqf portfolios, manage rebalancing and yield distribution"
    >
      <div className="p-4 lg:p-6 space-y-6">
        {/* Header actions */}
        <div className="flex items-center justify-between gap-3">
          <h1 className="font-display text-xl font-bold text-foreground">
            Portfolio Management
          </h1>
          <Button
            onClick={() => setProposeOpen(true)}
            className="rebalance-action hidden sm:flex items-center gap-2"
            data-ocid="propose-rebalance-trigger"
          >
            <RefreshCw className="h-4 w-4" />
            Propose Rebalance
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
            >
              <Card className="card-elevated" data-ocid="stat-card">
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
                    <p className="text-xs text-muted-foreground leading-tight">
                      {s.label}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 p-1 bg-muted/40 rounded-xl w-fit border border-border">
          <button
            type="button"
            onClick={() => setActiveTab("portfolios")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${
              activeTab === "portfolios"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
            data-ocid="tab-portfolios"
          >
            <BarChart3 className="h-4 w-4" />
            Portfolios & Queue
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("triggers")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${
              activeTab === "triggers"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
            data-ocid="tab-triggers"
          >
            <Zap className="h-4 w-4" />
            Rebalance Triggers
            <Badge
              variant="outline"
              className="text-[10px] bg-accent/15 text-accent border-accent/30 ml-1"
            >
              Auto
            </Badge>
          </button>
          <Link
            to="/admin/forecast"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${
              activeTab === "forecast"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
            data-ocid="tab-forecast"
          >
            <LineChart className="h-4 w-4" />
            Yield Forecasting
            <Badge
              variant="outline"
              className="text-[10px] bg-primary/10 text-primary border-primary/20 ml-1"
            >
              25yr
            </Badge>
          </Link>
        </div>

        {/* Tab Content */}
        {activeTab === "portfolios" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Portfolio table (2/3) */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-foreground flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-primary" />
                  Active Waqf Portfolios
                </h2>
                <span className="text-xs text-muted-foreground">
                  {activeWaqfs.length} waqfs with holdings
                </span>
              </div>

              {isLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-20 w-full" />
                  ))}
                </div>
              ) : activeWaqfs.length === 0 ? (
                <Card className="card-elevated">
                  <CardContent className="py-12 text-center">
                    <BarChart3 className="h-10 w-10 text-muted-foreground/30 mx-auto mb-3" />
                    <p className="text-sm font-medium text-foreground">
                      No active portfolios
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Active Waqfs with portfolio entries will appear here.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="rounded-xl border border-border overflow-hidden">
                  <div className="bg-muted/40 border-b border-border px-4 py-3 hidden sm:grid sm:grid-cols-[1fr_auto_auto_auto_auto] gap-4 items-center">
                    <span className="text-xs font-semibold text-muted-foreground">
                      Waqf
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">
                      Type
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground text-right">
                      Instruments
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground text-right">
                      Portfolio Value
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground text-right">
                      Yield
                    </span>
                  </div>

                  {activeWaqfs.map((waqf, idx) => {
                    const totalVal = waqf.portfolio.reduce(
                      (s, e) => s + Number(e.currentValue),
                      0,
                    );
                    const totalYieldWaqf = waqf.portfolio.reduce(
                      (s, e) => s + Number(e.yieldAccrued),
                      0,
                    );
                    const currency =
                      waqf.portfolio[0]?.currency ?? waqf.currency;

                    return (
                      <motion.div
                        key={waqf.id.toString()}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.06 }}
                        className="border-b border-border last:border-0 hover:bg-muted/20 transition-smooth"
                        data-ocid="portfolio-table-row"
                      >
                        {/* Mobile layout */}
                        <div className="sm:hidden p-4 space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-semibold text-sm text-foreground truncate">
                                {waqf.name}
                              </p>
                              <p className="text-xs text-muted-foreground mt-0.5">
                                {portfolioSummary(waqf.portfolio)}
                              </p>
                            </div>
                            <Badge
                              variant="outline"
                              className={`text-xs shrink-0 ${WAQF_TYPE_COLORS[waqf.waqfType] ?? "bg-muted text-muted-foreground border-border"}`}
                            >
                              {waqf.waqfType}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">
                              {formatCurrency(BigInt(totalVal), currency)}
                            </span>
                            <span className="text-xs font-semibold text-primary">
                              +
                              {formatCurrency(BigInt(totalYieldWaqf), currency)}
                            </span>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setDetailWaqf(waqf)}
                            className="w-full text-xs"
                            data-ocid="manage-portfolio-btn"
                          >
                            <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                            Manage Portfolio
                          </Button>
                        </div>

                        {/* Desktop row */}
                        <div className="hidden sm:grid sm:grid-cols-[1fr_auto_auto_auto_auto] gap-4 items-center px-4 py-3">
                          <div className="min-w-0">
                            <p className="font-medium text-sm text-foreground truncate">
                              {waqf.name}
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5 truncate">
                              {portfolioSummary(waqf.portfolio)}
                            </p>
                          </div>
                          <Badge
                            variant="outline"
                            className={`text-xs whitespace-nowrap ${WAQF_TYPE_COLORS[waqf.waqfType] ?? "bg-muted text-muted-foreground border-border"}`}
                          >
                            {waqf.waqfType}
                          </Badge>
                          <div className="text-right">
                            <div className="flex gap-1 flex-wrap justify-end">
                              {[
                                ...new Set(
                                  waqf.portfolio.map(
                                    (e: { instrumentType: InstrumentType }) =>
                                      e.instrumentType,
                                  ),
                                ),
                              ]
                                .slice(0, 2)
                                .map((type) => (
                                  <InstrumentBadge
                                    key={type}
                                    type={type as InstrumentType}
                                  />
                                ))}
                              {waqf.portfolio.length > 2 && (
                                <span className="text-xs text-muted-foreground self-center">
                                  +{waqf.portfolio.length - 2}
                                </span>
                              )}
                            </div>
                          </div>
                          <p className="text-sm font-semibold text-foreground text-right whitespace-nowrap">
                            {formatCurrency(BigInt(totalVal), currency)}
                          </p>
                          <div className="text-right">
                            <p className="text-sm font-bold text-primary whitespace-nowrap">
                              +
                              {formatCurrency(BigInt(totalYieldWaqf), currency)}
                            </p>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setDetailWaqf(waqf)}
                              className="text-xs mt-1"
                              data-ocid="manage-portfolio-btn"
                            >
                              <ExternalLink className="h-3 w-3 mr-1" />
                              Manage
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Rebalance queue (1/3) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-foreground flex items-center gap-2">
                  <RefreshCw className="h-4 w-4 text-primary" />
                  Rebalance Queue
                </h2>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setProposeOpen(true)}
                  className="text-xs sm:hidden"
                  data-ocid="propose-rebalance-trigger-sm"
                >
                  + Propose
                </Button>
              </div>

              {rebalanceRecords.length === 0 ? (
                <Card className="card-elevated">
                  <CardContent className="py-10 text-center">
                    <RefreshCw className="h-8 w-8 text-muted-foreground/30 mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">
                      No proposals yet.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-3">
                  {rebalanceRecords.map((r) => (
                    <motion.div
                      key={r.id.toString()}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <RebalanceCard record={r} waqfs={waqfs} />
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Shariah compliance notice */}
              <div className="geometric-accent-star rounded-xl border border-primary/20 bg-primary/5 p-4">
                <p className="text-xs font-semibold text-foreground mb-1">
                  Shariah-Compliant Instruments Only
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  All portfolio instruments are pre-approved: Sukuk, Murabaha,
                  Ijara, Musharakah, and Commodity Murabaha. Rebalances require
                  Shariah Board approval before execution.
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {ALL_INSTRUMENTS.map((t) => (
                    <InstrumentBadge key={t} type={t} />
                  ))}
                </div>
              </div>

              {/* Stats card for rebalance history */}
              <Card className="card-elevated">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-display">
                    Rebalance Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 pt-0">
                  {[
                    {
                      label: "Proposed",
                      count: rebalanceRecords.filter(
                        (r) => r.status === RebalanceStatus.Proposed,
                      ).length,
                      color: "text-accent",
                    },
                    {
                      label: "Approved",
                      count: rebalanceRecords.filter(
                        (r) => r.status === RebalanceStatus.Approved,
                      ).length,
                      color: "text-primary",
                    },
                    {
                      label: "Executed",
                      count: rebalanceRecords.filter(
                        (r) => r.status === RebalanceStatus.Executed,
                      ).length,
                      color: "text-muted-foreground",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between"
                    >
                      <span className="text-xs text-muted-foreground">
                        {item.label}
                      </span>
                      <span
                        className={`text-sm font-bold font-display ${item.color}`}
                      >
                        {item.count}
                      </span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === "triggers" && <RebalanceTriggersPanel waqfs={waqfs} />}
      </div>

      {/* Modals */}
      <ProposeRebalanceModal
        open={proposeOpen}
        onClose={() => setProposeOpen(false)}
        waqfs={waqfs}
      />
      <PortfolioDetailModal
        open={detailWaqf !== null}
        onClose={() => setDetailWaqf(null)}
        waqf={detailWaqf}
      />
    </Layout>
  );
}
