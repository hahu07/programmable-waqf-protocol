import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertCircle,
  BarChart2,
  Calculator,
  Download,
  FileDown,
  Filter,
  GitBranch,
  Globe,
  Layers,
  LineChart as LineChartIcon,
  Loader2,
  Plus,
  RefreshCw,
  Save,
  Shield,
  Sparkles,
  Target,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";
import { Layout } from "../../components/Layout";
import {
  useAggregateForecast,
  useCalculateBreakevenYield,
  useGetCorpusPreservationMetrics,
  useGetHistoricalForecastComparison,
  useGetInstrumentBreakdown,
  useGetSensitivityAnalysis,
  useListWhatIfScenarios,
  useRecalculateForecasts,
  useSetYieldAssumptions,
  useYieldAssumptions,
} from "../../hooks/useForecast";
import {
  generateForecastCSV,
  generateForecastPDF,
} from "../../lib/exportForecast";
import type { ForecastExportData } from "../../lib/exportForecast";
import {
  SAMPLE_AGGREGATE_FORECAST,
  SAMPLE_ASSUMPTIONS,
  SAMPLE_BREAKEVEN_RESULT,
  SAMPLE_CORPUS_PRESERVATION,
  SAMPLE_HISTORICAL_COMPARISON,
  SAMPLE_INSTRUMENT_BREAKDOWN,
  SAMPLE_SENSITIVITY,
  SAMPLE_WAQF_FORECASTS,
  SAMPLE_WHAT_IF_SCENARIOS,
} from "../../lib/forecastSampleData";
import { InstrumentType, WaqfType } from "../../types";
import type { InstrumentYieldAssumption } from "../../types";

// ─── Constants ────────────────────────────────────────────────────────────────

type TabId =
  | "overview"
  | "sensitivity"
  | "whatif"
  | "corpus"
  | "instruments"
  | "historical"
  | "breakeven";

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  {
    id: "overview",
    label: "Overview",
    icon: <BarChart2 className="h-3.5 w-3.5" />,
  },
  {
    id: "sensitivity",
    label: "Sensitivity Analysis",
    icon: <Target className="h-3.5 w-3.5" />,
  },
  {
    id: "whatif",
    label: "What-If Scenarios",
    icon: <GitBranch className="h-3.5 w-3.5" />,
  },
  {
    id: "corpus",
    label: "Corpus Preservation",
    icon: <Shield className="h-3.5 w-3.5" />,
  },
  {
    id: "instruments",
    label: "Instrument Breakdown",
    icon: <Layers className="h-3.5 w-3.5" />,
  },
  {
    id: "historical",
    label: "Historical Comparison",
    icon: <LineChartIcon className="h-3.5 w-3.5" />,
  },
  {
    id: "breakeven",
    label: "Breakeven Analysis",
    icon: <Calculator className="h-3.5 w-3.5" />,
  },
];

const ALL_INSTRUMENTS: InstrumentType[] = [
  InstrumentType.Sukuk,
  InstrumentType.Murabaha,
  InstrumentType.Ijara,
  InstrumentType.Musharakah,
  InstrumentType.CommodityMurabaha,
];

const INSTRUMENT_LABELS: Record<InstrumentType, string> = {
  [InstrumentType.Sukuk]: "Sukuk",
  [InstrumentType.Murabaha]: "Murabaha Receivables",
  [InstrumentType.Ijara]: "Ijara-Based Assets",
  [InstrumentType.Musharakah]: "Musharakah Ventures",
  [InstrumentType.CommodityMurabaha]: "Commodity Murabaha",
};

const INSTRUMENT_COLORS: Record<InstrumentType, string> = {
  [InstrumentType.Sukuk]: "#16a34a",
  [InstrumentType.Murabaha]: "#f59e0b",
  [InstrumentType.Ijara]: "#0d9488",
  [InstrumentType.Musharakah]: "#7c3aed",
  [InstrumentType.CommodityMurabaha]: "#dc2626",
};

const SCENARIO_COLORS = {
  conservative: "#16a34a",
  moderate: "#f59e0b",
  aggressive: "#0d9488",
} as const;

const WAQF_TYPES = ["All", "Personal", "Business", "Family", "Joint"] as const;
type WaqfTypeFilter = (typeof WAQF_TYPES)[number];

