import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import {
  SAMPLE_AGGREGATE_FORECAST,
  SAMPLE_BREAKEVEN_RESULT,
  SAMPLE_CORPUS_PRESERVATION,
  SAMPLE_HISTORICAL_COMPARISON,
  SAMPLE_INSTRUMENT_BREAKDOWN,
  SAMPLE_SENSITIVITY,
  SAMPLE_WAQF_FORECASTS,
  SAMPLE_WHAT_IF_SCENARIOS,
  SAMPLE_YIELD_ASSUMPTIONS,
} from "../lib/forecastSampleData";
import type {
  AggregateForecast,
  BreakevenResult,
  CorpusPreservationMetric,
  EntityId,
  HistoricalDataPoint,
  InstrumentBreakdown,
  InstrumentYieldAssumption,
  SensitivityResult,
  WaqfYieldForecast,
  WhatIfScenario,
  YieldAssumptionConfig,
} from "../types";
import { InstrumentType } from "../types";

function useBackend() {
  return useActor(createActor);
}

// ─── Core forecast queries ────────────────────────────────────────────────────

export function useWaqfForecast(waqfId: EntityId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery<WaqfYieldForecast | null>({
    queryKey: ["waqfForecast", waqfId?.toString()],
    queryFn: async () => {
      if (!actor || waqfId === null) {
        return (
          SAMPLE_WAQF_FORECASTS.find((f) => f.waqfId === waqfId) ??
          SAMPLE_WAQF_FORECASTS[0] ??
          null
        );
      }
      try {
        const result = await actor.getWaqfForecast(waqfId);
        return (
          result ??
          SAMPLE_WAQF_FORECASTS.find((f) => f.waqfId === waqfId) ??
          SAMPLE_WAQF_FORECASTS[0] ??
          null
        );
      } catch {
        return (
          SAMPLE_WAQF_FORECASTS.find((f) => f.waqfId === waqfId) ??
          SAMPLE_WAQF_FORECASTS[0] ??
          null
        );
      }
    },
    enabled: !isFetching,
  });
}

export function useAggregateForecast() {
  const { actor, isFetching } = useBackend();
  return useQuery<AggregateForecast>({
    queryKey: ["aggregateForecast"],
    queryFn: async () => {
      if (!actor) return SAMPLE_AGGREGATE_FORECAST;
      try {
        return (
          (await actor.getAggregateForecast()) ?? SAMPLE_AGGREGATE_FORECAST
        );
      } catch {
        return SAMPLE_AGGREGATE_FORECAST;
      }
    },
    enabled: !isFetching,
  });
}

export function useYieldAssumptions() {
  const { actor, isFetching } = useBackend();
  return useQuery<YieldAssumptionConfig>({
    queryKey: ["yieldAssumptions"],
    queryFn: async () => {
      if (!actor) return SAMPLE_YIELD_ASSUMPTIONS;
      try {
        return (await actor.getYieldAssumptions()) ?? SAMPLE_YIELD_ASSUMPTIONS;
      } catch {
        return SAMPLE_YIELD_ASSUMPTIONS;
      }
    },
    enabled: !isFetching,
  });
}

// ─── Mutation hooks ───────────────────────────────────────────────────────────

export function useSetYieldAssumptions() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (assumptions: InstrumentYieldAssumption[]) => {
      if (!actor) throw new Error("Not connected");
      return actor.setYieldAssumptions(assumptions);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["yieldAssumptions"] });
      qc.invalidateQueries({ queryKey: ["aggregateForecast"] });
      qc.invalidateQueries({ queryKey: ["waqfForecast"] });
    },
  });
}

export function useRecalculateForecasts() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.recalculateForecasts();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["aggregateForecast"] });
      qc.invalidateQueries({ queryKey: ["waqfForecast"] });
    },
  });
}

// ─── Sensitivity Analysis ─────────────────────────────────────────────────────

export function useGetSensitivityAnalysis(
  waqfId: EntityId | null,
  instrument: InstrumentType = InstrumentType.Sukuk,
) {
  const { actor, isFetching } = useBackend();
  return useQuery<SensitivityResult[]>({
    queryKey: ["sensitivityAnalysis", waqfId?.toString(), instrument],
    queryFn: async () => {
      if (!actor || waqfId === null) {
        return SAMPLE_SENSITIVITY.filter((s) => s.instrument === instrument);
      }
      try {
        const result = await actor.getSensitivityAnalysis(waqfId, instrument);
        return result.length > 0
          ? result
          : SAMPLE_SENSITIVITY.filter((s) => s.instrument === instrument);
      } catch {
        return SAMPLE_SENSITIVITY.filter((s) => s.instrument === instrument);
      }
    },
    enabled: !isFetching,
  });
}

// ─── What-If Scenarios ────────────────────────────────────────────────────────

