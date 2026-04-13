import { useActor } from "@caffeineai/core-infrastructure";
import type { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  CreateDisputeRequest,
  Dispute,
  DisputeStatus,
  EntityId,
  ReviewDisputeRequest,
} from "../backend";
import { useAuth } from "../contexts/AuthContext";

function useBackend() {
  return useActor(createActor);
}

/**
 * List disputes — filterable by waqf ID, raiser principal, or status.
 */
export function useListDisputes(
  filterWaqf: EntityId | null = null,
  filterRaisedBy: Principal | null = null,
  filterStatus: DisputeStatus | null = null,
) {
  const { actor, isFetching } = useBackend();
  return useQuery<Dispute[]>({
    queryKey: [
      "disputes",
      filterWaqf?.toString() ?? null,
      filterRaisedBy?.toText() ?? null,
      filterStatus ?? null,
    ],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listDisputes(filterWaqf, filterRaisedBy, filterStatus);
    },
    enabled: !!actor && !isFetching,
  });
}

/**
 * All disputes raised by the currently signed-in user.
 */
export function useMyDisputesQuery() {
  const { principal } = useAuth();
  return useListDisputes(null, principal, null);
}

/**
 * All disputes (admin / shariah board view — no filter).
 */
export function useAllDisputesQuery() {
  return useListDisputes(null, null, null);
}

/**
 * Fetch a single dispute by ID.
 */
export function useGetDispute(disputeId: EntityId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery<Dispute | null>({
    queryKey: ["dispute", disputeId?.toString() ?? null],
    queryFn: async () => {
      if (!actor || disputeId === null) return null;
      return actor.getDispute(disputeId);
    },
    enabled: !!actor && !isFetching && disputeId !== null,
  });
}

/**
 * Create a new co-donor dispute for a Joint Waqf.
 */
export function useCreateDispute() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateDisputeRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.createDispute(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["disputes"] });
    },
  });
}

/**
 * Admin review of a dispute (Acknowledge / Mediate / Escalate / Close).
 */
export function useReviewDisputeAdmin() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: ReviewDisputeRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.reviewDisputeAdmin(req);
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: ["disputes"] });
      qc.invalidateQueries({
        queryKey: ["dispute", variables.disputeId.toString()],
      });
    },
  });
}

/**
 * Shariah Board review of an escalated dispute (Resolve / Close).
 */
export function useReviewDisputeShariah() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: ReviewDisputeRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.reviewDisputeShariah(req);
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: ["disputes"] });
      qc.invalidateQueries({
        queryKey: ["dispute", variables.disputeId.toString()],
      });
    },
  });
}
