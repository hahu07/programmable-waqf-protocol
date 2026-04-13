import type {
  AggregateForecast,
  BreakevenResult,
  CorpusPreservationMetric,
  ForecastDataPoint,
  HistoricalDataPoint,
  InstrumentBreakdown,
  InstrumentYieldAssumption,
  SensitivityResult,
  WaqfYieldForecast,
  WhatIfScenario,
  YieldAssumptionConfig,
} from "../types";
import { InstrumentType } from "../types";

// ─── YieldScenario type (Candid variant, matches backend.d.ts) ────────────────
export type YieldScenario =
  | { Conservative: null }
  | { Moderate: null }
  | { Aggressive: null };

const MOCK_PRINCIPAL = {
  toText: () => "bbbbb-bb",
  isAnonymous: () => false,
  toUint8Array: () => new Uint8Array(),
  compareTo: () => "eq" as const,
  toJSON: () => "bbbbb-bb",
  toString: () => "bbbbb-bb",
} as unknown as import("@icp-sdk/core/principal").Principal;

const NOW = BigInt(Date.now()) * BigInt(1_000_000);

// ─── Yield Assumptions ────────────────────────────────────────────────────────

export const SAMPLE_ASSUMPTIONS: InstrumentYieldAssumption[] = [
  {
    instrumentType: InstrumentType.Sukuk,
    conservativeYieldPct: 5.0,
    moderateYieldPct: 7.0,
    aggressiveYieldPct: 9.5,
  },
  {
    instrumentType: InstrumentType.Murabaha,
    conservativeYieldPct: 4.5,
    moderateYieldPct: 6.5,
    aggressiveYieldPct: 9.0,
  },
  {
    instrumentType: InstrumentType.Ijara,
    conservativeYieldPct: 4.8,
    moderateYieldPct: 6.8,
    aggressiveYieldPct: 9.2,
  },
  {
    instrumentType: InstrumentType.Musharakah,
    conservativeYieldPct: 5.5,
    moderateYieldPct: 8.0,
    aggressiveYieldPct: 11.5,
  },
  {
    instrumentType: InstrumentType.CommodityMurabaha,
    conservativeYieldPct: 4.2,
    moderateYieldPct: 6.0,
    aggressiveYieldPct: 8.5,
  },
];

