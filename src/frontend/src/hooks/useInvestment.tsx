import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  CreateRebalanceRequest,
  EntityId,
  InstrumentThreshold,
} from "../types";

function useBackend() {
  return useActor(createActor);
}

/**
 * Fetch all rebalance records for a given waqf.
 */
export function useRebalances(waqfId: EntityId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["rebalances", waqfId?.toString()],
    queryFn: async () => {
      if (!actor || waqfId === null) return [];
      return actor.listRebalancesByWaqf(waqfId);
    },
    enabled: !!actor && !isFetching && waqfId !== null,
  });
}

/**
 * Fetch a single rebalance record by ID.
 */
export function useRebalance(id: EntityId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["rebalance", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getRebalance(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

/**
 * Propose a new portfolio rebalance (Admin only).
 */
export function useProposeRebalance() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateRebalanceRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.proposeRebalance(req);
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({
        queryKey: ["rebalances", variables.waqfId.toString()],
      });
      qc.invalidateQueries({ queryKey: ["waqfs"] });
    },
  });
}

/**
 * Approve a proposed rebalance (Admin only).
 */
export function useApproveRebalance() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      notes,
    }: {
      id: EntityId;
      notes: string | null;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.approveRebalance(id, notes);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["rebalances"] });
    },
  });
}

/**
 * Execute an approved rebalance (Admin only).
 */
export function useExecuteRebalance() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: EntityId) => {
      if (!actor) throw new Error("Not connected");
      return actor.executeRebalance(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["rebalances"] });
      qc.invalidateQueries({ queryKey: ["waqfs"] });
    },
  });
}

/**
 * Fetch the global rebalance threshold configuration.
 */
export function useGlobalRebalanceConfig() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["globalRebalanceConfig"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getGlobalRebalanceConfig();
    },
    enabled: !!actor && !isFetching,
  });
}

/**
 * Update the global rebalance threshold configuration (Admin only).
 */
export function useSetGlobalRebalanceConfig() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (thresholds: InstrumentThreshold[]) => {
      if (!actor) throw new Error("Not connected");
      return actor.setGlobalRebalanceConfig(thresholds);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["globalRebalanceConfig"] });
    },
  });
}

/**
 * Run a drift check across all waqf portfolios and auto-propose rebalances.
 */
export function useRunDriftCheck() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.runDriftCheck();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["rebalances"] });
      qc.invalidateQueries({ queryKey: ["triggerHistory"] });
      qc.invalidateQueries({ queryKey: ["waqfs"] });
    },
  });
}

/**
 * Fetch trigger history records, optionally filtered by waqfId.
 */
export function useTriggerHistory(waqfId?: EntityId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["triggerHistory", waqfId?.toString() ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTriggerHistory(waqfId ?? null);
    },
    enabled: !!actor && !isFetching,
  });
}
