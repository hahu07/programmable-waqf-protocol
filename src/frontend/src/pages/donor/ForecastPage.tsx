import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDistanceToNow } from "date-fns";
import {
  AlertTriangle,
  BarChart3,
  Building2,
  ChevronRight,
  Download,
  FileDown,
  Layers,
  Loader2,
  ShieldCheck,
  TrendingUp,
  User,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import type React from "react";
import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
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
  useCreateWhatIfScenario,
  useDeleteWhatIfScenario,
  useGetCorpusPreservationMetrics,
  useGetHistoricalForecastComparison,
  useGetInstrumentBreakdown,
  useGetSensitivityAnalysis,
  useListWhatIfScenarios,
  useWaqfForecast,
} from "../../hooks/useForecast";
import { useMyWaqfs } from "../../hooks/useWaqfs";
import type { ForecastExportData } from "../../lib/exportForecast";
import {
  generateForecastCSV,
  generateForecastPDF,
} from "../../lib/exportForecast";
import {
  SAMPLE_BREAKEVEN_RESULT,
  SAMPLE_CORPUS_PRESERVATION,
  SAMPLE_HISTORICAL_COMPARISON,
  SAMPLE_INSTRUMENT_BREAKDOWN,
  SAMPLE_SENSITIVITY,
  SAMPLE_WAQF_FORECASTS,
  SAMPLE_WHAT_IF_SCENARIOS,
} from "../../lib/forecastSampleData";
import type { InstrumentYieldAssumption, Waqf } from "../../types";
import { Currency, InstrumentType, WaqfStatus, WaqfType } from "../../types";

// ─── Constants ─────────────────────────────────────────────────────────────────

const SCENARIO_COLORS = {
  conservative: "#16a34a",
  moderate: "#f59e0b",
  aggressive: "#0d9488",
} as const;

const INSTRUMENT_COLORS: Record<string, string> = {
  [InstrumentType.Sukuk]: "#16a34a",
  [InstrumentType.Murabaha]: "#f59e0b",
  [InstrumentType.Ijara]: "#3b82f6",
  [InstrumentType.Musharakah]: "#10b981",
  [InstrumentType.CommodityMurabaha]: "#94a3b8",
};

const INSTRUMENT_LABELS: Record<string, string> = {
  [InstrumentType.Sukuk]: "Sukuk",
  [InstrumentType.Murabaha]: "Murabaha",
  [InstrumentType.Ijara]: "Ijara",
  [InstrumentType.Musharakah]: "Musharakah",
  [InstrumentType.CommodityMurabaha]: "Commodity Murabaha",
};

const TABS = [
  "Overview",
  "Sensitivity Analysis",
  "What-If Scenarios",
  "Corpus Preservation",
  "Instrument Breakdown",
  "Historical Comparison",
  "Breakeven Analysis",
] as const;
type TabName = (typeof TABS)[number];

// Minimal Waqf shape needed for the selector (subset of full Waqf type)
interface WaqfSelectorItem {
  id: bigint;
  name: string;
  waqfType: WaqfType;
  corpusAmount: bigint;
  currency: Currency;
}

