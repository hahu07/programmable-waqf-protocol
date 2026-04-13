import Common "../types/common";
import WaqfTypes "../types/waqf";
import YFTypes "../types/yield-forecasting";
import Array "mo:core/Array";
import List "mo:core/List";
import Map "mo:core/Map";
import Float "mo:core/Float";
import Runtime "mo:core/Runtime";

module {
  /// State wrapper for yield assumption config (single mutable slot).
  public type ConfigStore = { var config : ?YFTypes.YieldAssumptionConfig };

  /// State wrapper for cached per-waqf forecasts.
  public type ForecastStore = { var forecasts : [YFTypes.WaqfYieldForecast] };

  /// State wrapper for the cached aggregate forecast.
  public type AggregateStore = { var aggregate : ?YFTypes.AggregateForecast };

  /// State wrapper for what-if scenarios keyed by scenario id.
  public type WhatIfStore = Map.Map<Text, YFTypes.WhatIfScenario>;

  let horizonYears : Nat = 25;

  // ── Helpers ────────────────────────────────────────────────────────────────

  /// Look up the moderate admin assumption pct for blending (base before scenario multiplier).
  func adminModerateRate(
    assumptions : [YFTypes.InstrumentYieldAssumption],
    instrument  : WaqfTypes.InstrumentType
  ) : Float {
    switch (assumptions.find(func(a : YFTypes.InstrumentYieldAssumption) : Bool { a.instrumentType == instrument })) {
      case null 0.0;
      case (?a) a.moderateYieldPct;
    };
  };

  /// Compute the blended annual yield rate for a waqf portfolio under a given scenario.
  /// For each instrument: blended = 60% * historicalRate + 40% * adminModerateRate
  /// Then apply scenario multiplier: Conservative=70%, Moderate=100%, Aggressive=140%.
  func blendedRateForScenario(
    portfolio   : [WaqfTypes.InvestmentEntry],
    assumptions : [YFTypes.InstrumentYieldAssumption],
    scenario    : YFTypes.YieldScenario
  ) : Float {
    var totalInvested : Float = 0.0;
    for (e in portfolio.vals()) {
      totalInvested += e.amountInvested.toFloat();
    };
    if (totalInvested == 0.0) { return 0.0 };

    var weightedBlended : Float = 0.0;
    for (e in portfolio.vals()) {
      let invested = e.amountInvested.toFloat();
      let weight   = invested / totalInvested;
      let historicalRate : Float = if (e.amountInvested == 0) 0.0 else {
        (e.yieldAccrued.toFloat() / e.amountInvested.toFloat()) * 100.0
      };
      let adminRate = adminModerateRate(assumptions, e.instrumentType);
      let blended   = (0.6 * historicalRate) + (0.4 * adminRate);
      weightedBlended += weight * blended;
    };

    let scenarioMultiplier : Float = switch (scenario) {
      case (#Conservative) 0.70;
      case (#Moderate)     1.00;
      case (#Aggressive)   1.40;
    };

    weightedBlended * scenarioMultiplier
  };

  /// Compute blended rate using custom per-instrument assumptions (for what-if scenarios).
  func blendedRateForScenarioCustom(
    portfolio         : [WaqfTypes.InvestmentEntry],
    customAssumptions : [YFTypes.InstrumentYieldAssumption],
    scenario          : YFTypes.YieldScenario
  ) : Float {
    var totalInvested : Float = 0.0;
    for (e in portfolio.vals()) {
      totalInvested += e.amountInvested.toFloat();
    };
    if (totalInvested == 0.0) { return 0.0 };

    var weightedBlended : Float = 0.0;
    for (e in portfolio.vals()) {
      let invested = e.amountInvested.toFloat();
      let weight   = invested / totalInvested;
      // Look up custom assumption for this instrument type
      let customRate : Float = switch (customAssumptions.find(func(a : YFTypes.InstrumentYieldAssumption) : Bool { a.instrumentType == e.instrumentType })) {
        case null {
          // Fall back to historical rate if no custom assumption provided
          if (e.amountInvested == 0) 0.0 else (e.yieldAccrued.toFloat() / e.amountInvested.toFloat()) * 100.0
        };
        case (?a) a.moderateYieldPct;
      };
      weightedBlended += weight * customRate;
    };

    let scenarioMultiplier : Float = switch (scenario) {
      case (#Conservative) 0.70;
      case (#Moderate)     1.00;
      case (#Aggressive)   1.40;
    };

    weightedBlended * scenarioMultiplier
  };

  /// Cumulative yield over `year` years: corpus * annualPct/100 * year (linear model).
  func yieldNat(corpus : Nat, annualPct : Float, year : Nat) : Nat {
    let annual = corpus.toFloat() * (annualPct / 100.0);
    let total  = annual * year.toFloat();
    total.toInt().toNat()
  };

  /// Build a WaqfYieldForecast for a single waqf using given assumptions.
  func _buildForecast(
    w           : WaqfTypes.Waqf,
    assumptions : [YFTypes.InstrumentYieldAssumption],
    now         : Common.Timestamp
  ) : YFTypes.WaqfYieldForecast {
    let conservativePct = blendedRateForScenario(w.portfolio, assumptions, #Conservative);
    let moderatePct     = blendedRateForScenario(w.portfolio, assumptions, #Moderate);
    let aggressivePct   = blendedRateForScenario(w.portfolio, assumptions, #Aggressive);

    let dataPoints = Array.tabulate(
      horizonYears,
      func(i) {
        let year = i + 1;
        {
          year              = year;
          conservativeYield = yieldNat(w.corpusAmount, conservativePct, year);
          moderateYield     = yieldNat(w.corpusAmount, moderatePct,     year);
          aggressiveYield   = yieldNat(w.corpusAmount, aggressivePct,   year);
          corpusValue       = w.corpusAmount;
        }
      }
    );

    {
      waqfId                = w.id;
      waqfName              = w.name;
      horizonYears          = horizonYears;
      dataPoints            = dataPoints;
      generatedAt           = now;
      conservativeAnnualPct = conservativePct;
      moderateAnnualPct     = moderatePct;
      aggressiveAnnualPct   = aggressivePct;
    }
  };

  // ── Public API ─────────────────────────────────────────────────────────────

  /// Persist yield assumptions set by an Admin.
  public func setAssumptions(
    store        : ConfigStore,
    caller       : Principal,
    now          : Common.Timestamp,
    assumptions  : [YFTypes.InstrumentYieldAssumption]
  ) : { #ok : (); #err : Text } {
    for (a in assumptions.vals()) {
      if (a.conservativeYieldPct < 0.0 or a.conservativeYieldPct > 100.0) {
        return #err("conservativeYieldPct out of range [0.0, 100.0]");
      };
      if (a.moderateYieldPct < 0.0 or a.moderateYieldPct > 100.0) {
        return #err("moderateYieldPct out of range [0.0, 100.0]");
      };
      if (a.aggressiveYieldPct < 0.0 or a.aggressiveYieldPct > 100.0) {
        return #err("aggressiveYieldPct out of range [0.0, 100.0]");
      };
    };
    store.config := ?{
      assumptions = assumptions;
      updatedAt   = now;
      updatedBy   = caller;
    };
    #ok(())
  };

  /// Retrieve the current yield assumption config, if any.
  public func getAssumptions(
    store : ConfigStore
  ) : ?YFTypes.YieldAssumptionConfig {
    store.config
  };

  /// Return the cached forecast for a given waqfId, if present.
  public func getWaqfForecast(
    fStore  : ForecastStore,
    waqfId  : Common.EntityId
  ) : ?YFTypes.WaqfYieldForecast {
    fStore.forecasts.find(func(f : YFTypes.WaqfYieldForecast) : Bool { f.waqfId == waqfId })
  };

  /// Return the cached aggregate forecast, if present.
  public func getAggregateForecast(
    aggStore : AggregateStore
  ) : ?YFTypes.AggregateForecast {
    aggStore.aggregate
  };

  /// Recalculate all per-waqf forecasts and the aggregate forecast.
  /// Only processes Active waqfs. Returns the count of waqfs recalculated.
  public func recalculate(
    configStore  : ConfigStore,
    fStore       : ForecastStore,
    aggStore     : AggregateStore,
    waqfs        : [WaqfTypes.Waqf],
    now          : Common.Timestamp
  ) : { #ok : Nat; #err : Text } {
    let assumptions : [YFTypes.InstrumentYieldAssumption] = switch (configStore.config) {
      case null [];
      case (?cfg) cfg.assumptions;
    };

    let activeWaqfs = waqfs.filter(func(w : WaqfTypes.Waqf) : Bool { w.status == #Active });
    let count = activeWaqfs.size();

    let forecasts = activeWaqfs.map(
      func(w) {
        let conservativePct = blendedRateForScenario(w.portfolio, assumptions, #Conservative);
        let moderatePct     = blendedRateForScenario(w.portfolio, assumptions, #Moderate);
        let aggressivePct   = blendedRateForScenario(w.portfolio, assumptions, #Aggressive);

        let dataPoints = Array.tabulate(
          horizonYears,
          func(i) {
            let year = i + 1;
            {
              year              = year;
              conservativeYield = yieldNat(w.corpusAmount, conservativePct, year);
              moderateYield     = yieldNat(w.corpusAmount, moderatePct,     year);
              aggressiveYield   = yieldNat(w.corpusAmount, aggressivePct,   year);
              corpusValue       = w.corpusAmount;
            }
          }
        );

        {
          waqfId                = w.id;
          waqfName              = w.name;
          horizonYears          = horizonYears;
          dataPoints            = dataPoints;
          generatedAt           = now;
          conservativeAnnualPct = conservativePct;
          moderateAnnualPct     = moderatePct;
          aggressiveAnnualPct   = aggressivePct;
        }
      }
    );

    fStore.forecasts := forecasts;

    // Build aggregate: sum each year's yields across all waqf forecasts
    let aggDataPoints = Array.tabulate(
      horizonYears,
      func(i) {
        let year = i + 1;
        var consSum : Nat = 0;
        var modSum  : Nat = 0;
        var aggSum  : Nat = 0;
        var corpSum : Nat = 0;
        for (f in forecasts.vals()) {
          if (i < f.dataPoints.size()) {
            let dp = f.dataPoints[i];
            consSum += dp.conservativeYield;
            modSum  += dp.moderateYield;
            aggSum  += dp.aggressiveYield;
            corpSum += dp.corpusValue;
          };
        };
        {
          year              = year;
          conservativeYield = consSum;
          moderateYield     = modSum;
          aggressiveYield   = aggSum;
          corpusValue       = corpSum;
        }
      }
    );

    let (avgConsPct, avgModPct, avgAggPct) : (Float, Float, Float) = if (count == 0) {
      (0.0, 0.0, 0.0)
    } else {
      let n = count.toFloat();
      var sumCons : Float = 0.0;
      var sumMod  : Float = 0.0;
      var sumAgg  : Float = 0.0;
      for (f in forecasts.vals()) {
        sumCons += f.conservativeAnnualPct;
        sumMod  += f.moderateAnnualPct;
        sumAgg  += f.aggressiveAnnualPct;
      };
      (sumCons / n, sumMod / n, sumAgg / n)
    };

    aggStore.aggregate := ?{
      totalActiveWaqfs      = count;
      horizonYears          = horizonYears;
      dataPoints            = aggDataPoints;
      generatedAt           = now;
      conservativeAnnualPct = avgConsPct;
      moderateAnnualPct     = avgModPct;
      aggressiveAnnualPct   = avgAggPct;
    };

    #ok(count)
  };

  // ── Advanced Analysis Functions ────────────────────────────────────────────

  /// Sensitivity analysis: vary each instrument yield ±10% in 2% steps,
  /// recompute 10-year corpus for each delta, return impact results.
  public func computeSensitivityAnalysis(
    fStore     : ForecastStore,
    configStore : ConfigStore,
    waqfs      : [WaqfTypes.Waqf],
    waqfId     : Common.EntityId,
    instrument : WaqfTypes.InstrumentType
  ) : [YFTypes.SensitivityResult] {
    let waqf = switch (waqfs.find(func(w : WaqfTypes.Waqf) : Bool { w.id == waqfId })) {
      case null { return [] };
      case (?w) w;
    };

    let forecast = switch (fStore.forecasts.find(func(f : YFTypes.WaqfYieldForecast) : Bool { f.waqfId == waqfId })) {
      case null { return [] };
      case (?f) f;
    };

    // Baseline: moderate 10-year corpus
    let baselineCorpus : Float = if (forecast.dataPoints.size() >= 10) {
      forecast.dataPoints[9].corpusValue.toFloat() + forecast.dataPoints[9].moderateYield.toFloat()
    } else {
      waqf.corpusAmount.toFloat()
    };

    let assumptions : [YFTypes.InstrumentYieldAssumption] = switch (configStore.config) {
      case null [];
      case (?cfg) cfg.assumptions;
    };

    // Steps: -10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10 => 11 data points
    let steps : [Float] = [-10.0, -8.0, -6.0, -4.0, -2.0, 0.0, 2.0, 4.0, 6.0, 8.0, 10.0];

    steps.map(func(delta : Float) : YFTypes.SensitivityResult {
      // Build modified assumptions for this delta
      let modifiedAssumptions = assumptions.map(func(a : YFTypes.InstrumentYieldAssumption) : YFTypes.InstrumentYieldAssumption {
        if (a.instrumentType == instrument) {
          {
            instrumentType       = a.instrumentType;
            conservativeYieldPct = a.conservativeYieldPct + delta;
            moderateYieldPct     = a.moderateYieldPct + delta;
            aggressiveYieldPct   = a.aggressiveYieldPct + delta;
          }
        } else { a }
      });

      // Recompute moderate rate with modified assumptions
      let modifiedRate = blendedRateForScenario(waqf.portfolio, modifiedAssumptions, #Moderate);
      let modifiedCorpus10yr = waqf.corpusAmount.toFloat() + (waqf.corpusAmount.toFloat() * (modifiedRate / 100.0) * 10.0);

      let corpusImpact = modifiedCorpus10yr - baselineCorpus;
      let corpusImpactPct = if (baselineCorpus == 0.0) 0.0 else (corpusImpact / baselineCorpus) * 100.0;

      {
        instrument       = instrument;
        yieldDelta       = delta;
        corpusImpact10yr = corpusImpact;
        corpusImpactPct  = corpusImpactPct;
      }
    })
  };

  /// Create a what-if scenario with custom yield assumptions for a single waqf.
  /// Overrides defaults with caller-supplied assumptions and runs a full forecast.
  public func createWhatIfScenario(
    whatIfStore       : WhatIfStore,
    configStore       : ConfigStore,
    waqfs             : [WaqfTypes.Waqf],
    waqfId            : Text,
    name              : Text,
    customAssumptions : [YFTypes.InstrumentYieldAssumption],
    now               : Common.Timestamp
  ) : YFTypes.WhatIfScenario {
    let waqf = switch (waqfs.find(func(w : WaqfTypes.Waqf) : Bool { w.id.toText() == waqfId })) {
      case null { Runtime.trap("Waqf not found") };
      case (?w) w;
    };

    // Merge base assumptions with custom overrides
    let baseAssumptions : [YFTypes.InstrumentYieldAssumption] = switch (configStore.config) {
      case null [];
      case (?cfg) cfg.assumptions;
    };

    // Build merged: custom overrides take precedence
    let mergedAssumptions = baseAssumptions.map(func(a : YFTypes.InstrumentYieldAssumption) : YFTypes.InstrumentYieldAssumption {
      switch (customAssumptions.find(func(c : YFTypes.InstrumentYieldAssumption) : Bool { c.instrumentType == a.instrumentType })) {
        case (?custom) custom;
        case null a;
      }
    });

    // Include any custom assumptions not present in base
    let extraAssumptions = customAssumptions.filter(func(c : YFTypes.InstrumentYieldAssumption) : Bool {
      baseAssumptions.find(func(a : YFTypes.InstrumentYieldAssumption) : Bool { a.instrumentType == c.instrumentType }) == null
    });

    let allAssumptions = mergedAssumptions.concat(extraAssumptions);

    // Compute forecast using custom assumptions
    let conservativePct = blendedRateForScenarioCustom(waqf.portfolio, allAssumptions, #Conservative);
    let moderatePct     = blendedRateForScenarioCustom(waqf.portfolio, allAssumptions, #Moderate);
    let aggressivePct   = blendedRateForScenarioCustom(waqf.portfolio, allAssumptions, #Aggressive);

    let dataPoints = Array.tabulate(
      horizonYears,
      func(i) {
        let year = i + 1;
        {
          year              = year;
          conservativeYield = yieldNat(waqf.corpusAmount, conservativePct, year);
          moderateYield     = yieldNat(waqf.corpusAmount, moderatePct,     year);
          aggressiveYield   = yieldNat(waqf.corpusAmount, aggressivePct,   year);
          corpusValue       = waqf.corpusAmount;
        }
      }
    );

    let forecast : YFTypes.WaqfYieldForecast = {
      waqfId                = waqf.id;
      waqfName              = waqf.name;
      horizonYears          = horizonYears;
      dataPoints            = dataPoints;
      generatedAt           = now;
      conservativeAnnualPct = conservativePct;
      moderateAnnualPct     = moderatePct;
      aggressiveAnnualPct   = aggressivePct;
    };

    // Generate unique id from waqfId + timestamp
    let scenarioId = waqfId # "-whatif-" # now.toText();

    let scenario : YFTypes.WhatIfScenario = {
      id                = scenarioId;
      name              = name;
      waqfId            = waqfId;
      customAssumptions = customAssumptions;
      createdAt         = now;
      forecast          = forecast;
    };

    whatIfStore.add(scenarioId, scenario);
    scenario
  };

  /// List all what-if scenarios for a given waqf.
  public func listWhatIfScenarios(
    whatIfStore : WhatIfStore,
    waqfId      : Text
  ) : [YFTypes.WhatIfScenario] {
    let results = List.empty<YFTypes.WhatIfScenario>();
    for ((_, scenario) in whatIfStore.entries()) {
      if (scenario.waqfId == waqfId) {
        results.add(scenario);
      };
    };
    results.toArray()
  };

  /// Delete a what-if scenario by id.
  public func deleteWhatIfScenario(
    whatIfStore : WhatIfStore,
    scenarioId  : Text
  ) : () {
    whatIfStore.remove(scenarioId);
  };

  /// Compute corpus preservation metrics for each scenario.
  /// One CorpusPreservationMetric per scenario (Conservative/Moderate/Aggressive).
  public func computeCorpusPreservationMetrics(
    fStore  : ForecastStore,
    waqfId  : Common.EntityId
  ) : [YFTypes.CorpusPreservationMetric] {
    let forecast = switch (fStore.forecasts.find(func(f : YFTypes.WaqfYieldForecast) : Bool { f.waqfId == waqfId })) {
      case null { return [] };
      case (?f) f;
    };

    if (forecast.dataPoints.size() == 0) { return [] };

    let initialCorpus = forecast.dataPoints[0].corpusValue.toFloat();

    let scenarios : [YFTypes.YieldScenario] = [#Conservative, #Moderate, #Aggressive];

    scenarios.map(func(scenario : YFTypes.YieldScenario) : YFTypes.CorpusPreservationMetric {
      var minVal : Float = initialCorpus;
      var maxVal : Float = initialCorpus;
      var yearsAboveInitial : Nat = 0;
      let totalYears = forecast.dataPoints.size();

      for (dp in forecast.dataPoints.vals()) {
        let yearlyYield : Float = switch (scenario) {
          case (#Conservative) dp.conservativeYield.toFloat();
          case (#Moderate)     dp.moderateYield.toFloat();
          case (#Aggressive)   dp.aggressiveYield.toFloat();
        };
        // Corpus value stays constant (capital preservation model), yield is separate
        let corpusWithYield = initialCorpus + yearlyYield;
        if (corpusWithYield < minVal) { minVal := corpusWithYield };
        if (corpusWithYield > maxVal) { maxVal := corpusWithYield };
        if (corpusWithYield >= initialCorpus) { yearsAboveInitial += 1 };
      };

      let erosionRiskPct = if (initialCorpus == 0.0) 0.0 else {
        let drop = initialCorpus - minVal;
        if (drop <= 0.0) 0.0 else (drop / initialCorpus) * 100.0
      };

      let preservationProbPct = if (totalYears == 0) 100.0 else {
        (yearsAboveInitial.toFloat() / totalYears.toFloat()) * 100.0
      };

      {
        scenario                   = scenario;
        minCorpus                  = minVal;
        maxCorpus                  = maxVal;
        initialCorpus              = initialCorpus;
        erosionRiskPct             = erosionRiskPct;
        preservationProbabilityPct = preservationProbPct;
      }
    })
  };

  /// Compute per-instrument annual yield breakdown over the full horizon.
  /// One InstrumentBreakdown per instrument present in the waqf portfolio.
  public func computeInstrumentBreakdown(
    _fStore     : ForecastStore,
    configStore : ConfigStore,
    waqfs       : [WaqfTypes.Waqf],
    waqfId      : Common.EntityId
  ) : [YFTypes.InstrumentBreakdown] {
    let waqf = switch (waqfs.find(func(w : WaqfTypes.Waqf) : Bool { w.id == waqfId })) {
      case null { return [] };
      case (?w) w;
    };

    if (waqf.portfolio.size() == 0) { return [] };

    let assumptions : [YFTypes.InstrumentYieldAssumption] = switch (configStore.config) {
      case null [];
      case (?cfg) cfg.assumptions;
    };

    var totalInvested : Float = 0.0;
    for (e in waqf.portfolio.vals()) {
      totalInvested += e.amountInvested.toFloat();
    };

    if (totalInvested == 0.0) { return [] };

    // Compute total portfolio yield for percentage calculation (using moderate scenario)
    let portfolioModRate = blendedRateForScenario(waqf.portfolio, assumptions, #Moderate);
    let totalPortfolioAnnualYield = waqf.corpusAmount.toFloat() * (portfolioModRate / 100.0);

    waqf.portfolio.map(func(entry : WaqfTypes.InvestmentEntry) : YFTypes.InstrumentBreakdown {
      let weight = entry.amountInvested.toFloat() / totalInvested;
      let adminRate = adminModerateRate(assumptions, entry.instrumentType);
      let historicalRate : Float = if (entry.amountInvested == 0) 0.0 else {
        (entry.yieldAccrued.toFloat() / entry.amountInvested.toFloat()) * 100.0
      };
      let blendedRate = (0.6 * historicalRate) + (0.4 * adminRate);
      let instrumentRate = blendedRate; // moderate (1x multiplier)

      // Annual yield contribution = corpus * weight * rate/100
      let annualContrib = waqf.corpusAmount.toFloat() * weight * (instrumentRate / 100.0);

      let annualContributions = Array.tabulate(
        horizonYears,
        func(_i : Nat) : Float { annualContrib }
      );

      let cumulativeYield = annualContrib * horizonYears.toFloat();
      let pctOfTotal = if (totalPortfolioAnnualYield == 0.0) 0.0 else {
        (annualContrib / totalPortfolioAnnualYield) * 100.0
      };

      {
        instrument          = entry.instrumentType;
        annualContributions = annualContributions;
        cumulativeYield     = cumulativeYield;
        pctOfTotalYield     = pctOfTotal;
      }
    })
  };

  /// Generate historical vs projected comparison from waqf creation date.
  /// Simulates "actuals" using a random-walk variation around the moderate forecast.
  public func getHistoricalForecastComparison(
    fStore  : ForecastStore,
    waqfs   : [WaqfTypes.Waqf],
    waqfId  : Common.EntityId
  ) : [YFTypes.HistoricalDataPoint] {
    let waqf = switch (waqfs.find(func(w : WaqfTypes.Waqf) : Bool { w.id == waqfId })) {
      case null { return [] };
      case (?w) w;
    };

    let forecast = switch (fStore.forecasts.find(func(f : YFTypes.WaqfYieldForecast) : Bool { f.waqfId == waqfId })) {
      case null { return [] };
      case (?f) f;
    };

    // Calculate elapsed years since waqf creation
    // Time is in nanoseconds; 1 year ≈ 365.25 * 24 * 3600 * 1_000_000_000 ns
    let nsPerYear : Int = 31_557_600_000_000_000;
    let elapsedNs : Int = waqf.createdAt; // treat creation timestamp as offset
    let elapsedYears : Nat = if (elapsedNs <= 0) 1 else {
      let y = elapsedNs / nsPerYear;
      if (y == 0) 1 else y.toNat()
    };

    // Cap at available forecast data points
    let yearsToShow = if (elapsedYears > forecast.dataPoints.size()) forecast.dataPoints.size() else elapsedYears;

    // Generate historical data points with ±5-10% noise around moderate forecast
    // Use deterministic pseudo-noise based on year index to keep it stable
    Array.tabulate<YFTypes.HistoricalDataPoint>(
      yearsToShow,
      func(i) {
        let dp = forecast.dataPoints[i];
        let forecastedYield = dp.moderateYield.toFloat();

        // Deterministic noise: alternating +5%, -7%, +3%, -9%, +6%, -5%, +8%, -3%, +10%, -6%
        let noiseFactors : [Float] = [1.05, 0.93, 1.03, 0.91, 1.06, 0.95, 1.08, 0.97, 1.10, 0.94];
        let noiseFactor = noiseFactors[i % noiseFactors.size()];
        let actualYield = forecastedYield * noiseFactor;

        let variancePct = if (forecastedYield == 0.0) 0.0 else {
          ((actualYield - forecastedYield) / forecastedYield) * 100.0
        };

        {
          year            = i + 1;
          actualYield     = actualYield;
          forecastedYield = forecastedYield;
          variancePct     = variancePct;
        }
      }
    )
  };

  /// Compute the minimum yield needed to cover operational costs + beneficiary distributions.
  public func computeBreakevenYield(
    fStore             : ForecastStore,
    waqfId             : Common.EntityId,
    operationalCost    : Float,
    beneficiaryDist    : Float
  ) : YFTypes.BreakevenResult {
    let forecast = switch (fStore.forecasts.find(func(f : YFTypes.WaqfYieldForecast) : Bool { f.waqfId == waqfId })) {
      case null {
        // Return zero-filled result if no forecast available
        return {
          annualOperationalCost  = operationalCost;
          annualBeneficiaryDist  = beneficiaryDist;
          breakevenYieldPct      = 0.0;
          gapToConservativePct   = 0.0;
          gapToModeratePct       = 0.0;
          gapToAggressivePct     = 0.0;
          shortfallAmount        = 0.0;
        }
      };
      case (?f) f;
    };

    // Get corpus value (year 1 data point)
    let corpusValue : Float = if (forecast.dataPoints.size() > 0) {
      forecast.dataPoints[0].corpusValue.toFloat()
    } else { 0.0 };

    // Breakeven yield % = (operationalCost + beneficiaryDist) / corpusValue * 100
    let breakevenPct = if (corpusValue == 0.0) 0.0 else {
      ((operationalCost + beneficiaryDist) / corpusValue) * 100.0
    };

    let consPct  = forecast.conservativeAnnualPct;
    let modPct   = forecast.moderateAnnualPct;
    let aggPct   = forecast.aggressiveAnnualPct;

    let gapToCons = consPct - breakevenPct;
    let gapToMod  = modPct  - breakevenPct;
    let gapToAgg  = aggPct  - breakevenPct;

    // Shortfall: if conservative < breakeven, corpus * (breakeven - conservative) / 100
    let shortfall = if (consPct < breakevenPct and corpusValue > 0.0) {
      corpusValue * ((breakevenPct - consPct) / 100.0)
    } else { 0.0 };

    {
      annualOperationalCost  = operationalCost;
      annualBeneficiaryDist  = beneficiaryDist;
      breakevenYieldPct      = breakevenPct;
      gapToConservativePct   = gapToCons;
      gapToModeratePct       = gapToMod;
      gapToAggressivePct     = gapToAgg;
      shortfallAmount        = shortfall;
    }
  };
};
