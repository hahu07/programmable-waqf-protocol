import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  AddContributionRequest,
  CreateWaqfRequest,
  EntityId,
  PaymentStatus,
} from "../types";

function useBackend() {
  return useActor(createActor);
}

export function useMyWaqfs() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["waqfs", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMyWaqfs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllWaqfs() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["waqfs", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllWaqfs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePendingWaqfs() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["waqfs", "pending"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPendingWaqfs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useWaqf(id: EntityId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["waqf", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getWaqf(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useCreateWaqf() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateWaqfRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.createWaqf(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["waqfs"] });
    },
  });
}

/**
 * Activates a waqf immediately after card payment.
 * Under the hood calls submitWaqfForApproval which now directly transitions
 * the waqf to Active status (no Shariah Board review required).
 */
export function useActivateWaqf() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: EntityId) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitWaqfForApproval(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["waqfs"] });
    },
  });
}

/** @deprecated Use useActivateWaqf instead. Kept for backward compatibility. */
export function useSubmitWaqf() {
  return useActivateWaqf();
}

export function useApproveWaqf() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, notes }: { id: EntityId; notes: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.approveWaqf(id, notes);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["waqfs"] });
      qc.invalidateQueries({ queryKey: ["audit"] });
      qc.invalidateQueries({ queryKey: ["pendingApprovals"] });
    },
  });
}

export function useRejectWaqf() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, notes }: { id: EntityId; notes: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.rejectWaqf(id, notes);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["waqfs"] });
      qc.invalidateQueries({ queryKey: ["audit"] });
      qc.invalidateQueries({ queryKey: ["pendingApprovals"] });
    },
  });
}

export function useContributions(waqfId: EntityId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["contributions", waqfId?.toString()],
    queryFn: async () => {
      if (!actor || waqfId === null) return [];
      return actor.listContributions(waqfId);
    },
    enabled: !!actor && !isFetching && waqfId !== null,
  });
}

export function useMyContributions() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["contributions", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMyContributions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddContribution() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: AddContributionRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.addContribution(req);
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({
        queryKey: ["contributions", variables.waqfId.toString()],
      });
      qc.invalidateQueries({ queryKey: ["contributions", "mine"] });
      qc.invalidateQueries({ queryKey: ["waqfs"] });
    },
  });
}

export function useUpdateContributionPaymentStatus() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      contributionId,
      status,
      proofUrl,
    }: {
      contributionId: EntityId;
      status: PaymentStatus;
      proofUrl?: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateContributionPaymentStatus(
        contributionId,
        status,
        proofUrl ?? null,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["contributions"] });
      qc.invalidateQueries({ queryKey: ["waqfs"] });
    },
  });
}

export function usePendingApprovals() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["pendingApprovals"],
    queryFn: async () => {
      if (!actor) return { causes: [], waqfs: [] };
      return actor.listPendingApprovals();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRebalancesByWaqf(waqfId: EntityId | null) {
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