export const SAMPLE_YIELD_ASSUMPTIONS: YieldAssumptionConfig = {
  assumptions: SAMPLE_ASSUMPTIONS,
  updatedAt: NOW,
  updatedBy: MOCK_PRINCIPAL,
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function buildDataPoints(
  corpusUnits: bigint,
  conservativePct: number,
  moderatePct: number,
  aggressivePct: number,
): ForecastDataPoint[] {
  const points: ForecastDataPoint[] = [];
  let corpus = corpusUnits;
  for (let yr = 1; yr <= 25; yr++) {
    const cYield = BigInt(Math.round(Number(corpus) * (conservativePct / 100)));
    const mYield = BigInt(Math.round(Number(corpus) * (moderatePct / 100)));
    const aYield = BigInt(Math.round(Number(corpus) * (aggressivePct / 100)));
    corpus = corpus + mYield;
    points.push({
      year: BigInt(yr),
      conservativeYield: cYield,
      moderateYield: mYield,
      aggressiveYield: aYield,
      corpusValue: corpus,
    });
  }
  return points;
}

// ─── Per-Waqf Forecasts ───────────────────────────────────────────────────────

const WAQF_1_CORPUS = BigInt(500_000_000);
const WAQF_2_CORPUS = BigInt(2_500_000);
const WAQF_3_CORPUS = BigInt(750_000);

const waqf1DataPoints = buildDataPoints(WAQF_1_CORPUS, 5.0, 7.0, 9.5);
const waqf2DataPoints = buildDataPoints(WAQF_2_CORPUS, 5.0, 7.0, 9.5);
const waqf3DataPoints = buildDataPoints(WAQF_3_CORPUS, 4.5, 6.5, 9.0);

export const SAMPLE_WAQF_FORECASTS: WaqfYieldForecast[] = [
  {
    waqfId: BigInt(1),
    waqfName: "Al-Noor Education Waqf",
    horizonYears: BigInt(25),
    dataPoints: waqf1DataPoints,
    generatedAt: NOW,
    conservativeAnnualPct: 5.0,
    moderateAnnualPct: 7.0,
    aggressiveAnnualPct: 9.5,
  },
  {
    waqfId: BigInt(6),
    waqfName: "Al-Barakah Family Heritage Waqf",
    horizonYears: BigInt(25),
    dataPoints: waqf2DataPoints,
    generatedAt: NOW,
    conservativeAnnualPct: 5.0,
    moderateAnnualPct: 7.0,
    aggressiveAnnualPct: 9.5,
  },
  {
    waqfId: BigInt(7),
    waqfName: "Ummah Clean Water Joint Waqf",
    horizonYears: BigInt(25),
    dataPoints: waqf3DataPoints,
    generatedAt: NOW,
    conservativeAnnualPct: 4.5,
    moderateAnnualPct: 6.5,
    aggressiveAnnualPct: 9.0,
  },
];

// ─── Aggregate Forecast ───────────────────────────────────────────────────────

const aggregateDataPoints: ForecastDataPoint[] = waqf1DataPoints.map(
  (pt, i) => {
    const p2 = waqf2DataPoints[i]!;
    const p3 = waqf3DataPoints[i]!;
    return {
      year: pt.year,
      conservativeYield:
        pt.conservativeYield + p2.conservativeYield + p3.conservativeYield,
      moderateYield: pt.moderateYield + p2.moderateYield + p3.moderateYield,
      aggressiveYield:
        pt.aggressiveYield + p2.aggressiveYield + p3.aggressiveYield,
      corpusValue: pt.corpusValue + p2.corpusValue + p3.corpusValue,
    };
  },
);

export const SAMPLE_AGGREGATE_FORECAST: AggregateForecast = {
  totalActiveWaqfs: BigInt(3),
  horizonYears: BigInt(25),
  dataPoints: aggregateDataPoints,
  generatedAt: NOW,
  conservativeAnnualPct: 4.83,
  moderateAnnualPct: 6.83,
  aggressiveAnnualPct: 9.33,
};

// ─── Sensitivity Analysis ─────────────────────────────────────────────────────
// 5 instruments × 11 delta steps (-10% to +10%)

const INSTRUMENTS = [
  InstrumentType.Sukuk,
  InstrumentType.Murabaha,
  InstrumentType.Ijara,
  InstrumentType.Musharakah,
  InstrumentType.CommodityMurabaha,
];

const DELTAS = [-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10];

// Base 10-yr corpus impact (in $ terms) per instrument, then scale by delta
const BASE_CORPUS_IMPACT: Record<string, number> = {
  [InstrumentType.Sukuk]: 2_100_000,
  [InstrumentType.Murabaha]: 1_650_000,
  [InstrumentType.Ijara]: 890_000,
  [InstrumentType.Musharakah]: 720_000,
  [InstrumentType.CommodityMurabaha]: 540_000,
};

export const SAMPLE_SENSITIVITY: SensitivityResult[] = INSTRUMENTS.flatMap(
  (instrument) =>
    DELTAS.map((delta) => {
      const baseImpact = BASE_CORPUS_IMPACT[instrument] ?? 1_000_000;
      const scaledImpact = baseImpact * (delta / 10);
      const impactPct = (scaledImpact / 3_750_000) * 100;
      return {
        instrument,
        yieldDelta: delta,
        corpusImpact10yr: Math.round(scaledImpact),
        corpusImpactPct: Number.parseFloat(impactPct.toFixed(2)),
      };
    }),
);

// ─── What-If Scenarios ────────────────────────────────────────────────────────
// 3 custom scenarios per waqf (waqf IDs 1, 6, 7)

function makeWhatIfForecast(
  waqfId: string,
  waqfName: string,
  assumptions: InstrumentYieldAssumption[],
): WaqfYieldForecast {
  const blendedCons =
    assumptions.reduce((a, x) => a + x.conservativeYieldPct, 0) /
    assumptions.length;
  const blendedMod =
    assumptions.reduce((a, x) => a + x.moderateYieldPct, 0) /
    assumptions.length;
  const blendedAgg =
    assumptions.reduce((a, x) => a + x.aggressiveYieldPct, 0) /
    assumptions.length;
  const corpus = BigInt(
    waqfId === "1" ? 500_000_000 : waqfId === "6" ? 2_500_000 : 750_000,
  );
  return {
    waqfId: BigInt(Number.parseInt(waqfId)),
    waqfName,
    horizonYears: BigInt(25),
    dataPoints: buildDataPoints(corpus, blendedCons, blendedMod, blendedAgg),
    generatedAt: NOW,
    conservativeAnnualPct: Number.parseFloat(blendedCons.toFixed(2)),
    moderateAnnualPct: Number.parseFloat(blendedMod.toFixed(2)),
    aggressiveAnnualPct: Number.parseFloat(blendedAgg.toFixed(2)),
  };
}

export const SAMPLE_WHAT_IF_SCENARIOS: WhatIfScenario[] = [
  {
    id: "scenario-1",
    name: "High Sukuk Allocation",
    waqfId: "1",
    createdAt: NOW - BigInt(5 * 24 * 60 * 60 * 1_000_000_000),
    customAssumptions: [
      {
        instrumentType: InstrumentType.Sukuk,
        conservativeYieldPct: 6.5,
        moderateYieldPct: 8.5,
        aggressiveYieldPct: 11.0,
      },
      {
        instrumentType: InstrumentType.Murabaha,
        conservativeYieldPct: 3.5,
        moderateYieldPct: 5.0,
        aggressiveYieldPct: 7.0,
      },
      {
        instrumentType: InstrumentType.Ijara,
        conservativeYieldPct: 4.0,
        moderateYieldPct: 6.0,
        aggressiveYieldPct: 8.0,
      },
      {
        instrumentType: InstrumentType.Musharakah,
        conservativeYieldPct: 4.5,
        moderateYieldPct: 6.5,
        aggressiveYieldPct: 9.5,
      },
      {
        instrumentType: InstrumentType.CommodityMurabaha,
        conservativeYieldPct: 3.8,
        moderateYieldPct: 5.5,
        aggressiveYieldPct: 7.5,
      },
    ],
    forecast: makeWhatIfForecast("1", "Al-Noor Education Waqf", [
      {
        instrumentType: InstrumentType.Sukuk,
        conservativeYieldPct: 6.5,
        moderateYieldPct: 8.5,
        aggressiveYieldPct: 11.0,
      },
      {
        instrumentType: InstrumentType.Murabaha,
        conservativeYieldPct: 3.5,
        moderateYieldPct: 5.0,
        aggressiveYieldPct: 7.0,
      },
      {
        instrumentType: InstrumentType.Ijara,
        conservativeYieldPct: 4.0,
        moderateYieldPct: 6.0,
        aggressiveYieldPct: 8.0,
      },
      {
        instrumentType: InstrumentType.Musharakah,
        conservativeYieldPct: 4.5,
        moderateYieldPct: 6.5,
        aggressiveYieldPct: 9.5,
      },
      {
        instrumentType: InstrumentType.CommodityMurabaha,
        conservativeYieldPct: 3.8,
        moderateYieldPct: 5.5,
        aggressiveYieldPct: 7.5,
      },
    ]),
  },
  {
    id: "scenario-2",
    name: "Musharakah Growth Push",
    waqfId: "1",
    createdAt: NOW - BigInt(3 * 24 * 60 * 60 * 1_000_000_000),
    customAssumptions: [
      {
        instrumentType: InstrumentType.Sukuk,
        conservativeYieldPct: 4.0,
        moderateYieldPct: 6.0,
        aggressiveYieldPct: 8.0,
      },
      {
        instrumentType: InstrumentType.Murabaha,
        conservativeYieldPct: 4.0,
        moderateYieldPct: 6.0,
        aggressiveYieldPct: 8.0,
      },
      {
        instrumentType: InstrumentType.Ijara,
        conservativeYieldPct: 4.0,
        moderateYieldPct: 6.0,
        aggressiveYieldPct: 8.0,
      },
      {
        instrumentType: InstrumentType.Musharakah,
        conservativeYieldPct: 7.5,
        moderateYieldPct: 10.5,
        aggressiveYieldPct: 14.0,
      },
      {
        instrumentType: InstrumentType.CommodityMurabaha,
        conservativeYieldPct: 3.5,
        moderateYieldPct: 5.0,
        aggressiveYieldPct: 7.0,
      },
    ],
    forecast: makeWhatIfForecast("1", "Al-Noor Education Waqf", [
      {
        instrumentType: InstrumentType.Sukuk,
        conservativeYieldPct: 4.0,
        moderateYieldPct: 6.0,
        aggressiveYieldPct: 8.0,
      },
      {
        instrumentType: InstrumentType.Murabaha,
        conservativeYieldPct: 4.0,
        moderateYieldPct: 6.0,
        aggressiveYieldPct: 8.0,
      },
      {
        instrumentType: InstrumentType.Ijara,
        conservativeYieldPct: 4.0,
        moderateYieldPct: 6.0,
        aggressiveYieldPct: 8.0,
      },
      {
        instrumentType: InstrumentType.Musharakah,
        conservativeYieldPct: 7.5,
        moderateYieldPct: 10.5,
        aggressiveYieldPct: 14.0,
      },
      {
        instrumentType: InstrumentType.CommodityMurabaha,
        conservativeYieldPct: 3.5,
        moderateYieldPct: 5.0,
        aggressiveYieldPct: 7.0,
      },
    ]),
  },
  {
    id: "scenario-3",
    name: "Capital Preservation Mode",
    waqfId: "1",
    createdAt: NOW - BigInt(1 * 24 * 60 * 60 * 1_000_000_000),
    customAssumptions: [
      {
        instrumentType: InstrumentType.Sukuk,
        conservativeYieldPct: 3.5,
        moderateYieldPct: 5.0,
        aggressiveYieldPct: 6.5,
      },
      {
        instrumentType: InstrumentType.Murabaha,
        conservativeYieldPct: 3.5,
        moderateYieldPct: 5.0,
        aggressiveYieldPct: 6.5,
      },
      {
        instrumentType: InstrumentType.Ijara,
        conservativeYieldPct: 3.5,
        moderateYieldPct: 5.0,
        aggressiveYieldPct: 6.5,
      },
      {
        instrumentType: InstrumentType.Musharakah,
        conservativeYieldPct: 3.5,
        moderateYieldPct: 5.0,
        aggressiveYieldPct: 6.5,
      },
      {
        instrumentType: InstrumentType.CommodityMurabaha,
        conservativeYieldPct: 3.5,
        moderateYieldPct: 5.0,
        aggressiveYieldPct: 6.5,
      },
    ],
    forecast: makeWhatIfForecast("1", "Al-Noor Education Waqf", [
      {
        instrumentType: InstrumentType.Sukuk,
        conservativeYieldPct: 3.5,
        moderateYieldPct: 5.0,
        aggressiveYieldPct: 6.5,
      },
      {
        instrumentType: InstrumentType.Murabaha,
        conservativeYieldPct: 3.5,
        moderateYieldPct: 5.0,
        aggressiveYieldPct: 6.5,
      },
      {
        instrumentType: InstrumentType.Ijara,
        conservativeYieldPct: 3.5,
        moderateYieldPct: 5.0,
        aggressiveYieldPct: 6.5,
      },
      {
        instrumentType: InstrumentType.Musharakah,
        conservativeYieldPct: 3.5,
        moderateYieldPct: 5.0,
        aggressiveYieldPct: 6.5,
      },
      {
        instrumentType: InstrumentType.CommodityMurabaha,
        conservativeYieldPct: 3.5,
        moderateYieldPct: 5.0,
        aggressiveYieldPct: 6.5,
      },
    ]),
  },
];

// ─── Corpus Preservation Metrics ─────────────────────────────────────────────
// 3 metrics per scenario (Conservative, Moderate, Aggressive)

const INITIAL_CORPUS = 3_750_000;

export const SAMPLE_CORPUS_PRESERVATION: CorpusPreservationMetric[] = [
  {
    scenario: { Conservative: null } as YieldScenario,
    initialCorpus: INITIAL_CORPUS,
    minCorpus: INITIAL_CORPUS * 0.94,
    maxCorpus: INITIAL_CORPUS * 1.18,
    erosionRiskPct: 3.2,
    preservationProbabilityPct: 96.8,
  },
  {
    scenario: { Moderate: null } as YieldScenario,
    initialCorpus: INITIAL_CORPUS,
    minCorpus: INITIAL_CORPUS * 0.97,
    maxCorpus: INITIAL_CORPUS * 1.45,
    erosionRiskPct: 1.4,
    preservationProbabilityPct: 98.6,
  },
  {
    scenario: { Aggressive: null } as YieldScenario,
    initialCorpus: INITIAL_CORPUS,
    minCorpus: INITIAL_CORPUS * 0.88,
    maxCorpus: INITIAL_CORPUS * 2.1,
    erosionRiskPct: 7.8,
    preservationProbabilityPct: 92.2,
  },
];

// ─── Instrument Breakdown ─────────────────────────────────────────────────────
// 5 instruments, 25 annual contributions

function buildAnnualContributions(
  baseAmt: number,
  growthRate: number,
): number[] {
  return Array.from({ length: 25 }, (_, i) =>
    Math.round(baseAmt * (1 + growthRate) ** i),
  );
}

export const SAMPLE_INSTRUMENT_BREAKDOWN: InstrumentBreakdown[] = [
  {
    instrument: InstrumentType.Sukuk,
    annualContributions: buildAnnualContributions(180_000, 0.065),
    cumulativeYield: 6_850_000,
    pctOfTotalYield: 32.4,
  },
  {
    instrument: InstrumentType.Murabaha,
    annualContributions: buildAnnualContributions(140_000, 0.058),
    cumulativeYield: 5_210_000,
    pctOfTotalYield: 24.7,
  },
  {
    instrument: InstrumentType.Ijara,
    annualContributions: buildAnnualContributions(95_000, 0.055),
    cumulativeYield: 3_480_000,
    pctOfTotalYield: 16.5,
  },
  {
    instrument: InstrumentType.Musharakah,
    annualContributions: buildAnnualContributions(75_000, 0.078),
    cumulativeYield: 3_120_000,
    pctOfTotalYield: 14.8,
  },
  {
    instrument: InstrumentType.CommodityMurabaha,
    annualContributions: buildAnnualContributions(55_000, 0.05),
    cumulativeYield: 2_460_000,
    pctOfTotalYield: 11.6,
  },
];

// ─── Historical vs Projected Comparison ──────────────────────────────────────
// 10 years of actuals vs forecast

export const SAMPLE_HISTORICAL_COMPARISON: HistoricalDataPoint[] = [
  {
    year: BigInt(2015),
    actualYield: 180_000,
    forecastedYield: 175_000,
    variancePct: 2.86,
  },
  {
    year: BigInt(2016),
    actualYield: 196_000,
    forecastedYield: 190_000,
    variancePct: 3.16,
  },
  {
    year: BigInt(2017),
    actualYield: 215_000,
    forecastedYield: 220_000,
    variancePct: -2.27,
  },
  {
    year: BigInt(2018),
    actualYield: 238_000,
    forecastedYield: 240_000,
    variancePct: -0.83,
  },
  {
    year: BigInt(2019),
    actualYield: 205_000,
    forecastedYield: 262_000,
    variancePct: -21.76,
  },
  {
    year: BigInt(2020),
    actualYield: 192_000,
    forecastedYield: 285_000,
    variancePct: -32.63,
  },
  {
    year: BigInt(2021),
    actualYield: 268_000,
    forecastedYield: 310_000,
    variancePct: -13.55,
  },
  {
    year: BigInt(2022),
    actualYield: 312_000,
    forecastedYield: 338_000,
    variancePct: -7.69,
  },
  {
    year: BigInt(2023),
    actualYield: 355_000,
    forecastedYield: 368_000,
    variancePct: -3.53,
  },
  {
    year: BigInt(2024),
    actualYield: 398_000,
    forecastedYield: 401_000,
    variancePct: -0.75,
  },
];

// ─── Breakeven Result ─────────────────────────────────────────────────────────

export const SAMPLE_BREAKEVEN_RESULT: BreakevenResult = {
  annualOperationalCost: 85_000,
  annualBeneficiaryDist: 240_000,
  breakevenYieldPct: 4.12,
  gapToConservativePct: 0.71,
  gapToModeratePct: 2.71,
  gapToAggressivePct: 5.21,
  shortfallAmount: 0,
};