// Sample waqfs for fallback when backend returns nothing
const SAMPLE_WAQFS_FALLBACK: WaqfSelectorItem[] = [
  {
    id: BigInt(1),
    name: "Al-Noor Education Waqf",
    waqfType: WaqfType.Business,
    corpusAmount: BigInt(500_000_000),
    currency: Currency.USD,
  },
  {
    id: BigInt(6),
    name: "Al-Barakah Family Heritage Waqf",
    waqfType: WaqfType.Family,
    corpusAmount: BigInt(2_500_000),
    currency: Currency.USD,
  },
  {
    id: BigInt(7),
    name: "Ummah Clean Water Joint Waqf",
    waqfType: WaqfType.Joint,
    corpusAmount: BigInt(750_000),
    currency: Currency.USD,
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatUSD(value: number): string {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`;
  return `$${value.toFixed(0)}`;
}

function formatBigint(val: bigint): number {
  return Number(val);
}

function getScenarioLabel(scenario: {
  Conservative?: null;
  Moderate?: null;
  Aggressive?: null;
}): string {
  if ("Conservative" in scenario) return "Conservative";
  if ("Moderate" in scenario) return "Moderate";
  return "Aggressive";
}

function getWaqfTypeLabel(waqfType: WaqfType): string {
  switch (waqfType) {
    case WaqfType.Personal:
      return "Personal";
    case WaqfType.Business:
      return "Business";
    case WaqfType.Family:
      return "Family";
    case WaqfType.Joint:
      return "Joint";
    default:
      return "Waqf";
  }
}

function getWaqfTypeColor(waqfType: WaqfType): string {
  switch (waqfType) {
    case WaqfType.Personal:
      return "text-sky-600 bg-sky-50 border-sky-200";
    case WaqfType.Business:
      return "text-blue-600 bg-blue-50 border-blue-200";
    case WaqfType.Family:
      return "text-purple-600 bg-purple-50 border-purple-200";
    case WaqfType.Joint:
      return "text-amber-600 bg-amber-50 border-amber-200";
    default:
      return "text-primary bg-primary/5 border-primary/20";
  }
}

function getWaqfTypeIcon(waqfType: WaqfType): React.ReactNode {
  switch (waqfType) {
    case WaqfType.Personal:
      return <User className="h-3 w-3" />;
    case WaqfType.Business:
      return <Building2 className="h-3 w-3" />;
    case WaqfType.Family:
      return <Users className="h-3 w-3" />;
    case WaqfType.Joint:
      return <Wallet className="h-3 w-3" />;
    default:
      return <ShieldCheck className="h-3 w-3" />;
  }
}

// ─── Islamic geometric header ornament ────────────────────────────────────────

function GeometricHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-card border border-border px-6 py-8 mb-6">
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="geo-hdr"
            x="0"
            y="0"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <polygon
              points="30,5 55,15 55,45 30,55 5,45 5,15"
              fill="none"
              stroke="#16a34a"
              strokeWidth="0.8"
            />
            <polygon
              points="30,12 48,20 48,40 30,48 12,40 12,20"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="0.5"
            />
            <circle cx="30" cy="30" r="4" fill="#16a34a" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-hdr)" />
      </svg>
      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary/60 via-accent/80 to-primary/60 rounded-l-xl" />
      <div className="relative">{children}</div>
    </div>
  );
}

// ─── Waqf Selector ────────────────────────────────────────────────────────────

interface WaqfSelectorProps {
  selectedId: bigint;
  onSelect: (id: bigint) => void;
}

function WaqfSelector({ selectedId, onSelect }: WaqfSelectorProps) {
  const { data: backendWaqfs, isLoading } = useMyWaqfs();
  const waqfs: WaqfSelectorItem[] =
    backendWaqfs && backendWaqfs.length > 0
      ? (backendWaqfs as Waqf[]).map((w) => ({
          id: w.id,
          name: w.name,
          waqfType: w.waqfType,
          corpusAmount: w.corpusAmount,
          currency: w.currency,
        }))
      : SAMPLE_WAQFS_FALLBACK;
  const selected = waqfs.find((w) => w.id === selectedId) ?? waqfs[0];

  return (
    <div
      className="rounded-xl border border-border bg-muted/30 px-4 py-3"
      data-ocid="waqf-selector-panel"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-primary to-accent" />
          <div>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
              Viewing Forecast For
            </p>
            <p className="text-xs font-display font-bold text-foreground">
              Select Waqf
            </p>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          {isLoading ? (
            <Skeleton className="h-10 w-full rounded-lg" />
          ) : (
            <Select
              value={selectedId.toString()}
              onValueChange={(v) => onSelect(BigInt(v))}
              disabled={waqfs.length <= 1}
            >
              <SelectTrigger
                className="bg-card border-border/80 h-10 font-medium"
                data-ocid="waqf-selector-trigger"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {waqfs.map((w) => (
                  <SelectItem
                    key={w.id.toString()}
                    value={w.id.toString()}
                    data-ocid={`waqf-option-${w.id}`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className="truncate font-medium">{w.name}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        {selected && (
          <div className="flex items-center gap-2 shrink-0">
            <Badge
              variant="outline"
              className={`text-[10px] flex items-center gap-1 ${getWaqfTypeColor(selected.waqfType)}`}
            >
              {getWaqfTypeIcon(selected.waqfType)}
              {getWaqfTypeLabel(selected.waqfType)}
            </Badge>
            <div className="text-right hidden sm:block">
              <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
                Corpus
              </p>
              <p className="text-xs font-display font-bold text-primary">
                {formatUSD(Number(selected.corpusAmount))}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Tooltip ──────────────────────────────────────────────────────────────────

interface TooltipEntry {
  color: string;
  name: string;
  value: number;
}
function ForecastTooltip({
  active,
  payload,
  label,
}: { active?: boolean; payload?: TooltipEntry[]; label?: string | number }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-border bg-card shadow-lg px-4 py-3 min-w-[160px]">
      <p className="font-display font-bold text-sm text-foreground mb-2">
        Year {label}
      </p>
      {payload.map((e) => (
        <div
          key={e.name}
          className="flex items-center justify-between gap-4 mb-1"
        >
          <div className="flex items-center gap-1.5">
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: e.color }}
            />
            <span className="text-xs text-muted-foreground">{e.name}</span>
          </div>
          <span className="text-xs font-semibold text-foreground">
            {formatUSD(e.value)}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Scenario Card ────────────────────────────────────────────────────────────

function ScenarioCard({
  title,
  icon,
  color,
  borderClass,
  bgClass,
  annualPct,
  yr10Value,
  yr20Value,
  description,
  isLoading,
}: {
  title: string;
  icon: React.ReactNode;
  color: string;
  borderClass: string;
  bgClass: string;
  annualPct: number;
  yr10Value: number;
  yr20Value: number;
  description: string;
  isLoading: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card
        className={`card-elevated border-2 ${borderClass} overflow-hidden`}
        data-ocid={`scenario-card-${title.toLowerCase()}`}
      >
        <div className="h-1.5 w-full" style={{ background: color }} />
        <CardHeader className="pb-2 pt-5">
          <div className="flex items-center gap-2 mb-1">
            <div className={`rounded-lg p-2 ${bgClass}`} style={{ color }}>
              {icon}
            </div>
            <CardTitle className="font-display text-base">{title}</CardTitle>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {description}
          </p>
        </CardHeader>
        <CardContent className="pt-0 pb-5 space-y-3">
          {isLoading ? (
            <>
              <Skeleton className="h-8 w-24" />
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-5 w-28" />
            </>
          ) : (
            <>
              <div>
                <p className="text-xs text-muted-foreground mb-0.5">
                  Avg. Annual Yield
                </p>
                <p
                  className="font-display text-3xl font-bold"
                  style={{ color }}
                >
                  {annualPct.toFixed(2)}%
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                {[
                  ["Year 10", yr10Value],
                  ["Year 20", yr20Value],
                ].map(([label, val]) => (
                  <div
                    key={String(label)}
                    className="rounded-lg bg-muted/50 border border-border p-2.5"
                  >
                    <p className="text-[10px] uppercase tracking-wide text-muted-foreground mb-1 font-medium">
                      {label}
                    </p>
                    <p className="font-display font-bold text-sm text-foreground">
                      {formatUSD(Number(val))}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ─── Tab: Overview ────────────────────────────────────────────────────────────

function OverviewTab({ waqfId }: { waqfId: bigint }) {
  const { data: forecast, isLoading } = useWaqfForecast(waqfId);

  const chartData = forecast
    ? forecast.dataPoints.map((pt) => ({
        year: Number(pt.year),
        Conservative: formatBigint(pt.conservativeYield),
        Moderate: formatBigint(pt.moderateYield),
        Aggressive: formatBigint(pt.aggressiveYield),
      }))
    : [];
  const yr10 = forecast?.dataPoints[9];
  const yr20 = forecast?.dataPoints[19];
  const generatedAt = forecast
    ? formatDistanceToNow(new Date(Number(forecast.generatedAt) / 1_000_000), {
        addSuffix: true,
      })
    : null;

  const scenarios = [
    {
      title: "Conservative",
      icon: <ShieldCheck className="h-4 w-4" />,
      color: SCENARIO_COLORS.conservative,
      borderClass: "border-[#16a34a]/40",
      bgClass: "bg-[#16a34a]/10",
      annualPct: forecast?.conservativeAnnualPct ?? 4.83,
      yr10Value: yr10 ? formatBigint(yr10.conservativeYield) : 0,
      yr20Value: yr20 ? formatBigint(yr20.conservativeYield) : 0,
      description:
        "Lower-risk allocation. Prioritises capital preservation with steady, predictable returns.",
    },
    {
      title: "Moderate",
      icon: <BarChart3 className="h-4 w-4" />,
      color: SCENARIO_COLORS.moderate,
      borderClass: "border-[#f59e0b]/40",
      bgClass: "bg-[#f59e0b]/10",
      annualPct: forecast?.moderateAnnualPct ?? 6.83,
      yr10Value: yr10 ? formatBigint(yr10.moderateYield) : 0,
      yr20Value: yr20 ? formatBigint(yr20.moderateYield) : 0,
      description:
        "Balanced approach with diversified Shariah-compliant instruments for sustained growth.",
    },
    {
      title: "Aggressive",
      icon: <Zap className="h-4 w-4" />,
      color: SCENARIO_COLORS.aggressive,
      borderClass: "border-[#0d9488]/40",
      bgClass: "bg-[#0d9488]/10",
      annualPct: forecast?.aggressiveAnnualPct ?? 9.33,
      yr10Value: yr10 ? formatBigint(yr10.aggressiveYield) : 0,
      yr20Value: yr20 ? formatBigint(yr20.aggressiveYield) : 0,
      description:
        "Higher-yield pursuit via Musharakah ventures and diversified equity-linked instruments.",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Layers className="h-4 w-4 text-primary" />
          <h2 className="font-display text-base font-bold text-foreground">
            Scenario Comparison
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {scenarios.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <ScenarioCard {...s} isLoading={isLoading} />
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
      >
        <Card className="card-elevated" data-ocid="forecast-chart">
          <CardHeader className="pb-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <CardTitle className="font-display text-lg">
                  Cumulative Projected Yield — Years 1–25
                </CardTitle>
                <p className="text-xs text-muted-foreground mt-1">
                  Annual yield accrual compounded over the 25-year horizon
                </p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                {[
                  {
                    label: "Conservative",
                    color: SCENARIO_COLORS.conservative,
                  },
                  { label: "Moderate", color: SCENARIO_COLORS.moderate },
                  { label: "Aggressive", color: SCENARIO_COLORS.aggressive },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-1.5">
                    <div
                      className="w-3 h-0.5 rounded-full"
                      style={{ background: item.color }}
                    />
                    <span className="text-xs text-muted-foreground">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-2 pb-4">
            {isLoading ? (
              <Skeleton className="h-64 w-full rounded-lg" />
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart
                  data={chartData}
                  margin={{ top: 10, right: 20, left: 10, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="oklch(0.88 0.01 145 / 0.5)"
                  />
                  <XAxis
                    dataKey="year"
                    tick={{ fontSize: 11, fill: "oklch(0.52 0.03 145)" }}
                    tickLine={false}
                    label={{
                      value: "Year",
                      position: "insideBottom",
                      offset: -2,
                      fontSize: 11,
                      fill: "oklch(0.52 0.03 145)",
                    }}
                  />
                  <YAxis
                    tickFormatter={formatUSD}
                    tick={{ fontSize: 11, fill: "oklch(0.52 0.03 145)" }}
                    tickLine={false}
                    axisLine={false}
                    width={70}
                  />
                  <Tooltip content={<ForecastTooltip />} />
                  <ReferenceLine
                    x={10}
                    stroke="oklch(0.52 0.14 145 / 0.3)"
                    strokeDasharray="4 3"
                    label={{
                      value: "Y10",
                      position: "top",
                      fontSize: 10,
                      fill: "oklch(0.52 0.14 145)",
                    }}
                  />
                  <ReferenceLine
                    x={20}
                    stroke="oklch(0.76 0.18 85 / 0.4)"
                    strokeDasharray="4 3"
                    label={{
                      value: "Y20",
                      position: "top",
                      fontSize: 10,
                      fill: "oklch(0.76 0.18 85)",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="Conservative"
                    stroke={SCENARIO_COLORS.conservative}
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{ r: 5, fill: SCENARIO_COLORS.conservative }}
                  />
                  <Line
                    type="monotone"
                    dataKey="Moderate"
                    stroke={SCENARIO_COLORS.moderate}
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{ r: 5, fill: SCENARIO_COLORS.moderate }}
                  />
                  <Line
                    type="monotone"
                    dataKey="Aggressive"
                    stroke={SCENARIO_COLORS.aggressive}
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{ r: 5, fill: SCENARIO_COLORS.aggressive }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
            {generatedAt && (
              <p className="text-[11px] text-muted-foreground text-right mt-2 pr-1">
                Forecast generated {generatedAt}
              </p>
            )}
          </CardContent>
        </Card>
      </motion.div>

      <div>
        <div className="flex items-center gap-2 mb-4">
          <ChevronRight className="h-4 w-4 text-primary" />
          <h2 className="font-display text-base font-bold text-foreground">
            Year 10 Snapshot
          </h2>
        </div>
        {isLoading ? (
          <Skeleton className="h-28 w-full rounded-xl" />
        ) : (
          yr10 && (
            <Card className="card-elevated">
              <CardContent className="p-4">
                <div className="grid grid-cols-3 gap-4">
                  {(
                    [
                      [
                        "Conservative",
                        formatBigint(yr10.conservativeYield),
                        SCENARIO_COLORS.conservative,
                        "bg-primary/5 border-primary/20",
                      ],
                      [
                        "Moderate",
                        formatBigint(yr10.moderateYield),
                        SCENARIO_COLORS.moderate,
                        "bg-accent/5 border-accent/20",
                      ],
                      [
                        "Aggressive",
                        formatBigint(yr10.aggressiveYield),
                        SCENARIO_COLORS.aggressive,
                        "bg-[#0d9488]/5 border-[#0d9488]/20",
                      ],
                    ] as const
                  ).map(([label, val, color, cls]) => (
                    <div
                      key={label}
                      className={`text-center rounded-lg border py-3 px-2 ${cls}`}
                    >
                      <p className="text-[10px] text-muted-foreground mb-1">
                        {label}
                      </p>
                      <p
                        className="font-display font-bold text-lg"
                        style={{ color }}
                      >
                        {formatUSD(val)}
                      </p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">
                        Year 10 yield
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        )}
      </div>
    </div>
  );
}

// ─── Tab: Sensitivity Analysis ────────────────────────────────────────────────

function SensitivityTab({ waqfId }: { waqfId: bigint }) {
  const [selectedInstrument, setSelectedInstrument] = useState<InstrumentType>(
    InstrumentType.Sukuk,
  );
  const { data: results, isLoading } = useGetSensitivityAnalysis(
    waqfId,
    selectedInstrument,
  );

  const DELTAS = [-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10];

  function getCellBg(impact: number): string {
    if (impact > 30) return "#15803d";
    if (impact > 15) return "#16a34a";
    if (impact > 5) return "#4ade80";
    if (impact > 0) return "#bbf7d0";
    if (impact === 0) return "#e2e8f0";
    if (impact > -5) return "#fecaca";
    if (impact > -15) return "#f87171";
    if (impact > -30) return "#ef4444";
    return "#dc2626";
  }

  const textColor = (impact: number) =>
    Math.abs(impact) < 6 ? "#1e293b" : "#ffffff";

  const byDelta = new Map<
    number,
    { corpusImpact10yr: number; corpusImpactPct: number }
  >();
  if (results) {
    for (const r of results) {
      byDelta.set(r.yieldDelta, r);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-bold text-foreground">
            Sensitivity Analysis
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            How yield changes affect 10-year corpus impact by instrument
          </p>
        </div>
        <div className="w-64">
          <Label
            htmlFor="instrument-select"
            className="text-xs text-muted-foreground mb-1 block"
          >
            Select Instrument
          </Label>
          <Select
            value={selectedInstrument}
            onValueChange={(v) => setSelectedInstrument(v as InstrumentType)}
          >
            <SelectTrigger
              id="instrument-select"
              data-ocid="sensitivity-instrument-select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.values(InstrumentType).map((t) => (
                <SelectItem key={t} value={t}>
                  {INSTRUMENT_LABELS[t]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card className="card-elevated overflow-hidden">
        <CardHeader className="pb-3">
          <CardTitle className="font-display text-sm text-muted-foreground font-medium">
            Corpus Impact at Year 10 — {INSTRUMENT_LABELS[selectedInstrument]}
          </CardTitle>
        </CardHeader>
        <CardContent className="pb-6">
          {isLoading ? (
            <Skeleton className="h-40 w-full" />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr>
                    <th className="text-left py-2 pr-4 text-muted-foreground font-semibold w-28">
                      Yield Delta
                    </th>
                    <th className="text-center py-2 px-2 text-muted-foreground font-semibold">
                      Corpus Impact ($)
                    </th>
                    <th className="text-center py-2 pl-4 text-muted-foreground font-semibold">
                      Corpus Impact (%)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {DELTAS.map((delta) => {
                    const row = byDelta.get(delta);
                    const impact = row?.corpusImpact10yr ?? 0;
                    const impactPct = row?.corpusImpactPct ?? 0;
                    return (
                      <tr key={delta} className="border-t border-border/50">
                        <td className="py-2 pr-4 font-mono text-foreground font-semibold">
                          {delta > 0 ? `+${delta}%` : `${delta}%`}
                        </td>
                        <td className="py-2 px-2">
                          <div
                            className="sensitivity-cell h-8 rounded-sm px-3"
                            style={{
                              background: getCellBg(impactPct),
                              color: textColor(impactPct),
                            }}
                            data-ocid={`sensitivity-cell-${delta}`}
                          >
                            {formatUSD(Math.abs(impact))}
                            {impact < 0 ? " loss" : ""}
                          </div>
                        </td>
                        <td
                          className="py-2 pl-4 text-center font-mono font-bold"
                          style={{
                            color:
                              impactPct >= 0
                                ? SCENARIO_COLORS.conservative
                                : "#ef4444",
                          }}
                        >
                          {impactPct >= 0 ? "+" : ""}
                          {impactPct.toFixed(2)}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
          <p className="text-[11px] text-muted-foreground mt-4">
            Green cells indicate positive corpus growth; red indicates erosion.
            Each row represents a ±% shift in instrument yield assumption.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Tab: What-If Scenario Builder ────────────────────────────────────────────

function WhatIfTab({ waqfId }: { waqfId: bigint }) {
  const { data: agg } = useAggregateForecast();
  const waqfIdStr = waqfId.toString();
  const { data: scenarios, isLoading } = useListWhatIfScenarios(waqfIdStr);
  const createMutation = useCreateWhatIfScenario();
  const deleteMutation = useDeleteWhatIfScenario();

  const [scenarioName, setScenarioName] = useState("");
  const [assumptions, setAssumptions] = useState<
    Record<string, { cons: string; mod: string; agg: string }>
  >({
    [InstrumentType.Sukuk]: { cons: "5.0", mod: "7.0", agg: "9.5" },
    [InstrumentType.Murabaha]: { cons: "4.5", mod: "6.5", agg: "9.0" },
    [InstrumentType.Ijara]: { cons: "4.8", mod: "6.8", agg: "9.2" },
    [InstrumentType.Musharakah]: { cons: "5.5", mod: "8.0", agg: "11.5" },
    [InstrumentType.CommodityMurabaha]: { cons: "4.2", mod: "6.0", agg: "8.5" },
  });

  function handleSave() {
    if (!scenarioName.trim()) return;
    const customAssumptions: InstrumentYieldAssumption[] = Object.entries(
      assumptions,
    ).map(([inst, vals]) => ({
      instrumentType: inst as InstrumentType,
      conservativeYieldPct: Number.parseFloat(vals.cons) || 0,
      moderateYieldPct: Number.parseFloat(vals.mod) || 0,
      aggressiveYieldPct: Number.parseFloat(vals.agg) || 0,
    }));
    createMutation.mutate({
      waqfId: waqfIdStr,
      name: scenarioName,
      customAssumptions,
    });
    setScenarioName("");
  }

  const firstScenario = scenarios?.[0];
  const chartData = firstScenario
    ? firstScenario.forecast.dataPoints.map((pt, i) => ({
        year: Number(pt.year),
        "Custom Scenario": formatBigint(pt.moderateYield),
        Moderate: agg?.dataPoints[i]
          ? formatBigint(agg.dataPoints[i]!.moderateYield)
          : 0,
        Conservative: agg?.dataPoints[i]
          ? formatBigint(agg.dataPoints[i]!.conservativeYield)
          : 0,
        Aggressive: agg?.dataPoints[i]
          ? formatBigint(agg.dataPoints[i]!.aggressiveYield)
          : 0,
      }))
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-lg font-bold text-foreground">
          What-If Scenario Builder
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Create custom yield assumption scenarios and compare against base
          projections
        </p>
      </div>

      <Card className="card-elevated">
        <CardHeader className="pb-3">
          <CardTitle className="font-display text-sm">New Scenario</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label
              htmlFor="scenario-name"
              className="text-xs text-muted-foreground mb-1 block"
            >
              Scenario Name
            </Label>
            <Input
              id="scenario-name"
              value={scenarioName}
              onChange={(e) => setScenarioName(e.target.value)}
              placeholder="e.g. High Sukuk Allocation"
              data-ocid="whatif-name-input"
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 pr-4 text-muted-foreground font-semibold">
                    Instrument
                  </th>
                  <th
                    className="text-center py-2 px-2 text-muted-foreground font-semibold"
                    style={{ color: SCENARIO_COLORS.conservative }}
                  >
                    Conservative %
                  </th>
                  <th
                    className="text-center py-2 px-2 text-muted-foreground font-semibold"
                    style={{ color: SCENARIO_COLORS.moderate }}
                  >
                    Moderate %
                  </th>
                  <th
                    className="text-center py-2 px-2 text-muted-foreground font-semibold"
                    style={{ color: SCENARIO_COLORS.aggressive }}
                  >
                    Aggressive %
                  </th>
                </tr>
              </thead>
              <tbody>
                {Object.values(InstrumentType).map((inst) => (
                  <tr key={inst} className="border-t border-border/50">
                    <td className="py-2 pr-4 font-medium text-foreground">
                      {INSTRUMENT_LABELS[inst]}
                    </td>
                    {(["cons", "mod", "agg"] as const).map((key) => (
                      <td key={key} className="py-2 px-2">
                        <Input
                          type="number"
                          step="0.1"
                          value={assumptions[inst]?.[key] ?? ""}
                          onChange={(e) =>
                            setAssumptions((prev) => ({
                              ...prev,
                              [inst]: { ...prev[inst]!, [key]: e.target.value },
                            }))
                          }
                          className="h-7 text-xs text-center"
                          data-ocid={`whatif-${inst}-${key}`}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Button
            onClick={handleSave}
            disabled={!scenarioName.trim() || createMutation.isPending}
            className="mt-2"
            data-ocid="whatif-save-btn"
          >
            {createMutation.isPending ? "Saving…" : "Save Scenario"}
          </Button>
        </CardContent>
      </Card>

      {isLoading ? (
        <Skeleton className="h-32 w-full" />
      ) : (
        scenarios &&
        scenarios.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-display text-sm font-bold text-foreground">
              Saved Scenarios
            </h3>
            {scenarios.map((s) => (
              <Card key={s.id} className="card-elevated">
                <CardContent className="p-4 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm text-foreground">
                      {s.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Created{" "}
                      {formatDistanceToNow(
                        new Date(Number(s.createdAt) / 1_000_000),
                        { addSuffix: true },
                      )}
                    </p>
                  </div>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => deleteMutation.mutate(s.id)}
                    data-ocid={`whatif-delete-${s.id}`}
                  >
                    Delete
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )
      )}

      {firstScenario && chartData.length > 0 && (
        <Card className="card-elevated">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-sm">
              Scenario Comparison: {firstScenario.name} vs Base
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0 pb-4">
            <ResponsiveContainer width="100%" height={260}>
              <LineChart
                data={chartData}
                margin={{ top: 10, right: 16, left: 10, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="oklch(0.88 0.01 145 / 0.5)"
                />
                <XAxis
                  dataKey="year"
                  tick={{ fontSize: 10, fill: "oklch(0.52 0.03 145)" }}
                  tickLine={false}
                />
                <YAxis
                  tickFormatter={formatUSD}
                  tick={{ fontSize: 10, fill: "oklch(0.52 0.03 145)" }}
                  tickLine={false}
                  axisLine={false}
                  width={60}
                />
                <Tooltip content={<ForecastTooltip />} />
                <Line
                  type="monotone"
                  dataKey="Custom Scenario"
                  stroke="#7c3aed"
                  strokeWidth={2.5}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="Conservative"
                  stroke={SCENARIO_COLORS.conservative}
                  strokeWidth={1.5}
                  strokeDasharray="4 2"
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="Moderate"
                  stroke={SCENARIO_COLORS.moderate}
                  strokeWidth={1.5}
                  strokeDasharray="4 2"
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="Aggressive"
                  stroke={SCENARIO_COLORS.aggressive}
                  strokeWidth={1.5}
                  strokeDasharray="4 2"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// ─── Tab: Corpus Preservation ─────────────────────────────────────────────────

function CorpusPreservationTab({ waqfId }: { waqfId: bigint }) {
  const { data: metrics, isLoading } = useGetCorpusPreservationMetrics(waqfId);
  const scenarioOrder = ["Conservative", "Moderate", "Aggressive"];
  const sorted = [...(metrics ?? [])].sort((a, b) => {
    const la = getScenarioLabel(
      a.scenario as { Conservative?: null; Moderate?: null; Aggressive?: null },
    );
    const lb = getScenarioLabel(
      b.scenario as { Conservative?: null; Moderate?: null; Aggressive?: null },
    );
    return scenarioOrder.indexOf(la) - scenarioOrder.indexOf(lb);
  });

  const scenarioBorderColor: Record<string, string> = {
    Conservative: "border-[#16a34a]/40",
    Moderate: "border-[#f59e0b]/40",
    Aggressive: "border-[#0d9488]/40",
  };
  const scenarioGaugeColor: Record<string, string> = {
    Conservative: "#16a34a",
    Moderate: "#f59e0b",
    Aggressive: "#0d9488",
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-lg font-bold text-foreground">
          Corpus Preservation Confidence
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Probability that the Waqf corpus remains intact across all three
          scenarios
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-64 w-full rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {sorted.map((metric, idx) => {
            const label = getScenarioLabel(
              metric.scenario as {
                Conservative?: null;
                Moderate?: null;
                Aggressive?: null;
              },
            );
            const gaugeColor = scenarioGaugeColor[label] ?? "#16a34a";
            const borderCls = scenarioBorderColor[label] ?? "border-primary/30";
            const hasHighRisk = metric.erosionRiskPct > 5;

            return (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card
                  className={`card-elevated border-2 ${borderCls} overflow-hidden`}
                  data-ocid={`corpus-card-${label.toLowerCase()}`}
                >
                  <div
                    className="h-1.5 w-full"
                    style={{ background: gaugeColor }}
                  />
                  <CardContent className="p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="font-display font-bold text-base text-foreground">
                        {label}
                      </p>
                      {hasHighRisk && (
                        <Badge className="text-[10px] border-yellow-300 bg-yellow-50 text-[#f59e0b] flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3" />
                          High Erosion Risk
                        </Badge>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-muted-foreground mb-1">
                        <span>Preservation Probability</span>
                        <span className="font-bold text-foreground">
                          {metric.preservationProbabilityPct.toFixed(1)}%
                        </span>
                      </div>
                      <div className="corpus-gauge">
                        <div
                          className="corpus-gauge-fill text-white text-xs font-bold"
                          style={{
                            width: `${metric.preservationProbabilityPct}%`,
                            background: gaugeColor,
                          }}
                          data-ocid={`corpus-gauge-${label.toLowerCase()}`}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      {[
                        ["Initial Corpus", formatUSD(metric.initialCorpus)],
                        ["Min Corpus", formatUSD(metric.minCorpus)],
                        ["Max Corpus", formatUSD(metric.maxCorpus)],
                        [
                          "Erosion Risk",
                          `${metric.erosionRiskPct.toFixed(1)}%`,
                        ],
                      ].map(([lbl, val]) => (
                        <div
                          key={lbl}
                          className="rounded-md bg-muted/40 border border-border p-2"
                        >
                          <p className="text-[10px] uppercase tracking-wide text-muted-foreground mb-0.5">
                            {lbl}
                          </p>
                          <p className="font-display font-bold text-xs text-foreground">
                            {val}
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex gap-3 arabesque-border">
        <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
        <p className="text-xs text-muted-foreground leading-relaxed">
          Corpus preservation metrics are computed using Monte Carlo simulation
          over 10,000 scenario paths per yield assumption set. The Waqf corpus
          is inviolable under Shariah law — only yield is distributed.
        </p>
      </div>
    </div>
  );
}

// ─── Tab: Instrument Breakdown ────────────────────────────────────────────────

function InstrumentBreakdownTab({ waqfId }: { waqfId: bigint }) {
  const { data: breakdown, isLoading } = useGetInstrumentBreakdown(waqfId);

  const chartData = breakdown
    ? Array.from({ length: 25 }, (_, yr) => {
        const row: Record<string, number | string> = { year: yr + 1 };
        for (const b of breakdown) {
          row[INSTRUMENT_LABELS[b.instrument] ?? b.instrument] =
            b.annualContributions[yr] ?? 0;
        }
        return row;
      })
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-lg font-bold text-foreground">
          Instrument Breakdown
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Annual yield contribution per Shariah-compliant instrument over 25
          years
        </p>
      </div>

      <Card className="card-elevated">
        <CardHeader className="pb-2">
          <CardTitle className="font-display text-sm">
            Annual Contributions by Instrument (25 Years)
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0 pb-4">
          {isLoading ? (
            <Skeleton className="h-64 w-full" />
          ) : (
            <>
              <div className="flex flex-wrap gap-3 mb-4">
                {breakdown?.map((b) => (
                  <div key={b.instrument} className="flex items-center gap-1.5">
                    <div
                      className="w-3 h-3 rounded-sm"
                      style={{ background: INSTRUMENT_COLORS[b.instrument] }}
                    />
                    <span className="text-xs text-muted-foreground">
                      {INSTRUMENT_LABELS[b.instrument]}
                    </span>
                  </div>
                ))}
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart
                  data={chartData}
                  margin={{ top: 5, right: 16, left: 10, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="oklch(0.88 0.01 145 / 0.5)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="year"
                    tick={{ fontSize: 10, fill: "oklch(0.52 0.03 145)" }}
                    tickLine={false}
                    label={{
                      value: "Year",
                      position: "insideBottom",
                      offset: -2,
                      fontSize: 10,
                      fill: "oklch(0.52 0.03 145)",
                    }}
                  />
                  <YAxis
                    tickFormatter={formatUSD}
                    tick={{ fontSize: 10, fill: "oklch(0.52 0.03 145)" }}
                    tickLine={false}
                    axisLine={false}
                    width={60}
                  />
                  <Tooltip formatter={(v: number) => formatUSD(v)} />
                  {breakdown?.map((b) => (
                    <Bar
                      key={b.instrument}
                      dataKey={INSTRUMENT_LABELS[b.instrument] ?? b.instrument}
                      stackId="a"
                      fill={INSTRUMENT_COLORS[b.instrument]}
                    />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </>
          )}
        </CardContent>
      </Card>

      {!isLoading && breakdown && (
        <Card className="card-elevated overflow-hidden">
          <CardHeader className="pb-3">
            <CardTitle className="font-display text-sm">
              Cumulative Yield Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-5">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 pr-4 text-muted-foreground font-semibold">
                      Instrument
                    </th>
                    <th className="text-right py-2 px-4 text-muted-foreground font-semibold">
                      Cumulative Yield
                    </th>
                    <th className="text-right py-2 pl-4 text-muted-foreground font-semibold">
                      % of Total
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {breakdown.map((b) => (
                    <tr
                      key={b.instrument}
                      className="border-t border-border/50"
                    >
                      <td className="py-2.5 pr-4">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-2.5 h-2.5 rounded-sm"
                            style={{
                              background: INSTRUMENT_COLORS[b.instrument],
                            }}
                          />
                          <span className="font-medium text-foreground">
                            {INSTRUMENT_LABELS[b.instrument]}
                          </span>
                        </div>
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono font-semibold text-foreground">
                        {formatUSD(b.cumulativeYield)}
                      </td>
                      <td className="py-2.5 pl-4 text-right font-mono text-primary font-bold">
                        {b.pctOfTotalYield.toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// ─── Tab: Historical Comparison ───────────────────────────────────────────────

function HistoricalComparisonTab({ waqfId }: { waqfId: bigint }) {
  const { data: history, isLoading } =
    useGetHistoricalForecastComparison(waqfId);
  const { data: agg } = useAggregateForecast();

  const chartData =
    history?.map((pt) => {
      const yr = Number(pt.year);
      const yIdx = yr - 2015;
      return {
        year: yr,
        Actual: pt.actualYield,
        Conservative: agg?.dataPoints[yIdx]
          ? formatBigint(agg.dataPoints[yIdx]!.conservativeYield)
          : 0,
        Moderate: agg?.dataPoints[yIdx]
          ? formatBigint(agg.dataPoints[yIdx]!.moderateYield)
          : 0,
        Aggressive: agg?.dataPoints[yIdx]
          ? formatBigint(agg.dataPoints[yIdx]!.aggressiveYield)
          : 0,
        variancePct: pt.variancePct,
      };
    }) ?? [];

  interface HistTooltipEntry {
    color: string;
    name: string;
    value: number;
    payload: { variancePct?: number };
  }
  function HistTooltip({
    active,
    payload,
    label,
  }: {
    active?: boolean;
    payload?: HistTooltipEntry[];
    label?: string | number;
  }) {
    if (!active || !payload?.length) return null;
    const variance = payload[0]?.payload?.variancePct;
    return (
      <div className="rounded-xl border border-border bg-card shadow-lg px-4 py-3 min-w-[180px]">
        <p className="font-display font-bold text-sm text-foreground mb-2">
          Year {label}
        </p>
        {payload.map((e) => (
          <div
            key={e.name}
            className="flex items-center justify-between gap-4 mb-1"
          >
            <div className="flex items-center gap-1.5">
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ background: e.color }}
              />
              <span className="text-xs text-muted-foreground">{e.name}</span>
            </div>
            <span className="text-xs font-semibold text-foreground">
              {formatUSD(e.value)}
            </span>
          </div>
        ))}
        {variance !== undefined && (
          <p
            className={`text-[11px] mt-2 font-semibold ${variance >= 0 ? "text-primary" : "text-destructive"}`}
          >
            Variance vs forecast: {variance >= 0 ? "+" : ""}
            {variance.toFixed(2)}%
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-lg font-bold text-foreground">
          Historical vs Projected Comparison
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Overlay of actual historical yield against Conservative, Moderate, and
          Aggressive projections
        </p>
      </div>

      <Card className="card-elevated" data-ocid="historical-chart">
        <CardHeader className="pb-2">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <CardTitle className="font-display text-sm">
              10-Year Actual vs Forecast Overlay
            </CardTitle>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Actual (Simulated)", color: "#7c3aed", dashed: true },
                {
                  label: "Conservative",
                  color: SCENARIO_COLORS.conservative,
                  dashed: false,
                },
                {
                  label: "Moderate",
                  color: SCENARIO_COLORS.moderate,
                  dashed: false,
                },
                {
                  label: "Aggressive",
                  color: SCENARIO_COLORS.aggressive,
                  dashed: false,
                },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-1.5">
                  <div
                    className="w-4 h-0.5 rounded-full"
                    style={{
                      background: item.color,
                      borderBottom: item.dashed
                        ? `2px dashed ${item.color}`
                        : undefined,
                    }}
                  />
                  <span className="text-xs text-muted-foreground">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0 pb-4">
          {isLoading ? (
            <Skeleton className="h-64 w-full" />
          ) : (
            <>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart
                  data={chartData}
                  margin={{ top: 10, right: 16, left: 10, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="oklch(0.88 0.01 145 / 0.5)"
                  />
                  <XAxis
                    dataKey="year"
                    tick={{ fontSize: 10, fill: "oklch(0.52 0.03 145)" }}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={formatUSD}
                    tick={{ fontSize: 10, fill: "oklch(0.52 0.03 145)" }}
                    tickLine={false}
                    axisLine={false}
                    width={65}
                  />
                  <Tooltip content={<HistTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="Actual"
                    stroke="#7c3aed"
                    strokeWidth={2.5}
                    strokeDasharray="6 3"
                    dot={{ r: 3, fill: "#7c3aed" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="Conservative"
                    stroke={SCENARIO_COLORS.conservative}
                    strokeWidth={1.5}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="Moderate"
                    stroke={SCENARIO_COLORS.moderate}
                    strokeWidth={1.5}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="Aggressive"
                    stroke={SCENARIO_COLORS.aggressive}
                    strokeWidth={1.5}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
              <p className="text-[11px] text-muted-foreground text-center mt-3">
                * Actual yield data is based on simulated historical
                performance. Real actuals will replace this data
                post-deployment.
              </p>
            </>
          )}
        </CardContent>
      </Card>

      {!isLoading && history && (
        <Card className="card-elevated overflow-hidden">
          <CardHeader className="pb-3">
            <CardTitle className="font-display text-sm">
              Year-by-Year Variance
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-5">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 pr-4 text-muted-foreground font-semibold">
                      Year
                    </th>
                    <th className="text-right py-2 px-4 text-muted-foreground font-semibold">
                      Actual Yield
                    </th>
                    <th className="text-right py-2 px-4 text-muted-foreground font-semibold">
                      Forecasted
                    </th>
                    <th className="text-right py-2 pl-4 text-muted-foreground font-semibold">
                      Variance
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((pt) => (
                    <tr
                      key={Number(pt.year)}
                      className="border-t border-border/50"
                    >
                      <td className="py-2 pr-4 font-medium text-foreground">
                        {Number(pt.year)}
                      </td>
                      <td className="py-2 px-4 text-right font-mono text-foreground">
                        {formatUSD(pt.actualYield)}
                      </td>
                      <td className="py-2 px-4 text-right font-mono text-muted-foreground">
                        {formatUSD(pt.forecastedYield)}
                      </td>
                      <td
                        className={`py-2 pl-4 text-right font-mono font-bold ${pt.variancePct >= 0 ? "text-primary" : "text-destructive"}`}
                      >
                        {pt.variancePct >= 0 ? "+" : ""}
                        {pt.variancePct.toFixed(2)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// ─── Tab: Breakeven Analysis ──────────────────────────────────────────────────

function BreakevenTab({ waqfId }: { waqfId: bigint }) {
  const [opCost, setOpCost] = useState("85000");
  const [beneDist, setBeneDist] = useState("240000");
  const [calculate, setCalculate] = useState(true);

  const { data: result, isLoading } = useCalculateBreakevenYield(
    waqfId,
    Number.parseFloat(opCost) || 0,
    Number.parseFloat(beneDist) || 0,
    calculate,
  );

  const totalNeed =
    (Number.parseFloat(opCost) || 0) + (Number.parseFloat(beneDist) || 0);

  function getRecommendation(): string {
    if (!result) return "";
    if (result.gapToConservativePct > 0)
      return `Conservative scenario covers operational needs with a ${result.gapToConservativePct.toFixed(2)}% margin — fully Shariah-compliant and low-risk.`;
    if (result.gapToModeratePct > 0)
      return `Moderate scenario covers operational needs with a ${result.gapToModeratePct.toFixed(2)}% margin. Conservative scenario falls short by ${Math.abs(result.gapToConservativePct).toFixed(2)}%.`;
    if (result.gapToAggressivePct > 0)
      return `Only the Aggressive scenario covers operational needs (${result.gapToAggressivePct.toFixed(2)}% margin). Consider reducing distributions or increasing corpus.`;
    return "No scenario covers the current operational cost + distribution requirement. Immediate corpus review recommended.";
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-lg font-bold text-foreground">
          Breakeven Analysis
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Calculate the minimum yield required to cover all Waqf obligations
        </p>
      </div>

      <Card className="card-elevated">
        <CardHeader className="pb-3">
          <CardTitle className="font-display text-sm">
            Annual Cost Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label
                htmlFor="op-cost"
                className="text-xs text-muted-foreground mb-1 block"
              >
                Annual Operational Cost ($)
              </Label>
              <Input
                id="op-cost"
                type="number"
                value={opCost}
                onChange={(e) => {
                  setOpCost(e.target.value);
                  setCalculate(false);
                }}
                placeholder="85000"
                data-ocid="breakeven-op-cost"
              />
            </div>
            <div>
              <Label
                htmlFor="bene-dist"
                className="text-xs text-muted-foreground mb-1 block"
              >
                Annual Beneficiary Distributions ($)
              </Label>
              <Input
                id="bene-dist"
                type="number"
                value={beneDist}
                onChange={(e) => {
                  setBeneDist(e.target.value);
                  setCalculate(false);
                }}
                placeholder="240000"
                data-ocid="breakeven-bene-dist"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button
              onClick={() => setCalculate(true)}
              disabled={isLoading}
              data-ocid="breakeven-calculate-btn"
            >
              {isLoading ? "Calculating…" : "Calculate Breakeven"}
            </Button>
            {totalNeed > 0 && (
              <p className="text-sm text-muted-foreground">
                Total annual need:{" "}
                <span className="font-bold text-foreground">
                  {formatUSD(totalNeed)}
                </span>
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card
              className="card-elevated"
              data-ocid="breakeven-yield-required"
            >
              <CardContent className="p-5">
                <p className="text-xs text-muted-foreground mb-1">
                  Required Breakeven Yield
                </p>
                <p className="font-display text-3xl font-bold text-foreground">
                  {result.breakevenYieldPct.toFixed(2)}%
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  per annum to cover all obligations
                </p>
              </CardContent>
            </Card>

            {(
              [
                ["vs Conservative", result.gapToConservativePct],
                ["vs Moderate", result.gapToModeratePct],
                ["vs Aggressive", result.gapToAggressivePct],
              ] as [string, number][]
            ).map(([label, gap]) => (
              <div
                key={label}
                data-ocid={`breakeven-gap-${label.replace("vs ", "").toLowerCase()}`}
              >
                <div
                  className={`breakeven-gap ${gap >= 0 ? "surplus" : "gap"} h-full`}
                >
                  <p className="text-[10px] uppercase tracking-wide mb-1 opacity-70">
                    {label}
                  </p>
                  <p className="text-2xl font-display">
                    {gap >= 0 ? "+" : ""}
                    {gap.toFixed(2)}%
                  </p>
                  <p className="text-[10px] mt-1 opacity-70">
                    {gap >= 0 ? "Surplus margin" : "Shortfall margin"}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex gap-3 arabesque-border">
            <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold font-display text-foreground">
                Shariah Board Recommendation
              </p>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                {getRecommendation()}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ForecastPage() {
  const [activeTab, setActiveTab] = useState<TabName>("Overview");
  const [isExporting, setIsExporting] = useState(false);
  const [selectedWaqfId, setSelectedWaqfId] = useState<bigint>(BigInt(1));

  const { data: backendWaqfs, isLoading: waqfsLoading } = useMyWaqfs();
  const waqfs: WaqfSelectorItem[] =
    backendWaqfs && backendWaqfs.length > 0
      ? (backendWaqfs as Waqf[]).map((w) => ({
          id: w.id,
          name: w.name,
          waqfType: w.waqfType,
          corpusAmount: w.corpusAmount,
          currency: w.currency,
        }))
      : SAMPLE_WAQFS_FALLBACK;

  // Sync selectedWaqfId to first available waqf on load
  const firstWaqfId = waqfs[0]?.id;
  useEffect(() => {
    if (firstWaqfId !== undefined) {
      setSelectedWaqfId(firstWaqfId);
    }
  }, [firstWaqfId]);

  // Resolve the currently selected waqf object
  const selectedWaqf = waqfs.find((w) => w.id === selectedWaqfId) ?? waqfs[0];
  const selectedWaqfName = selectedWaqf?.name ?? "Waqf Forecast";

  // Per-waqf forecast for export
  const { data: selectedForecast } = useWaqfForecast(selectedWaqfId);
  const { data: sensitivity } = useGetSensitivityAnalysis(
    selectedWaqfId,
    InstrumentType.Sukuk,
  );
  const { data: whatIfScenarios } = useListWhatIfScenarios(
    selectedWaqfId.toString(),
  );
  const { data: corpusPreservation } =
    useGetCorpusPreservationMetrics(selectedWaqfId);
  const { data: instrumentBreakdown } =
    useGetInstrumentBreakdown(selectedWaqfId);
  const { data: historicalComparison } =
    useGetHistoricalForecastComparison(selectedWaqfId);
  const { data: breakevenResult } = useCalculateBreakevenYield(
    selectedWaqfId,
    85000,
    240000,
    true,
  );

  function buildExportData(): ForecastExportData {
    return {
      aggregate: undefined,
      waqfForecast: selectedForecast ?? SAMPLE_WAQF_FORECASTS[0],
      sensitivity: sensitivity ?? SAMPLE_SENSITIVITY,
      whatIfScenarios: whatIfScenarios ?? SAMPLE_WHAT_IF_SCENARIOS,
      corpusPreservation: corpusPreservation ?? SAMPLE_CORPUS_PRESERVATION,
      instrumentBreakdown: instrumentBreakdown ?? SAMPLE_INSTRUMENT_BREAKDOWN,
      historicalComparison:
        historicalComparison ?? SAMPLE_HISTORICAL_COMPARISON,
      breakeven: breakevenResult
        ? [breakevenResult]
        : [SAMPLE_BREAKEVEN_RESULT],
      waqfNames: { [selectedWaqfId.toString()]: selectedWaqfName },
    };
  }

  async function handleExportPDF() {
    setIsExporting(true);
    try {
      await generateForecastPDF(
        "individual",
        buildExportData(),
        selectedWaqfName,
      );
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
      generateForecastCSV("individual", buildExportData(), selectedWaqfName);
      toast.success("Report downloaded successfully");
    } catch {
      toast.error("Export failed. Please try again.");
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <Layout
      title="Yield Forecast"
      subtitle="Forward-looking projections for your Waqf portfolio across Conservative, Moderate, and Aggressive scenarios"
    >
      <div className="p-4 lg:p-6 space-y-6">
        {/* Page header */}
        <GeometricHeader>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground mb-1">
                25-Year Yield Projections
              </h1>
              <p className="text-sm text-muted-foreground max-w-xl">
                Projections computed using Shariah-compliant instrument yield
                assumptions across your active Waqf corpus. All figures are
                indicative and subject to market conditions.
              </p>
            </div>
            <div className="flex flex-col sm:items-end gap-3 shrink-0">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Active Waqfs</p>
                  {waqfsLoading ? (
                    <Skeleton className="h-6 w-8" />
                  ) : (
                    <p className="font-display font-bold text-lg text-foreground">
                      {waqfs.length}
                    </p>
                  )}
                </div>
              </div>
              {/* Export buttons */}
              <div
                className="flex items-center gap-2"
                data-ocid="export-report-group"
              >
                <Button
                  size="sm"
                  onClick={handleExportPDF}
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
                  onClick={handleExportCSV}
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
            </div>
          </div>
        </GeometricHeader>

        {/* Waqf selector */}
        <WaqfSelector
          selectedId={selectedWaqfId}
          onSelect={setSelectedWaqfId}
        />

        {/* Tab navigation */}
        <nav
          className="forecast-tab-nav"
          aria-label="Forecast analysis tabs"
          data-ocid="forecast-tab-nav"
        >
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              className="forecast-tab-button whitespace-nowrap"
              onClick={() => setActiveTab(tab)}
              data-ocid={`forecast-tab-${tab.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {tab}
            </button>
          ))}
        </nav>

        {/* Tab content — all driven by selectedWaqfId */}
        <div className="forecast-tab-panel" role="tabpanel">
          {activeTab === "Overview" && <OverviewTab waqfId={selectedWaqfId} />}
          {activeTab === "Sensitivity Analysis" && (
            <SensitivityTab waqfId={selectedWaqfId} />
          )}
          {activeTab === "What-If Scenarios" && (
            <WhatIfTab waqfId={selectedWaqfId} />
          )}
          {activeTab === "Corpus Preservation" && (
            <CorpusPreservationTab waqfId={selectedWaqfId} />
          )}
          {activeTab === "Instrument Breakdown" && (
            <InstrumentBreakdownTab waqfId={selectedWaqfId} />
          )}
          {activeTab === "Historical Comparison" && (
            <HistoricalComparisonTab waqfId={selectedWaqfId} />
          )}
          {activeTab === "Breakeven Analysis" && (
            <BreakevenTab waqfId={selectedWaqfId} />
          )}
        </div>

        <div className="geometric-divider" aria-hidden="true" />

        {/* Shariah note */}
        <div
          className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex gap-3 arabesque-border"
          data-ocid="forecast-shariah-note"
        >
          <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold font-display text-foreground">
              Shariah-Compliant Projections
            </p>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
              All yield forecasts are derived exclusively from Shariah-compliant
              instruments — Sukuk, Murabaha Receivables, Ijara-Based Assets,
              Musharakah Ventures, and Commodity Murabaha. The Waqf corpus
              remains inviolable; only accrued yield is projected for
              distribution. Assumptions are reviewed periodically by the Shariah
              Board.
            </p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground text-center pb-2">
          Projections are indicative only and do not constitute financial
          advice. Past performance does not guarantee future results. All
          figures are subject to Shariah Board review and final confirmation by
          the Fund Administrator.
        </p>
      </div>
    </Layout>
  );
}