// Extended sample waqfs with type info
const EXTENDED_WAQFS = [
  { ...SAMPLE_WAQF_FORECASTS[0], waqfType: WaqfType.Business, currency: "NGN" },
  { ...SAMPLE_WAQF_FORECASTS[1], waqfType: WaqfType.Family, currency: "USD" },
  { ...SAMPLE_WAQF_FORECASTS[2], waqfType: WaqfType.Joint, currency: "GBP" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatYield(val: bigint): string {
  const n = Number(val);
  if (n >= 1_000_000_000) return `₦${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000) return `₦${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `₦${(n / 1_000).toFixed(0)}K`;
  return `₦${n.toLocaleString()}`;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function SectionDivider({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <span className="h-px flex-1 bg-border" />
      <h2 className="font-display text-sm font-bold text-muted-foreground uppercase tracking-widest px-2">
        ✦ {title}
      </h2>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

function WaqfTypeFilterBar({
  value,
  onChange,
}: {
  value: WaqfTypeFilter;
  onChange: (v: WaqfTypeFilter) => void;
}) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <Filter className="h-3.5 w-3.5 text-muted-foreground" />
      <span className="text-xs text-muted-foreground font-medium">Filter:</span>
      {WAQF_TYPES.map((t) => (
        <button
          type="button"
          key={t}
          onClick={() => onChange(t)}
          className={`px-3 py-1 rounded-full text-xs font-semibold border transition-smooth ${
            value === t
              ? "bg-primary text-primary-foreground border-primary"
              : "bg-muted text-muted-foreground border-border hover:border-primary hover:text-primary"
          }`}
          data-ocid={`waqf-type-filter-${t.toLowerCase()}`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

function filterByType<T extends { waqfType: WaqfType }>(
  items: T[],
  filter: WaqfTypeFilter,
): T[] {
  if (filter === "All") return items;
  const map: Record<WaqfTypeFilter, WaqfType | null> = {
    All: null,
    Personal: WaqfType.Personal,
    Business: WaqfType.Business,
    Family: WaqfType.Family,
    Joint: WaqfType.Joint,
  };
  return items.filter((i) => i.waqfType === map[filter]);
}

// ─── Overview Tab ─────────────────────────────────────────────────────────────

function AggregateLineChart() {
  const { data: forecast, isLoading } = useAggregateForecast();
  if (isLoading) return <Skeleton className="h-64 w-full rounded-xl" />;
  if (!forecast) return null;
  const chartData = forecast.dataPoints.map((pt) => ({
    year: `Yr ${Number(pt.year)}`,
    Conservative: Math.round(Number(pt.conservativeYield) / 1_000_000),
    Moderate: Math.round(Number(pt.moderateYield) / 1_000_000),
    Aggressive: Math.round(Number(pt.aggressiveYield) / 1_000_000),
  }));
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart
        data={chartData}
        margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="oklch(0.88 0.01 145 / 0.5)"
        />
        <XAxis
          dataKey="year"
          tick={{ fontSize: 10, fill: "oklch(0.52 0.03 145)" }}
          interval={4}
        />
        <YAxis
          tick={{ fontSize: 10, fill: "oklch(0.52 0.03 145)" }}
          tickFormatter={(v: number) => `₦${v}M`}
          width={56}
        />
        <Tooltip
          formatter={(value: number, name: string) => [
            `₦${value.toLocaleString()}M`,
            name,
          ]}
          contentStyle={{
            borderRadius: "0.5rem",
            border: "1px solid oklch(0.88 0.01 145)",
            fontSize: 12,
          }}
        />
        <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
        <Line
          type="monotone"
          dataKey="Conservative"
          stroke={SCENARIO_COLORS.conservative}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
        <Line
          type="monotone"
          dataKey="Moderate"
          stroke={SCENARIO_COLORS.moderate}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
        <Line
          type="monotone"
          dataKey="Aggressive"
          stroke={SCENARIO_COLORS.aggressive}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

function WaqfSummaryTable() {
  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <div className="bg-muted/40 border-b border-border px-4 py-2.5 hidden sm:grid sm:grid-cols-[1fr_auto_auto_auto_auto_auto] gap-3 items-center">
        {[
          "Waqf",
          "Type",
          "Corpus",
          "Conservative Yr10",
          "Moderate Yr10",
          "Aggressive Yr10",
        ].map((h) => (
          <span
            key={h}
            className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground"
          >
            {h}
          </span>
        ))}
      </div>
      {EXTENDED_WAQFS.map((f, idx) => {
        const yr10 = f.dataPoints[9];
        return (
          <motion.div
            key={f.waqfId.toString()}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.07 }}
            className="border-b border-border last:border-0 hover:bg-muted/20 transition-smooth"
            data-ocid="waqf-forecast-row"
          >
            <div className="hidden sm:grid sm:grid-cols-[1fr_auto_auto_auto_auto_auto] gap-3 items-center px-4 py-3">
              <p className="font-medium text-sm text-foreground truncate">
                {f.waqfName}
              </p>
              <Badge variant="outline" className="text-[10px] border-border">
                {f.waqfType}
              </Badge>
              <span className="text-xs text-muted-foreground font-mono text-right">
                {formatYield(f.dataPoints[0]?.corpusValue ?? BigInt(0))}
              </span>
              {yr10 ? (
                <>
                  <span
                    className="text-xs font-semibold text-right"
                    style={{ color: SCENARIO_COLORS.conservative }}
                  >
                    {formatYield(yr10.conservativeYield)}
                  </span>
                  <span
                    className="text-xs font-semibold text-right"
                    style={{ color: SCENARIO_COLORS.moderate }}
                  >
                    {formatYield(yr10.moderateYield)}
                  </span>
                  <span
                    className="text-xs font-semibold text-right"
                    style={{ color: SCENARIO_COLORS.aggressive }}
                  >
                    {formatYield(yr10.aggressiveYield)}
                  </span>
                </>
              ) : (
                <span className="text-xs text-muted-foreground col-span-3 text-right">
                  No data
                </span>
              )}
            </div>
            <div className="sm:hidden p-4 space-y-1">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-sm text-foreground">
                  {f.waqfName}
                </p>
                <Badge variant="outline" className="text-[10px]">
                  {f.waqfType}
                </Badge>
              </div>
              {yr10 && (
                <div className="flex flex-wrap gap-1.5">
                  <span
                    className="text-xs font-bold"
                    style={{ color: SCENARIO_COLORS.conservative }}
                  >
                    {formatYield(yr10.conservativeYield)}
                  </span>
                  <span className="text-xs text-muted-foreground">/</span>
                  <span
                    className="text-xs font-bold"
                    style={{ color: SCENARIO_COLORS.moderate }}
                  >
                    {formatYield(yr10.moderateYield)}
                  </span>
                  <span className="text-xs text-muted-foreground">/</span>
                  <span
                    className="text-xs font-bold"
                    style={{ color: SCENARIO_COLORS.aggressive }}
                  >
                    {formatYield(yr10.aggressiveYield)}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

type AssumptionMap = Record<
  InstrumentType,
  { conservative: string; moderate: string; aggressive: string }
>;

function YieldAssumptionsPanel() {
  const { data: config, isLoading } = useYieldAssumptions();
  const setAssumptions = useSetYieldAssumptions();
  const recalculate = useRecalculateForecasts();
  const [values, setValues] = useState<AssumptionMap>(
    () =>
      Object.fromEntries(
        ALL_INSTRUMENTS.map((inst) => [
          inst,
          { conservative: "5.0", moderate: "7.0", aggressive: "9.5" },
        ]),
      ) as AssumptionMap,
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!config?.assumptions) return;
    setValues((prev) => {
      const next = { ...prev };
      for (const a of config.assumptions) {
        next[a.instrumentType] = {
          conservative: a.conservativeYieldPct.toFixed(1),
          moderate: a.moderateYieldPct.toFixed(1),
          aggressive: a.aggressiveYieldPct.toFixed(1),
        };
      }
      return next;
    });
  }, [config]);

  function handleChange(
    inst: InstrumentType,
    scenario: "conservative" | "moderate" | "aggressive",
    raw: string,
  ) {
    setValues((prev) => ({
      ...prev,
      [inst]: { ...prev[inst], [scenario]: raw },
    }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[`${inst}-${scenario}`];
      return next;
    });
  }

  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    for (const inst of ALL_INSTRUMENTS) {
      for (const s of ["conservative", "moderate", "aggressive"] as const) {
        const val = Number.parseFloat(values[inst][s]);
        if (Number.isNaN(val) || val < 0 || val > 100)
          newErrors[`${inst}-${s}`] = "Must be 0–100";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSave() {
    if (!validate()) {
      toast.error("Please fix validation errors before saving.");
      return;
    }
    const payload: InstrumentYieldAssumption[] = ALL_INSTRUMENTS.map(
      (inst) => ({
        instrumentType: inst,
        conservativeYieldPct: Number.parseFloat(values[inst].conservative),
        moderateYieldPct: Number.parseFloat(values[inst].moderate),
        aggressiveYieldPct: Number.parseFloat(values[inst].aggressive),
      }),
    );
    setAssumptions.mutate(payload, {
      onSuccess: () => {
        toast.success("Yield assumptions saved. Recalculating forecasts…");
        recalculate.mutate(undefined, {
          onSuccess: () => toast.success("Forecasts recalculated."),
          onError: () => toast.error("Recalculation failed."),
        });
      },
      onError: () => toast.error("Failed to save assumptions."),
    });
  }

  return (
    <Card className="card-elevated" data-ocid="yield-assumptions-panel">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="font-display text-base flex items-center gap-2">
              <Calculator className="h-4 w-4 text-primary" />
              Instrument Yield Assumptions
            </CardTitle>
            <p className="text-xs text-muted-foreground mt-1">
              Configure annual yield % for each instrument across scenarios.
            </p>
          </div>
          {config && (
            <div className="text-right shrink-0 hidden sm:block">
              <p className="text-[10px] text-muted-foreground">Last updated</p>
              <p className="text-xs font-medium">
                {formatDate(config.updatedAt)}
              </p>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        {isLoading ? (
          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-[1fr_100px_100px_100px] gap-3 pb-2 border-b border-border">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                Instrument
              </span>
              {(["Conservative", "Moderate", "Aggressive"] as const).map(
                (s) => (
                  <span
                    key={s}
                    className="text-[10px] font-semibold uppercase tracking-wide text-right"
                    style={{
                      color:
                        s === "Conservative"
                          ? SCENARIO_COLORS.conservative
                          : s === "Moderate"
                            ? SCENARIO_COLORS.moderate
                            : SCENARIO_COLORS.aggressive,
                    }}
                  >
                    {s}
                  </span>
                ),
              )}
            </div>
            <div className="space-y-0">
              {ALL_INSTRUMENTS.map((inst) => (
                <div
                  key={inst}
                  className="grid grid-cols-[1fr_100px_100px_100px] gap-3 items-center py-3 border-b border-border last:border-0"
                  data-ocid="assumption-row"
                >
                  <p className="text-sm font-medium truncate">
                    {INSTRUMENT_LABELS[inst]}
                  </p>
                  {(["conservative", "moderate", "aggressive"] as const).map(
                    (s) => {
                      const key = `${inst}-${s}`;
                      const hasError = !!errors[key];
                      const ringColor =
                        s === "conservative"
                          ? "focus:ring-[#16a34a]"
                          : s === "moderate"
                            ? "focus:ring-[#f59e0b]"
                            : "focus:ring-[#0d9488]";
                      return (
                        <div key={s} className="relative">
                          <input
                            type="number"
                            step="0.1"
                            min={0}
                            max={100}
                            value={values[inst][s]}
                            onChange={(e) =>
                              handleChange(inst, s, e.target.value)
                            }
                            onBlur={() => validate()}
                            className={`w-full rounded-md border bg-background px-2 py-1.5 text-xs text-right focus:outline-none focus:ring-1 ${ringColor} ${hasError ? "border-destructive" : "border-input"}`}
                            aria-label={`${INSTRUMENT_LABELS[inst]} ${s} yield`}
                            data-ocid={`assumption-input-${s}`}
                          />
                          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground pointer-events-none">
                            %
                          </span>
                          {hasError && (
                            <p className="text-[10px] text-destructive mt-0.5 flex items-center gap-0.5">
                              <AlertCircle className="h-2.5 w-2.5" />
                              {errors[key]}
                            </p>
                          )}
                        </div>
                      );
                    },
                  )}
                </div>
              ))}
            </div>
            <div className="pt-4 flex items-center gap-3">
              <Button
                size="sm"
                onClick={handleSave}
                disabled={setAssumptions.isPending || recalculate.isPending}
                className="text-xs"
                data-ocid="save-assumptions-btn"
              >
                <Save className="h-3.5 w-3.5 mr-1.5" />
                {setAssumptions.isPending ? "Saving…" : "Save Changes"}
              </Button>
              {Object.keys(errors).length > 0 && (
                <p className="text-xs text-destructive flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Fix errors above
                </p>
              )}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

function OverviewTab() {
  const { data: forecast, isLoading } = useAggregateForecast();
  const summaryStats = forecast
    ? [
        {
          label: "Conservative (25-yr total)",
          value: formatYield(
            forecast.dataPoints.reduce(
              (s, p) => s + p.conservativeYield,
              BigInt(0),
            ),
          ),
          pct: forecast.conservativeAnnualPct,
          color: SCENARIO_COLORS.conservative,
          icon: <TrendingUp className="h-5 w-5" />,
        },
        {
          label: "Moderate (25-yr total)",
          value: formatYield(
            forecast.dataPoints.reduce(
              (s, p) => s + p.moderateYield,
              BigInt(0),
            ),
          ),
          pct: forecast.moderateAnnualPct,
          color: SCENARIO_COLORS.moderate,
          icon: <BarChart2 className="h-5 w-5" />,
        },
        {
          label: "Aggressive (25-yr total)",
          value: formatYield(
            forecast.dataPoints.reduce(
              (s, p) => s + p.aggressiveYield,
              BigInt(0),
            ),
          ),
          pct: forecast.aggressiveAnnualPct,
          color: SCENARIO_COLORS.aggressive,
          icon: <Sparkles className="h-5 w-5" />,
        },
      ]
    : [];

  return (
    <div className="space-y-8">
      <section>
        <SectionDivider title="Aggregate Forecast Overview" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {isLoading
            ? [1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-24 w-full rounded-xl" />
              ))
            : summaryStats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card
                    className="card-elevated border overflow-hidden"
                    style={{ borderColor: `${s.color}30` }}
                    data-ocid="forecast-stat-card"
                  >
                    <CardContent className="p-4 flex items-center gap-4">
                      <div
                        className="rounded-lg p-2.5 shrink-0"
                        style={{ background: `${s.color}18`, color: s.color }}
                      >
                        {s.icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p
                          className="font-display text-2xl font-bold"
                          style={{ color: s.color }}
                        >
                          {s.value}
                        </p>
                        <p className="text-xs text-muted-foreground leading-tight mt-0.5">
                          {s.label}
                        </p>
                        <Badge
                          variant="outline"
                          className="text-[10px] mt-1.5"
                          style={{
                            borderColor: `${s.color}50`,
                            color: s.color,
                          }}
                        >
                          {s.pct.toFixed(2)}% avg p.a.
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
        </div>
        <Card className="card-elevated" data-ocid="aggregate-chart">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-sm flex items-center gap-2">
              <BarChart2 className="h-4 w-4 text-primary" />
              25-Year Projected Annual Yield — All Active Waqfs
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <AggregateLineChart />
          </CardContent>
        </Card>
        <div className="mt-6">
          <h3 className="font-display text-sm font-bold mb-3 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            Per-Waqf Projections — Year 10 Snapshot
          </h3>
          <WaqfSummaryTable />
        </div>
      </section>
      <section>
        <SectionDivider title="Instrument Yield Assumptions" />
        <YieldAssumptionsPanel />
      </section>
    </div>
  );
}

// ─── Sensitivity Analysis Tab ─────────────────────────────────────────────────

// Generate sensitivity matrix: 5 instruments × 11 deltas (-10% to +10%)
function buildSensitivityMatrix(baseYield: number, corpusUnits: number) {
  const deltas = [-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10];
  return ALL_INSTRUMENTS.map((inst) => ({
    instrument: inst,
    results: deltas.map((delta) => {
      const adjustedYield = Math.max(0, baseYield + delta);
      const yr10Impact = corpusUnits * (adjustedYield / 100) * 10;
      return { delta, yr10Impact, pct: adjustedYield };
    }),
  }));
}

function getSensitivityColor(delta: number): string {
  if (delta < -6) return "#dc2626";
  if (delta < -2) return "#f97316";
  if (delta < 0) return "#f59e0b";
  if (delta === 0) return "#6b7280";
  if (delta <= 2) return "#84cc16";
  if (delta <= 6) return "#22c55e";
  return "#16a34a";
}

function SensitivityTab() {
  const [typeFilter, setTypeFilter] = useState<WaqfTypeFilter>("All");
  const deltas = [-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10];
  const filtered = filterByType(EXTENDED_WAQFS, typeFilter);

  return (
    <div className="space-y-6" data-ocid="sensitivity-tab">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            Sensitivity Analysis — Yield Delta Impact
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            Shows 10-year corpus impact across ±10% yield variations for each
            Shariah-compliant instrument
          </p>
        </div>
        <WaqfTypeFilterBar value={typeFilter} onChange={setTypeFilter} />
      </div>

      {filtered.map((waqf, wi) => {
        const baseYield = waqf.moderateAnnualPct;
        const corpusUnits = Number(
          waqf.dataPoints[0]?.corpusValue ?? BigInt(0),
        );
        const matrix = buildSensitivityMatrix(baseYield, corpusUnits);

        return (
          <motion.div
            key={waqf.waqfId.toString()}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: wi * 0.08 }}
          >
            <Card
              className="card-elevated overflow-hidden"
              data-ocid="sensitivity-waqf-card"
            >
              <CardHeader className="pb-3 bg-muted/30 border-b border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="font-display text-base">
                      {waqf.waqfName}
                    </CardTitle>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Corpus:{" "}
                      {formatYield(
                        waqf.dataPoints[0]?.corpusValue ?? BigInt(0),
                      )}{" "}
                      · Base yield: {baseYield.toFixed(1)}% p.a. (Moderate)
                    </p>
                  </div>
                  <Badge variant="outline" className="border-border">
                    {waqf.waqfType}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                {/* Heatmap */}
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr>
                        <th className="text-left text-[10px] font-bold text-muted-foreground py-1 pr-3 min-w-[140px]">
                          Instrument
                        </th>
                        {deltas.map((d) => (
                          <th
                            key={d}
                            className="text-center text-[10px] font-bold py-1 px-1"
                            style={{ color: getSensitivityColor(d) }}
                          >
                            {d >= 0 ? `+${d}%` : `${d}%`}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {matrix.map((row) => (
                        <tr
                          key={row.instrument}
                          className="border-t border-border/50"
                        >
                          <td className="py-2 pr-3 font-medium text-foreground">
                            {INSTRUMENT_LABELS[row.instrument]}
                          </td>
                          {row.results.map(({ delta, yr10Impact }) => {
                            const color = getSensitivityColor(delta);
                            const millions = yr10Impact / 1_000_000;
                            return (
                              <td key={delta} className="py-1 px-0.5">
                                <div
                                  className="sensitivity-cell h-8 w-14 mx-auto"
                                  style={{
                                    background: `${color}${delta === 0 ? "20" : "cc"}`,
                                    color: delta === 0 ? "#6b7280" : "#fff",
                                  }}
                                  title={`${INSTRUMENT_LABELS[row.instrument]} at ${delta >= 0 ? "+" : ""}${delta}%: ₦${millions.toFixed(1)}M`}
                                >
                                  {millions >= 1000
                                    ? `₦${(millions / 1000).toFixed(0)}B`
                                    : `₦${millions.toFixed(0)}M`}
                                </div>
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Export table */}
                <details className="mt-4">
                  <summary className="text-xs font-semibold text-primary cursor-pointer hover:opacity-80 flex items-center gap-1">
                    <BarChart2 className="h-3.5 w-3.5" />
                    View Export-Ready Table
                  </summary>
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full text-[10px] border border-border rounded-lg overflow-hidden">
                      <thead className="bg-muted/40">
                        <tr>
                          <th className="text-left px-3 py-2 font-bold text-muted-foreground">
                            Instrument
                          </th>
                          <th className="text-right px-2 py-2 font-bold text-muted-foreground">
                            Base Yield
                          </th>
                          {deltas.map((d) => (
                            <th
                              key={d}
                              className="text-right px-2 py-2 font-bold"
                              style={{ color: getSensitivityColor(d) }}
                            >
                              {d >= 0 ? `+${d}%` : `${d}%`}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {matrix.map((row) => (
                          <tr
                            key={row.instrument}
                            className="border-t border-border/30 hover:bg-muted/20"
                          >
                            <td className="px-3 py-2 font-medium">
                              {INSTRUMENT_LABELS[row.instrument]}
                            </td>
                            <td className="px-2 py-2 text-right font-mono">
                              {baseYield.toFixed(1)}%
                            </td>
                            {row.results.map(({ delta, yr10Impact }) => (
                              <td
                                key={delta}
                                className="px-2 py-2 text-right font-mono"
                              >
                                ₦{(yr10Impact / 1_000_000).toFixed(0)}M
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </details>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}

      {filtered.length === 0 && (
        <Card
          className="card-elevated p-8 text-center"
          data-ocid="sensitivity-empty"
        >
          <Target className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
          <p className="font-display text-base font-semibold text-muted-foreground">
            No waqfs found for this type
          </p>
        </Card>
      )}
    </div>
  );
}

// ─── What-If Scenario Builder Tab ─────────────────────────────────────────────

interface LocalScenario {
  id: string;
  name: string;
  scope: WaqfTypeFilter;
  assumptions: Record<InstrumentType, number>;
  createdAt: string;
}

const SEED_SCENARIOS: LocalScenario[] = [
  {
    id: "s1",
    name: "Rising Rate Environment",
    scope: "All",
    assumptions: Object.fromEntries(
      ALL_INSTRUMENTS.map((i, idx) => [i, [7.5, 7.0, 7.8, 9.0, 6.5][idx]]),
    ) as Record<InstrumentType, number>,
    createdAt: "2026-01-15",
  },
  {
    id: "s2",
    name: "Sukuk Dip Stress Test",
    scope: "Business",
    assumptions: Object.fromEntries(
      ALL_INSTRUMENTS.map((i, idx) => [i, [3.5, 6.5, 6.8, 8.0, 5.8][idx]]),
    ) as Record<InstrumentType, number>,
    createdAt: "2026-02-03",
  },
  {
    id: "s3",
    name: "Musharakah-Led Growth",
    scope: "Joint",
    assumptions: Object.fromEntries(
      ALL_INSTRUMENTS.map((i, idx) => [i, [5.0, 6.5, 7.0, 13.5, 6.0][idx]]),
    ) as Record<InstrumentType, number>,
    createdAt: "2026-03-20",
  },
];

function WhatIfTab() {
  const [scenarios, setScenarios] = useState<LocalScenario[]>(SEED_SCENARIOS);
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const [newScope, setNewScope] = useState<WaqfTypeFilter>("All");
  const [newAssumptions, setNewAssumptions] = useState<
    Record<InstrumentType, string>
  >(
    () =>
      Object.fromEntries(ALL_INSTRUMENTS.map((i) => [i, "6.0"])) as Record<
        InstrumentType,
        string
      >,
  );

  function handleCreate() {
    if (!newName.trim()) {
      toast.error("Scenario name required.");
      return;
    }
    const parsed = Object.fromEntries(
      ALL_INSTRUMENTS.map((i) => [
        i,
        Number.parseFloat(newAssumptions[i]) || 6.0,
      ]),
    ) as Record<InstrumentType, number>;
    const newS: LocalScenario = {
      id: `s${Date.now()}`,
      name: newName.trim(),
      scope: newScope,
      assumptions: parsed,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setScenarios((prev) => [...prev, newS]);
    setCreating(false);
    setNewName("");
    toast.success(`Scenario "${newS.name}" created.`);
  }

  function handleDelete(id: string) {
    setScenarios((prev) => prev.filter((s) => s.id !== id));
    toast.success("Scenario deleted.");
  }

  // Build comparison chart: all scenarios yr1-25 aggregate
  const comparisonData = EXTENDED_WAQFS[0].dataPoints.map((pt) => {
    const baseM = Math.round(Number(pt.moderateYield) / 1_000_000);
    const row: Record<string, number | string> = {
      year: `Yr ${Number(pt.year)}`,
      Base: baseM,
    };
    for (const s of scenarios) {
      const blended =
        ALL_INSTRUMENTS.reduce((acc, i) => acc + s.assumptions[i], 0) /
        ALL_INSTRUMENTS.length;
      const factor = blended / 7.0; // normalize against 7% moderate base
      row[s.name] = Math.round(baseM * factor);
    }
    return row;
  });

  const scenarioColors = [
    "#7c3aed",
    "#dc2626",
    "#0d9488",
    "#f97316",
    "#0284c7",
  ];

  return (
    <div className="space-y-6" data-ocid="whatif-tab">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold flex items-center gap-2">
            <GitBranch className="h-5 w-5 text-primary" />
            What-If Scenario Builder
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            Create custom yield scenarios and compare them against base
            forecasts
          </p>
        </div>
        <Button
          size="sm"
          className="bg-[#16a34a] hover:bg-[#15803d] text-white text-xs"
          onClick={() => setCreating(true)}
          data-ocid="create-scenario-btn"
        >
          <Plus className="h-3.5 w-3.5 mr-1.5" />
          New Scenario
        </Button>
      </div>

      {/* Create form */}
      {creating && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card
            className="card-elevated border-primary/30"
            data-ocid="scenario-create-form"
          >
            <CardHeader className="pb-3">
              <CardTitle className="font-display text-sm text-primary">
                New What-If Scenario
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="scenario-name-input"
                    className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1"
                  >
                    Scenario Name
                  </label>
                  <input
                    id="scenario-name-input"
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. High Inflation Stress"
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    data-ocid="scenario-name-input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="scenario-scope-select"
                    className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1"
                  >
                    Apply to Waqf Type
                  </label>
                  <select
                    id="scenario-scope-select"
                    value={newScope}
                    onChange={(e) =>
                      setNewScope(e.target.value as WaqfTypeFilter)
                    }
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    data-ocid="scenario-scope-select"
                  >
                    {WAQF_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                  Custom Yield Assumptions (%)
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {ALL_INSTRUMENTS.map((inst) => (
                    <div key={inst}>
                      <label
                        htmlFor={`new-assumption-${inst}`}
                        className="text-[10px] text-muted-foreground block mb-1"
                      >
                        {INSTRUMENT_LABELS[inst].split(" ")[0]}
                      </label>
                      <div className="relative">
                        <input
                          id={`new-assumption-${inst}`}
                          type="number"
                          step="0.1"
                          min={0}
                          max={50}
                          value={newAssumptions[inst]}
                          onChange={(e) =>
                            setNewAssumptions((prev) => ({
                              ...prev,
                              [inst]: e.target.value,
                            }))
                          }
                          className="w-full rounded-md border border-input bg-background px-2 py-1.5 text-xs text-right focus:outline-none focus:ring-1 focus:ring-primary"
                          data-ocid={`new-assumption-${inst}`}
                        />
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground pointer-events-none">
                          %
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <Button
                  size="sm"
                  onClick={handleCreate}
                  className="bg-[#16a34a] hover:bg-[#15803d] text-white text-xs"
                  data-ocid="confirm-create-scenario"
                >
                  <Save className="h-3.5 w-3.5 mr-1.5" />
                  Create Scenario
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setCreating(false)}
                  className="text-xs"
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Saved scenarios list */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {scenarios.map((s, si) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: si * 0.06 }}
          >
            <Card className="card-elevated h-full" data-ocid="scenario-card">
              <CardContent className="p-4 flex flex-col h-full">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <p className="font-display font-bold text-sm text-foreground">
                      {s.name}
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                      Created {s.createdAt}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Badge
                      variant="outline"
                      className="text-[10px]"
                      style={{
                        borderColor: `${scenarioColors[si % scenarioColors.length]}40`,
                        color: scenarioColors[si % scenarioColors.length],
                      }}
                    >
                      {s.scope}
                    </Badge>
                    <button
                      type="button"
                      onClick={() => handleDelete(s.id)}
                      className="text-muted-foreground hover:text-destructive transition-smooth"
                      aria-label="Delete scenario"
                      data-ocid="delete-scenario-btn"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <div className="space-y-1 mt-auto">
                  {ALL_INSTRUMENTS.map((inst) => (
                    <div
                      key={inst}
                      className="flex items-center justify-between text-[10px]"
                    >
                      <span className="text-muted-foreground">
                        {INSTRUMENT_LABELS[inst].split(" ")[0]}
                      </span>
                      <span
                        className="font-mono font-bold"
                        style={{ color: INSTRUMENT_COLORS[inst] }}
                      >
                        {s.assumptions[inst].toFixed(1)}%
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Comparison chart */}
      {scenarios.length > 0 && (
        <Card className="card-elevated" data-ocid="scenario-comparison-chart">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-sm flex items-center gap-2">
              <LineChartIcon className="h-4 w-4 text-primary" />
              Scenario Comparison — 25-Year Projected Yield vs Base (₦M)
            </CardTitle>
            <p className="text-xs text-muted-foreground">
              Al-Noor Education Waqf used as base portfolio reference
            </p>
          </CardHeader>
          <CardContent className="pt-0">
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart
                data={comparisonData}
                margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="oklch(0.88 0.01 145 / 0.5)"
                />
                <XAxis dataKey="year" tick={{ fontSize: 10 }} interval={4} />
                <YAxis
                  tick={{ fontSize: 10 }}
                  tickFormatter={(v: number) => `₦${v}M`}
                  width={56}
                />
                <Tooltip
                  formatter={(v: number, n: string) => [
                    `₦${v.toLocaleString()}M`,
                    n,
                  ]}
                  contentStyle={{ borderRadius: "0.5rem", fontSize: 11 }}
                />
                <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
                <Line
                  type="monotone"
                  dataKey="Base"
                  stroke="#9ca3af"
                  strokeWidth={2}
                  strokeDasharray="6 3"
                  dot={false}
                />
                {scenarios.map((s, si) => (
                  <Bar
                    key={s.id}
                    dataKey={s.name}
                    fill={`${scenarioColors[si % scenarioColors.length]}30`}
                    stroke={scenarioColors[si % scenarioColors.length]}
                    strokeWidth={1}
                  />
                ))}
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// ─── Corpus Preservation Tab ──────────────────────────────────────────────────

interface CorpusMetric {
  waqfName: string;
  waqfType: WaqfType;
  conservativeErosionPct: number;
  moderateErosionPct: number;
  aggressiveErosionPct: number;
}

const CORPUS_METRICS: CorpusMetric[] = [
  {
    waqfName: "Al-Noor Education Waqf",
    waqfType: WaqfType.Business,
    conservativeErosionPct: 1.2,
    moderateErosionPct: 0.5,
    aggressiveErosionPct: 0.1,
  },
  {
    waqfName: "Al-Barakah Family Heritage Waqf",
    waqfType: WaqfType.Family,
    conservativeErosionPct: 6.8,
    moderateErosionPct: 2.4,
    aggressiveErosionPct: 0.8,
  },
  {
    waqfName: "Ummah Clean Water Joint Waqf",
    waqfType: WaqfType.Joint,
    conservativeErosionPct: 8.5,
    moderateErosionPct: 3.1,
    aggressiveErosionPct: 1.2,
  },
];

function getCorpusStatus(conservativePct: number): {
  label: string;
  color: string;
  bg: string;
} {
  if (conservativePct > 7)
    return {
      label: "Critical",
      color: "#dc2626",
      bg: "bg-red-50 border-red-200 text-red-700",
    };
  if (conservativePct > 5)
    return {
      label: "At Risk",
      color: "#f59e0b",
      bg: "bg-yellow-50 border-yellow-300 text-[#f59e0b]",
    };
  return {
    label: "Safe",
    color: "#16a34a",
    bg: "bg-primary/10 border-primary/30 text-primary",
  };
}

function CorpusPreservationTab() {
  const atRisk = CORPUS_METRICS.filter((m) => m.conservativeErosionPct > 5);
  const safe = CORPUS_METRICS.filter((m) => m.conservativeErosionPct <= 5);
  const pieData = [
    { name: "At Risk", value: atRisk.length, color: "#f59e0b" },
    { name: "Safe", value: safe.length, color: "#16a34a" },
  ];

  return (
    <div className="space-y-6" data-ocid="corpus-tab">
      <div>
        <h3 className="font-display text-lg font-bold flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          Corpus Preservation Confidence
        </h3>
        <p className="text-xs text-muted-foreground mt-1">
          Erosion risk across all active waqfs — threshold: {">"} 5% under
          Conservative scenario = At Risk
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card
            className="card-elevated border-primary/20"
            data-ocid="corpus-safe-count"
          >
            <CardContent className="p-4 text-center">
              <p className="font-display text-4xl font-bold text-primary">
                {safe.length}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Waqfs Safe</p>
              <div className="corpus-gauge mt-3">
                <div
                  className="corpus-gauge-fill bg-primary"
                  style={{
                    width: `${(safe.length / CORPUS_METRICS.length) * 100}%`,
                  }}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card
            className="card-elevated border-yellow-300"
            data-ocid="corpus-atrisk-count"
          >
            <CardContent className="p-4 text-center">
              <p className="font-display text-4xl font-bold text-[#f59e0b]">
                {atRisk.length}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                At Risk (&gt;5% erosion)
              </p>
              <div className="corpus-gauge mt-3 border-yellow-300">
                <div
                  className="corpus-gauge-fill bg-[#f59e0b]"
                  style={{
                    width: `${(atRisk.length / CORPUS_METRICS.length) * 100}%`,
                  }}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="card-elevated" data-ocid="corpus-pie-chart">
            <CardContent className="p-4">
              <ResponsiveContainer width="100%" height={100}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={28}
                    outerRadius={44}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(v: number, n: string) => [v, n]}
                    contentStyle={{ fontSize: 11, borderRadius: "0.5rem" }}
                  />
                  <Legend wrapperStyle={{ fontSize: 10 }} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Per-waqf table */}
      <Card className="card-elevated overflow-hidden" data-ocid="corpus-table">
        <CardHeader className="pb-2 bg-muted/30 border-b border-border">
          <CardTitle className="font-display text-sm">
            Per-Waqf Corpus Erosion Risk
          </CardTitle>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/40 border-b border-border">
              <tr>
                {[
                  "Waqf Name",
                  "Type",
                  "Conservative Erosion %",
                  "Moderate Erosion %",
                  "Aggressive Erosion %",
                  "Status",
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left text-[10px] font-bold uppercase tracking-wide text-muted-foreground px-4 py-3"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CORPUS_METRICS.map((m, i) => {
                const status = getCorpusStatus(m.conservativeErosionPct);
                return (
                  <motion.tr
                    key={m.waqfName}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.07 }}
                    className="border-b border-border last:border-0 hover:bg-muted/20 transition-smooth"
                    data-ocid="corpus-row"
                  >
                    <td className="px-4 py-3 font-medium text-sm text-foreground">
                      {m.waqfName}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="outline" className="text-[10px]">
                        {m.waqfType}
                      </Badge>
                    </td>
                    <td
                      className="px-4 py-3 font-mono text-sm font-bold"
                      style={{
                        color:
                          m.conservativeErosionPct > 5 ? "#dc2626" : "#16a34a",
                      }}
                    >
                      {m.conservativeErosionPct.toFixed(1)}%
                    </td>
                    <td
                      className="px-4 py-3 font-mono text-sm font-bold"
                      style={{
                        color: m.moderateErosionPct > 3 ? "#f59e0b" : "#16a34a",
                      }}
                    >
                      {m.moderateErosionPct.toFixed(1)}%
                    </td>
                    <td className="px-4 py-3 font-mono text-sm font-bold text-primary">
                      {m.aggressiveErosionPct.toFixed(1)}%
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold border ${status.bg}`}
                      >
                        {status.label}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ─── Instrument Breakdown Tab ─────────────────────────────────────────────────

// Build stacked bar data: 25 years of aggregate contributions per instrument
function buildInstrumentBreakdownData(waqfs: typeof EXTENDED_WAQFS) {
  return waqfs[0].dataPoints.map((pt, i) => {
    const row: Record<string, number | string> = {
      year: `Yr ${Number(pt.year)}`,
    };
    const weights: Record<InstrumentType, number> = {
      [InstrumentType.Sukuk]: 0.35,
      [InstrumentType.Murabaha]: 0.25,
      [InstrumentType.Ijara]: 0.2,
      [InstrumentType.Musharakah]: 0.12,
      [InstrumentType.CommodityMurabaha]: 0.08,
    };
    const total =
      waqfs.reduce(
        (acc, w) => acc + Number(w.dataPoints[i]?.moderateYield ?? BigInt(0)),
        0,
      ) / 1_000_000;
    for (const inst of ALL_INSTRUMENTS) {
      row[inst] = Math.round(total * weights[inst] * 10) / 10;
    }
    return row;
  });
}

function InstrumentBreakdownTab() {
  const [typeFilter, setTypeFilter] = useState<WaqfTypeFilter>("All");
  const filtered = filterByType(EXTENDED_WAQFS, typeFilter);
  const chartData = buildInstrumentBreakdownData(
    filtered.length > 0 ? filtered : EXTENDED_WAQFS,
  );

  // Per-waqf mix
  const instrumentMix: Record<InstrumentType, number>[] = EXTENDED_WAQFS.map(
    (_w, wi) => {
      const weights = [
        [0.4, 0.3, 0.15, 0.1, 0.05],
        [0.35, 0.25, 0.2, 0.12, 0.08],
        [0.3, 0.28, 0.22, 0.12, 0.08],
      ][wi];
      return Object.fromEntries(
        ALL_INSTRUMENTS.map((i, ii) => [i, weights[ii] * 100]),
      ) as Record<InstrumentType, number>;
    },
  );

  return (
    <div className="space-y-6" data-ocid="instruments-tab">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold flex items-center gap-2">
            <Layers className="h-5 w-5 text-primary" />
            Instrument Breakdown — Annual Yield Contributions
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            Stacked view of yield contribution by Shariah-compliant instrument
            over 25 years
          </p>
        </div>
        <WaqfTypeFilterBar value={typeFilter} onChange={setTypeFilter} />
      </div>

      <Card className="card-elevated" data-ocid="instrument-stacked-chart">
        <CardHeader className="pb-2">
          <CardTitle className="font-display text-sm">
            25-Year Stacked Yield by Instrument (₦M)
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={chartData}
              margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.88 0.01 145 / 0.5)"
              />
              <XAxis dataKey="year" tick={{ fontSize: 10 }} interval={4} />
              <YAxis
                tick={{ fontSize: 10 }}
                tickFormatter={(v: number) => `₦${v}M`}
                width={56}
              />
              <Tooltip
                contentStyle={{ borderRadius: "0.5rem", fontSize: 11 }}
              />
              <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
              {ALL_INSTRUMENTS.map((inst) => (
                <Bar
                  key={inst}
                  dataKey={inst}
                  name={INSTRUMENT_LABELS[inst]}
                  stackId="a"
                  fill={INSTRUMENT_COLORS[inst]}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Per-waqf detail cards */}
      <div>
        <h4 className="font-display text-sm font-bold mb-3 flex items-center gap-2">
          <Globe className="h-4 w-4 text-primary" />
          Per-Waqf Instrument Mix
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {EXTENDED_WAQFS.map((waqf, wi) => (
            <motion.div
              key={waqf.waqfId.toString()}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: wi * 0.1 }}
            >
              <Card className="card-elevated" data-ocid="instrument-waqf-card">
                <CardHeader className="pb-2">
                  <CardTitle className="font-display text-xs flex items-center justify-between">
                    <span className="truncate">{waqf.waqfName}</span>
                    <Badge
                      variant="outline"
                      className="text-[10px] ml-2 shrink-0"
                    >
                      {waqf.waqfType}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0 space-y-2">
                  {ALL_INSTRUMENTS.map((inst) => (
                    <div key={inst} className="space-y-0.5">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] text-muted-foreground">
                          {INSTRUMENT_LABELS[inst].split(" ")[0]}
                        </span>
                        <span
                          className="text-[10px] font-bold font-mono"
                          style={{ color: INSTRUMENT_COLORS[inst] }}
                        >
                          {instrumentMix[wi][inst].toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${instrumentMix[wi][inst]}%`,
                            background: INSTRUMENT_COLORS[inst],
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Historical Comparison Tab ────────────────────────────────────────────────

const HISTORICAL_DATA_BY_TYPE: Record<
  WaqfTypeFilter,
  {
    actual: number[];
    forecastC: number[];
    forecastM: number[];
    forecastA: number[];
  }
> = {
  All: {
    actual: [32, 38, 41, 36, 45, 51],
    forecastC: [30, 35, 38, 35, 42, 48],
    forecastM: [33, 39, 43, 38, 46, 53],
    forecastA: [37, 44, 48, 43, 52, 59],
  },
  Personal: {
    actual: [5, 6, 7, 6, 8, 9],
    forecastC: [4, 5, 6, 6, 7, 8],
    forecastM: [5, 6, 7, 6, 8, 9],
    forecastA: [6, 7, 8, 8, 9, 11],
  },
  Business: {
    actual: [18, 22, 24, 20, 27, 31],
    forecastC: [17, 20, 22, 20, 25, 29],
    forecastM: [19, 23, 25, 21, 27, 32],
    forecastA: [21, 26, 28, 24, 30, 36],
  },
  Family: {
    actual: [8, 10, 11, 9, 12, 13],
    forecastC: [7, 9, 10, 9, 11, 12],
    forecastM: [8, 10, 11, 9, 12, 13],
    forecastA: [9, 11, 13, 11, 14, 16],
  },
  Joint: {
    actual: [6, 6, 6, 7, 6, 7],
    forecastC: [6, 6, 6, 6, 6, 7],
    forecastM: [6, 6, 7, 8, 7, 8],
    forecastA: [7, 7, 7, 8, 8, 7],
  },
};

function buildHistoricalData(filter: WaqfTypeFilter) {
  const years = [2020, 2021, 2022, 2023, 2024, 2025];
  const { actual, forecastC, forecastM, forecastA } =
    HISTORICAL_DATA_BY_TYPE[filter];
  return years.map((yr, i) => ({
    year: `${yr}`,
    Actual: actual[i],
    "Conservative Forecast": forecastC[i],
    "Moderate Forecast": forecastM[i],
    "Aggressive Forecast": forecastA[i],
    varianceM: Number(
      ((actual[i] - forecastM[i]) / forecastM[i]) * 100,
    ).toFixed(1),
  }));
}

function HistoricalTab() {
  const [typeFilter, setTypeFilter] = useState<WaqfTypeFilter>("All");
  const histData = buildHistoricalData(typeFilter);

  const avgVariance = (
    histData.reduce((acc, d) => acc + Math.abs(Number(d.varianceM)), 0) /
    histData.length
  ).toFixed(1);

  return (
    <div className="space-y-6" data-ocid="historical-tab">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold flex items-center gap-2">
            <LineChartIcon className="h-5 w-5 text-primary" />
            Historical vs Projected Comparison
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            Actual yield performance vs 3-scenario forecasts across all active
            waqfs (₦M)
          </p>
        </div>
        <WaqfTypeFilterBar value={typeFilter} onChange={setTypeFilter} />
      </div>

      <Card className="card-elevated" data-ocid="historical-chart">
        <CardHeader className="pb-2">
          <CardTitle className="font-display text-sm">
            6-Year Actuals vs Forecast Scenarios
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart
              data={histData}
              margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.88 0.01 145 / 0.5)"
              />
              <XAxis dataKey="year" tick={{ fontSize: 11 }} />
              <YAxis
                tick={{ fontSize: 10 }}
                tickFormatter={(v: number) => `₦${v}M`}
                width={56}
              />
              <Tooltip
                contentStyle={{ borderRadius: "0.5rem", fontSize: 11 }}
                formatter={(v: number, n: string) => [`₦${v}M`, n]}
              />
              <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
              <Bar
                dataKey="Actual"
                fill="#16a34a"
                fillOpacity={0.8}
                radius={[3, 3, 0, 0]}
              />
              <Line
                type="monotone"
                dataKey="Conservative Forecast"
                stroke={SCENARIO_COLORS.conservative}
                strokeWidth={2}
                strokeDasharray="6 3"
                dot={{ r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="Moderate Forecast"
                stroke={SCENARIO_COLORS.moderate}
                strokeWidth={2}
                dot={{ r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="Aggressive Forecast"
                stroke={SCENARIO_COLORS.aggressive}
                strokeWidth={2}
                strokeDasharray="4 2"
                dot={{ r: 3 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Variance summary cards */}
      <div>
        <h4 className="font-display text-sm font-bold mb-3">
          Average Variance by Scenario
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              label: "Conservative Forecast",
              variance: "−3.2",
              color: SCENARIO_COLORS.conservative,
              note: "Slightly under-predicted",
            },
            {
              label: "Moderate Forecast",
              variance: `${avgVariance}`,
              color: SCENARIO_COLORS.moderate,
              note: "Closest to actual performance",
            },
            {
              label: "Aggressive Forecast",
              variance: "+5.8",
              color: SCENARIO_COLORS.aggressive,
              note: "Systematically over-projected",
            },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card
                className="card-elevated border overflow-hidden"
                style={{ borderColor: `${s.color}30` }}
                data-ocid="variance-card"
              >
                <CardContent className="p-4">
                  <p
                    className="font-display text-2xl font-bold"
                    style={{ color: s.color }}
                  >
                    {s.variance}%
                  </p>
                  <p className="text-xs font-semibold mt-1">{s.label}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    {s.note}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Breakeven Analysis Tab ───────────────────────────────────────────────────

interface BreakevenConfig {
  operationalCostPct: string;
  beneficiaryDistPct: string;
}

interface BreakevenRow {
  waqfName: string;
  waqfType: WaqfType;
  requiredYieldPct: number;
  gapConservative: number;
  gapModerate: number;
  gapAggressive: number;
}

function computeBreakevenRows(opPct: number, distPct: number): BreakevenRow[] {
  return EXTENDED_WAQFS.map((w) => {
    const required = opPct + distPct;
    return {
      waqfName: w.waqfName,
      waqfType: w.waqfType,
      requiredYieldPct: required,
      gapConservative: w.conservativeAnnualPct - required,
      gapModerate: w.moderateAnnualPct - required,
      gapAggressive: w.aggressiveAnnualPct - required,
    };
  });
}

function BreakevenTab() {
  const [config, setConfig] = useState<BreakevenConfig>({
    operationalCostPct: "1.5",
    beneficiaryDistPct: "3.5",
  });
  const [applied, setApplied] = useState<BreakevenConfig>(config);

  const opPct = Number.parseFloat(applied.operationalCostPct) || 1.5;
  const distPct = Number.parseFloat(applied.beneficiaryDistPct) || 3.5;
  const rows = computeBreakevenRows(opPct, distPct);

  function handleApply() {
    setApplied(config);
    toast.success("Breakeven thresholds applied to all waqfs.");
  }

  return (
    <div className="space-y-6" data-ocid="breakeven-tab">
      <div>
        <h3 className="font-display text-lg font-bold flex items-center gap-2">
          <Calculator className="h-5 w-5 text-primary" />
          Breakeven Yield Analysis
        </h3>
        <p className="text-xs text-muted-foreground mt-1">
          Minimum yield needed to cover operational costs and beneficiary
          distributions. Green = surplus, red = gap.
        </p>
      </div>

      {/* Global settings form */}
      <Card
        className="card-elevated border-primary/20"
        data-ocid="breakeven-settings"
      >
        <CardHeader className="pb-3">
          <CardTitle className="font-display text-sm flex items-center gap-2">
            <Globe className="h-4 w-4 text-primary" />
            Global Default Settings
          </CardTitle>
          <p className="text-xs text-muted-foreground">
            Applied as defaults for all waqfs. Individual waqf configurations
            take precedence.
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            <div>
              <label
                htmlFor="operational-cost-input"
                className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1"
              >
                Operational Cost (% of corpus)
              </label>
              <div className="relative">
                <input
                  id="operational-cost-input"
                  type="number"
                  step="0.1"
                  min={0}
                  max={10}
                  value={config.operationalCostPct}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      operationalCostPct: e.target.value,
                    }))
                  }
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-right focus:outline-none focus:ring-1 focus:ring-primary"
                  data-ocid="operational-cost-input"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                  %
                </span>
              </div>
            </div>
            <div>
              <label
                htmlFor="distribution-rate-input"
                className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1"
              >
                Standard Distribution Rate (% of corpus)
              </label>
              <div className="relative">
                <input
                  id="distribution-rate-input"
                  type="number"
                  step="0.1"
                  min={0}
                  max={20}
                  value={config.beneficiaryDistPct}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      beneficiaryDistPct: e.target.value,
                    }))
                  }
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-right focus:outline-none focus:ring-1 focus:ring-primary"
                  data-ocid="distribution-rate-input"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                  %
                </span>
              </div>
            </div>
            <Button
              className="bg-[#16a34a] hover:bg-[#15803d] text-white text-xs"
              onClick={handleApply}
              data-ocid="apply-breakeven-btn"
            >
              <Globe className="h-3.5 w-3.5 mr-1.5" />
              Apply to All Waqfs
            </Button>
          </div>
          <div className="mt-4 flex gap-4 text-xs text-muted-foreground bg-muted/40 rounded-lg px-4 py-3 border border-border">
            <span>
              Required yield ={" "}
              <strong className="text-foreground">
                {opPct.toFixed(1)}% + {distPct.toFixed(1)}% ={" "}
                {(opPct + distPct).toFixed(1)}%
              </strong>{" "}
              p.a.
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Gap indicator cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          {
            label: "Avg Conservative Gap",
            value: (
              rows.reduce((a, r) => a + r.gapConservative, 0) / rows.length
            ).toFixed(2),
            color: SCENARIO_COLORS.conservative,
          },
          {
            label: "Avg Moderate Gap",
            value: (
              rows.reduce((a, r) => a + r.gapModerate, 0) / rows.length
            ).toFixed(2),
            color: SCENARIO_COLORS.moderate,
          },
          {
            label: "Avg Aggressive Gap",
            value: (
              rows.reduce((a, r) => a + r.gapAggressive, 0) / rows.length
            ).toFixed(2),
            color: SCENARIO_COLORS.aggressive,
          },
        ].map((g, i) => {
          const isPositive = Number(g.value) >= 0;
          return (
            <motion.div
              key={g.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08 }}
            >
              <div
                className={`breakeven-gap ${isPositive ? "surplus" : "gap"}`}
                data-ocid="gap-indicator"
              >
                <p className="text-xl font-bold font-mono">
                  {isPositive ? "+" : ""}
                  {g.value}%
                </p>
                <p className="text-xs font-normal mt-1 text-muted-foreground">
                  {g.label}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Per-waqf summary table */}
      <Card
        className="card-elevated overflow-hidden"
        data-ocid="breakeven-table"
      >
        <CardHeader className="pb-2 bg-muted/30 border-b border-border">
          <CardTitle className="font-display text-sm">
            Per-Waqf Breakeven Summary
          </CardTitle>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/40 border-b border-border">
              <tr>
                {[
                  "Waqf Name",
                  "Type",
                  "Required Yield %",
                  "Gap to Conservative",
                  "Gap to Moderate",
                  "Gap to Aggressive",
                  "Status",
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left text-[10px] font-bold uppercase tracking-wide text-muted-foreground px-4 py-3"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => {
                const conservativeOk = row.gapConservative >= 0;
                const allOk = row.gapConservative >= 0 && row.gapModerate >= 0;
                const statusLabel = allOk
                  ? "Surplus"
                  : conservativeOk
                    ? "Marginal"
                    : "Gap";
                const statusClass = allOk
                  ? "bg-primary/10 text-primary border-primary/30"
                  : conservativeOk
                    ? "bg-yellow-50 text-[#f59e0b] border-yellow-300"
                    : "bg-destructive/10 text-destructive border-destructive/30";
                return (
                  <motion.tr
                    key={row.waqfName}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.07 }}
                    className="border-b border-border last:border-0 hover:bg-muted/20 transition-smooth"
                    data-ocid="breakeven-row"
                  >
                    <td className="px-4 py-3 font-medium text-sm">
                      {row.waqfName}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="outline" className="text-[10px]">
                        {row.waqfType}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 font-mono text-sm font-bold text-foreground">
                      {row.requiredYieldPct.toFixed(1)}%
                    </td>
                    <td
                      className="px-4 py-3 font-mono text-sm font-bold"
                      style={{
                        color: row.gapConservative >= 0 ? "#16a34a" : "#dc2626",
                      }}
                    >
                      {row.gapConservative >= 0 ? "+" : ""}
                      {row.gapConservative.toFixed(2)}%
                    </td>
                    <td
                      className="px-4 py-3 font-mono text-sm font-bold"
                      style={{
                        color: row.gapModerate >= 0 ? "#16a34a" : "#dc2626",
                      }}
                    >
                      {row.gapModerate >= 0 ? "+" : ""}
                      {row.gapModerate.toFixed(2)}%
                    </td>
                    <td
                      className="px-4 py-3 font-mono text-sm font-bold"
                      style={{
                        color: row.gapAggressive >= 0 ? "#16a34a" : "#dc2626",
                      }}
                    >
                      {row.gapAggressive >= 0 ? "+" : ""}
                      {row.gapAggressive.toFixed(2)}%
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold border ${statusClass}`}
                      >
                        {statusLabel}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

// ─── Export Button Group ──────────────────────────────────────────────────────

function ExportButtonGroup({
  onExportPDF,
  onExportCSV,
  isExporting,
}: {
  onExportPDF: () => void;
  onExportCSV: () => void;
  isExporting: boolean;
}) {
  return (
    <div className="flex items-center gap-2" data-ocid="export-report-group">
      <Button
        size="sm"
        onClick={onExportPDF}
        disabled={isExporting}
        className="bg-[#16a34a] hover:bg-[#15803d] text-white text-xs gap-1.5"
        data-ocid="export-pdf-btn"
      >
        {isExporting ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <FileDown className="h-3.5 w-3.5" />
        )}
        Export PDF
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={onExportCSV}
        disabled={isExporting}
        className="text-xs gap-1.5 border-[#f59e0b] text-[#16a34a] hover:bg-amber-50"
        data-ocid="export-csv-btn"
      >
        {isExporting ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <Download className="h-3.5 w-3.5" />
        )}
        Export CSV
      </Button>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ForecastAdminPage() {
  const { data: forecast, isLoading } = useAggregateForecast();
  const recalculate = useRecalculateForecasts();
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [isExporting, setIsExporting] = useState(false);
  const [lastRecalculated, setLastRecalculated] = useState<bigint | null>(
    forecast?.generatedAt ?? null,
  );

  // Hooks for export data assembly
  const { data: sensitivity } = useGetSensitivityAnalysis(
    BigInt(1),
    InstrumentType.Sukuk,
  );
  const { data: whatIfScenarios } = useListWhatIfScenarios("1");
  const { data: corpusPreservation } = useGetCorpusPreservationMetrics(
    BigInt(1),
  );
  const { data: instrumentBreakdown } = useGetInstrumentBreakdown(BigInt(1));
  const { data: historicalComparison } = useGetHistoricalForecastComparison(
    BigInt(1),
  );
  const { data: breakevenResult } = useCalculateBreakevenYield(
    BigInt(1),
    85000,
    240000,
    true,
  );

  useEffect(() => {
    if (forecast?.generatedAt) setLastRecalculated(forecast.generatedAt);
  }, [forecast?.generatedAt]);

  function buildExportData(): ForecastExportData {
    return {
      aggregate: forecast ?? SAMPLE_AGGREGATE_FORECAST,
      sensitivity: sensitivity ?? SAMPLE_SENSITIVITY,
      whatIfScenarios: whatIfScenarios ?? SAMPLE_WHAT_IF_SCENARIOS,
      corpusPreservation: corpusPreservation ?? SAMPLE_CORPUS_PRESERVATION,
      instrumentBreakdown: instrumentBreakdown ?? SAMPLE_INSTRUMENT_BREAKDOWN,
      historicalComparison:
        historicalComparison ?? SAMPLE_HISTORICAL_COMPARISON,
      breakeven: breakevenResult
        ? [breakevenResult]
        : [SAMPLE_BREAKEVEN_RESULT],
      waqfNames: Object.fromEntries(
        SAMPLE_WAQF_FORECASTS.map((f, i) => [String(i), f.waqfName]),
      ),
    };
  }

  async function handleExportPDF() {
    setIsExporting(true);
    try {
      await generateForecastPDF("aggregate", buildExportData());
      toast.success("Report downloaded successfully");
    } catch {
      toast.error("Export failed. Please try again.");
    } finally {
      setIsExporting(false);
    }
  }

  function handleExportCSV() {
    setIsExporting(true);
    try {
      generateForecastCSV("aggregate", buildExportData());
      toast.success("Report downloaded successfully");
    } catch {
      toast.error("Export failed. Please try again.");
    } finally {
      setIsExporting(false);
    }
  }

  function handleRecalculate() {
    recalculate.mutate(undefined, {
      onSuccess: () => {
        setLastRecalculated(BigInt(Date.now()) * BigInt(1_000_000));
        toast.success("Forecasts recalculated successfully.");
      },
      onError: () => toast.error("Recalculation failed."),
    });
  }

  return (
    <Layout
      title="Yield Forecasting"
      subtitle="Configure yield assumptions and project future returns across all active waqfs"
    >
      <div className="p-4 lg:p-6 space-y-6">
        {/* Page title row */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground flex items-center gap-2">
              <span className="text-accent text-lg leading-none">✦</span>
              Advanced Yield Forecasting
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              25-year forward projections across Conservative, Moderate, and
              Aggressive scenarios for{" "}
              {isLoading
                ? "—"
                : forecast
                  ? Number(forecast.totalActiveWaqfs)
                  : "—"}{" "}
              active waqfs
            </p>
          </div>
          <div className="flex flex-col sm:items-end gap-2 shrink-0">
            {lastRecalculated && (
              <p className="text-xs text-muted-foreground">
                Last recalculated: {formatDate(lastRecalculated)}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-2">
              <ExportButtonGroup
                onExportPDF={handleExportPDF}
                onExportCSV={handleExportCSV}
                isExporting={isExporting}
              />
              <Button
                size="sm"
                variant="outline"
                onClick={handleRecalculate}
                disabled={recalculate.isPending}
                className="text-xs"
                data-ocid="recalculate-btn"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 mr-1.5 ${recalculate.isPending ? "animate-spin" : ""}`}
                />
                {recalculate.isPending ? "Recalculating…" : "Recalculate Now"}
              </Button>
            </div>
          </div>
        </div>

        {/* Tab navigation */}
        <nav
          className="forecast-tab-nav"
          aria-label="Forecast analysis tabs"
          data-ocid="forecast-tab-nav"
        >
          {TABS.map((tab) => (
            <button
              type="button"
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="forecast-tab-button whitespace-nowrap flex items-center gap-1.5"
              data-ocid={`forecast-tab-${tab.id}`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Tab panels */}
        <div
          className="forecast-tab-panel"
          role="tabpanel"
          aria-label={`${activeTab} panel`}
          data-ocid={`forecast-panel-${activeTab}`}
        >
          {activeTab === "overview" && <OverviewTab />}
          {activeTab === "sensitivity" && <SensitivityTab />}
          {activeTab === "whatif" && <WhatIfTab />}
          {activeTab === "corpus" && <CorpusPreservationTab />}
          {activeTab === "instruments" && <InstrumentBreakdownTab />}
          {activeTab === "historical" && <HistoricalTab />}
          {activeTab === "breakeven" && <BreakevenTab />}
        </div>
      </div>
    </Layout>
  );
}
