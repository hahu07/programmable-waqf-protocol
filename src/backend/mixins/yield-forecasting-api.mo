import Common "../types/common";
import YFTypes "../types/yield-forecasting";
import YFLib "../lib/yield-forecasting";
import WaqfTypes "../types/waqf";
import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

mixin (
  yieldConfigStore    : YFLib.ConfigStore,
  yieldForecastStore  : YFLib.ForecastStore,
  yieldAggStore       : YFLib.AggregateStore,
  yieldWhatIfStore    : YFLib.WhatIfStore,
  waqfs               : List.List<WaqfTypes.Waqf>
) {

  /// Admin-only. Set per-instrument yield assumptions for all three scenarios.
  public shared ({ caller }) func setYieldAssumptions(
    assumptions : [YFTypes.InstrumentYieldAssumption]
  ) : async { #ok : (); #err : Text } {
    if (caller.isAnonymous()) {
      return #err("Anonymous callers cannot set yield assumptions");
    };
    YFLib.setAssumptions(yieldConfigStore, caller, Time.now(), assumptions)
  };

  /// Public query. Returns the current yield assumption config, if set.
  public query func getYieldAssumptions() : async ?YFTypes.YieldAssumptionConfig {
    YFLib.getAssumptions(yieldConfigStore)
  };

  /// Public query. Returns the cached yield forecast for a specific waqf.
  public query func getWaqfForecast(
    waqfId : Common.EntityId
  ) : async ?YFTypes.WaqfYieldForecast {
    YFLib.getWaqfForecast(yieldForecastStore, waqfId)
  };

  /// Public query. Returns the cached aggregate forecast across all active waqfs.
  public query func getAggregateForecast() : async ?YFTypes.AggregateForecast {
    YFLib.getAggregateForecast(yieldAggStore)
  };

  /// Admin-only. Recomputes all forecasts and returns the count of waqfs recalculated.
  public shared ({ caller = _caller }) func recalculateForecasts() : async { #ok : Nat; #err : Text } {
    YFLib.recalculate(
      yieldConfigStore,
      yieldForecastStore,
      yieldAggStore,
      waqfs.toArray(),
      Time.now()
    )
  };

  // ── Advanced Forecasting Endpoints ─────────────────────────────────────────

  /// Public query. Returns sensitivity analysis for a specific waqf and instrument.
  /// Varies instrument yield ±10% in 2% steps and shows 10-year corpus impact per step.
  public query func getSensitivityAnalysis(
    waqfId     : Common.EntityId,
    instrument : WaqfTypes.InstrumentType
  ) : async [YFTypes.SensitivityResult] {
    YFLib.computeSensitivityAnalysis(
      yieldForecastStore,
      yieldConfigStore,
      waqfs.toArray(),
      waqfId,
      instrument
    )
  };

  /// Authenticated. Creates a what-if scenario with custom yield assumptions for a waqf.
  /// Returns the new scenario including its computed forecast.
  public shared ({ caller }) func createWhatIfScenario(
    waqfId            : Text,
    name              : Text,
    customAssumptions : [YFTypes.InstrumentYieldAssumption]
  ) : async YFTypes.WhatIfScenario {
    if (caller.isAnonymous()) {
      Runtime.trap("Anonymous callers cannot create what-if scenarios");
    };
    YFLib.createWhatIfScenario(
      yieldWhatIfStore,
      yieldConfigStore,
      waqfs.toArray(),
      waqfId,
      name,
      customAssumptions,
      Time.now()
    )
  };

  /// Public query. Lists all what-if scenarios for a specific waqf.
  public query func listWhatIfScenarios(
    waqfId : Text
  ) : async [YFTypes.WhatIfScenario] {
    YFLib.listWhatIfScenarios(yieldWhatIfStore, waqfId)
  };

  /// Authenticated. Deletes a what-if scenario by id.
  public shared ({ caller }) func deleteWhatIfScenario(
    scenarioId : Text
  ) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Anonymous callers cannot delete what-if scenarios");
    };
    YFLib.deleteWhatIfScenario(yieldWhatIfStore, scenarioId)
  };

  /// Public query. Returns corpus preservation metrics for each scenario for a waqf.
  public query func getCorpusPreservationMetrics(
    waqfId : Common.EntityId
  ) : async [YFTypes.CorpusPreservationMetric] {
    YFLib.computeCorpusPreservationMetrics(yieldForecastStore, waqfId)
  };

  /// Public query. Returns per-instrument annual yield breakdown for a waqf.
  public query func getInstrumentBreakdown(
    waqfId : Common.EntityId
  ) : async [YFTypes.InstrumentBreakdown] {
    YFLib.computeInstrumentBreakdown(
      yieldForecastStore,
      yieldConfigStore,
      waqfs.toArray(),
      waqfId
    )
  };

  /// Public query. Returns historical vs projected yield comparison for a waqf.
  public query func getHistoricalForecastComparison(
    waqfId : Common.EntityId
  ) : async [YFTypes.HistoricalDataPoint] {
    YFLib.getHistoricalForecastComparison(yieldForecastStore, waqfs.toArray(), waqfId)
  };

  /// Public query. Calculates the minimum yield needed to cover costs and distributions.
  public query func calculateBreakevenYield(
    waqfId             : Common.EntityId,
    operationalCost    : Float,
    beneficiaryDist    : Float
  ) : async YFTypes.BreakevenResult {
    YFLib.computeBreakevenYield(yieldForecastStore, waqfId, operationalCost, beneficiaryDist)
  };
};
