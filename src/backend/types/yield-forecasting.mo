import Common "common";
import WaqfTypes "waqf";

module {
  /// Scenario variant for yield projections.
  public type YieldScenario = {
    #Conservative;
    #Moderate;
    #Aggressive;
  };

  /// Per-instrument yield rate assumptions for each scenario.
  public type InstrumentYieldAssumption = {
    instrumentType      : WaqfTypes.InstrumentType;
    conservativeYieldPct : Float;
    moderateYieldPct    : Float;
    aggressiveYieldPct  : Float;
  };

  /// Global yield assumption configuration set by an Admin.
  public type YieldAssumptionConfig = {
    assumptions : [InstrumentYieldAssumption];
    updatedAt   : Common.Timestamp;
    updatedBy   : Principal;
  };

  /// A single projected year's yield values across three scenarios.
  public type ForecastDataPoint = {
    year              : Nat;
    conservativeYield : Nat;
    moderateYield     : Nat;
    aggressiveYield   : Nat;
    corpusValue       : Nat;
  };

  /// Per-waqf yield forecast over a configured horizon.
  public type WaqfYieldForecast = {
    waqfId                : Common.EntityId;
    waqfName              : Text;
    horizonYears          : Nat;
    dataPoints            : [ForecastDataPoint];
    generatedAt           : Common.Timestamp;
    conservativeAnnualPct : Float;
    moderateAnnualPct     : Float;
    aggressiveAnnualPct   : Float;
  };

  /// Aggregate forecast across all active waqfs.
  public type AggregateForecast = {
    totalActiveWaqfs      : Nat;
    horizonYears          : Nat;
    dataPoints            : [ForecastDataPoint];
    generatedAt           : Common.Timestamp;
    conservativeAnnualPct : Float;
    moderateAnnualPct     : Float;
    aggressiveAnnualPct   : Float;
  };

  // ── Advanced Forecasting Types ─────────────────────────────────────────────

  /// Sensitivity analysis result for a single instrument.
  /// Shows how a ±10% yield delta impacts the 10-year corpus.
  public type SensitivityResult = {
    instrument       : WaqfTypes.InstrumentType;
    yieldDelta       : Float;   // in percentage points, e.g. -10.0, -8.0, ... 10.0
    corpusImpact10yr : Float;   // absolute change in corpus value at year 10
    corpusImpactPct  : Float;   // percentage change vs baseline at year 10
  };

  /// Admin-created what-if scenario with custom yield assumptions for a single waqf.
  public type WhatIfScenario = {
    id                : Text;
    name              : Text;
    waqfId            : Text;
    customAssumptions : [InstrumentYieldAssumption];
    createdAt         : Common.Timestamp;
    forecast          : WaqfYieldForecast;
  };

  /// Corpus preservation metric per scenario over the forecast horizon.
  public type CorpusPreservationMetric = {
    scenario                   : YieldScenario;
    minCorpus                  : Float;   // minimum corpus value observed across horizon
    maxCorpus                  : Float;   // maximum corpus value observed across horizon
    initialCorpus              : Float;   // corpus at year 0
    erosionRiskPct             : Float;   // probability corpus falls below initial (0–100)
    preservationProbabilityPct : Float;   // probability corpus stays >= initial (0–100)
  };

  /// Per-instrument annual yield contribution breakdown over the forecast horizon.
  public type InstrumentBreakdown = {
    instrument          : WaqfTypes.InstrumentType;
    annualContributions : [Float];   // length = horizonYears, each entry is that year's yield
    cumulativeYield     : Float;     // sum of all annual contributions
    pctOfTotalYield     : Float;     // this instrument's share of total portfolio yield (0–100)
  };

  /// A single year's actual vs projected yield comparison for historical overlay.
  public type HistoricalDataPoint = {
    year           : Nat;
    actualYield    : Float;   // simulated actual yield for that year
    forecastedYield : Float;  // what the moderate forecast predicted for that year
    variancePct    : Float;   // (actual - forecasted) / forecasted * 100
  };

  /// Breakeven yield analysis: minimum yield needed to cover costs and distributions.
  public type BreakevenResult = {
    annualOperationalCost  : Float;   // input: admin-supplied operational cost
    annualBeneficiaryDist  : Float;   // input: admin-supplied total beneficiary distribution
    breakevenYieldPct      : Float;   // minimum portfolio yield % to cover both
    gapToConservativePct   : Float;   // conservative forecast pct minus breakeven pct
    gapToModeratePct       : Float;   // moderate forecast pct minus breakeven pct
    gapToAggressivePct     : Float;   // aggressive forecast pct minus breakeven pct
    shortfallAmount        : Float;   // corpus * (breakevenYieldPct - conservativePct) / 100 if conservative < breakeven else 0
  };
};
