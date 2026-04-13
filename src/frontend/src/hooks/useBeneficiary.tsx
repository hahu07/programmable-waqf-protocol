import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { CreateDisbursementRequest, EntityId } from "../types";

function useBackend() {
  return useActor(createActor);
}

/**
 * Fetch all disbursements for the currently authenticated beneficiary.
 */
export function useMyDisbursements() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["disbursements", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMyDisbursements();
    },
    enabled: !!actor && !isFetching,
  });
}

/**
 * Fetch all disbursements for a specific waqf (Admin use).
 */
export function useDisbursementsByWaqf(waqfId: EntityId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["disbursements", "waqf", waqfId?.toString()],
    queryFn: async () => {
      if (!actor || waqfId === null) return [];
      return actor.listDisbursementsByWaqf(waqfId);
    },
    enabled: !!actor && !isFetching && waqfId !== null,
  });
}

/**
 * Fetch a single disbursement by ID.
 */
export function useDisbursement(id: EntityId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["disbursement", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getDisbursement(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

/**
 * Create a new disbursement (Admin only).
 */
export function useCreateDisbursement() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateDisbursementRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.createDisbursement(req);
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: ["disbursements"] });
      qc.invalidateQueries({
        queryKey: ["disbursements", "waqf", variables.waqfId.toString()],
      });
    },
  });
}

/**
 * Mark a disbursement as completed (Admin only).
 */
export function useCompleteDisbursement() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: EntityId) => {
      if (!actor) throw new Error("Not connected");
      return actor.completeDisbursement(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["disbursements"] });
    },
  });
}
