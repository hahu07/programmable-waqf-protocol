import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { CreateCauseRequest, EntityId } from "../types";

function useBackend() {
  return useActor(createActor);
}

export function useAllCauses() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["causes", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllCauses();
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePendingCauses() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["causes", "pending"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPendingCauses();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCause(id: EntityId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["cause", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getCause(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useCreateCause() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateCauseRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.createCause(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["causes"] });
    },
  });
}

export function useSubmitCause() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: EntityId) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitCauseForReview(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["causes"] });
    },
  });
}

export function useApproveCause() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, notes }: { id: EntityId; notes: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.approveCause(id, notes);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["causes"] });
      qc.invalidateQueries({ queryKey: ["audit"] });
      qc.invalidateQueries({ queryKey: ["pendingApprovals"] });
    },
  });
}

export function useRejectCause() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, notes }: { id: EntityId; notes: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.rejectCause(id, notes);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["causes"] });
      qc.invalidateQueries({ queryKey: ["audit"] });
      qc.invalidateQueries({ queryKey: ["pendingApprovals"] });
    },
  });
}