export function useListWhatIfScenarios(waqfId: string | null) {
  const { actor, isFetching } = useBackend();
  return useQuery<WhatIfScenario[]>({
    queryKey: ["whatIfScenarios", waqfId],
    queryFn: async () => {
      if (!actor || !waqfId)
        return SAMPLE_WHAT_IF_SCENARIOS.filter(
          (s) => s.waqfId === (waqfId ?? "1"),
        );
      try {
        const result = await actor.listWhatIfScenarios(waqfId);
        return result.length > 0
          ? result
          : SAMPLE_WHAT_IF_SCENARIOS.filter((s) => s.waqfId === waqfId);
      } catch {
        return SAMPLE_WHAT_IF_SCENARIOS.filter((s) => s.waqfId === waqfId);
      }
    },
    enabled: !isFetching,
  });
}

export function useCreateWhatIfScenario() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      waqfId,
      name,
      customAssumptions,
    }: {
      waqfId: string;
      name: string;
      customAssumptions: InstrumentYieldAssumption[];
    }): Promise<WhatIfScenario> => {
      if (!actor) {
        // Return a mock scenario when not connected
        const forecast = SAMPLE_WAQF_FORECASTS[0]!;
        return {
          id: `local-${Date.now()}`,
          waqfId,
          name,
          customAssumptions,
          createdAt: BigInt(Date.now()) * BigInt(1_000_000),
          forecast,
        };
      }
      return actor.createWhatIfScenario(waqfId, name, customAssumptions);
    },
    onSuccess: (_, { waqfId }) => {
      qc.invalidateQueries({ queryKey: ["whatIfScenarios", waqfId] });
    },
  });
}

export function useDeleteWhatIfScenario() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (scenarioId: string) => {
      if (!actor) return;
      return actor.deleteWhatIfScenario(scenarioId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["whatIfScenarios"] });
    },
  });
}

// ─── Corpus Preservation ──────────────────────────────────────────────────────

export function useGetCorpusPreservationMetrics(waqfId: EntityId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery<CorpusPreservationMetric[]>({
    queryKey: ["corpusPreservation", waqfId?.toString()],
    queryFn: async () => {
      if (!actor || waqfId === null) return SAMPLE_CORPUS_PRESERVATION;
      try {
        const result = await actor.getCorpusPreservationMetrics(waqfId);
        return result.length > 0 ? result : SAMPLE_CORPUS_PRESERVATION;
      } catch {
        return SAMPLE_CORPUS_PRESERVATION;
      }
    },
    enabled: !isFetching,
  });
}

// ─── Instrument Breakdown ─────────────────────────────────────────────────────

export function useGetInstrumentBreakdown(waqfId: EntityId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery<InstrumentBreakdown[]>({
    queryKey: ["instrumentBreakdown", waqfId?.toString()],
    queryFn: async () => {
      if (!actor || waqfId === null) return SAMPLE_INSTRUMENT_BREAKDOWN;
      try {
        const result = await actor.getInstrumentBreakdown(waqfId);
        return result.length > 0 ? result : SAMPLE_INSTRUMENT_BREAKDOWN;
      } catch {
        return SAMPLE_INSTRUMENT_BREAKDOWN;
      }
    },
    enabled: !isFetching,
  });
}

// ─── Historical vs Projected ──────────────────────────────────────────────────

export function useGetHistoricalForecastComparison(waqfId: EntityId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery<HistoricalDataPoint[]>({
    queryKey: ["historicalComparison", waqfId?.toString()],
    queryFn: async () => {
      if (!actor || waqfId === null) return SAMPLE_HISTORICAL_COMPARISON;
      try {
        const result = await actor.getHistoricalForecastComparison(waqfId);
        return result.length > 0 ? result : SAMPLE_HISTORICAL_COMPARISON;
      } catch {
        return SAMPLE_HISTORICAL_COMPARISON;
      }
    },
    enabled: !isFetching,
  });
}

// ─── Breakeven Analysis ───────────────────────────────────────────────────────

export function useCalculateBreakevenYield(
  waqfId: EntityId | null,
  operationalCost: number,
  beneficiaryDist: number,
  enabled = false,
) {
  const { actor, isFetching } = useBackend();
  return useQuery<BreakevenResult>({
    queryKey: [
      "breakevenYield",
      waqfId?.toString(),
      operationalCost,
      beneficiaryDist,
    ],
    queryFn: async () => {
      if (!actor || waqfId === null) return SAMPLE_BREAKEVEN_RESULT;
      try {
        return await actor.calculateBreakevenYield(
          waqfId,
          operationalCost,
          beneficiaryDist,
        );
      } catch {
        return SAMPLE_BREAKEVEN_RESULT;
      }
    },
    enabled: !isFetching && enabled,
  });
}
