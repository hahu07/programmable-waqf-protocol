import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  Appeal,
  Claim,
  CreateAppealRequest,
  Currency,
  EntityId,
  ReviewClaimRequest,
} from "../types";
import { ClaimStatus } from "../types";

/**
 * Single source of truth for appeal eligibility.
 * Eligible: Rejected claims OR Approved claims where disbursement was never released.
 */
export function isEligibleForAppeal(claim: Claim): boolean {
  return (
    claim.status === ClaimStatus.Rejected ||
    (claim.status === ClaimStatus.Approved && !claim.disbursementId)
  );
}

function useBackend() {
  return useActor(createActor);
}

/**
 * List all claims for the currently authenticated beneficiary.
 */
export function useMyClaimsQuery() {
  const { actor, isFetching } = useBackend();
  return useQuery<Claim[]>({
    queryKey: ["claims", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listClaims(null, null, null);
    },
    enabled: !!actor && !isFetching,
  });
}

/**
 * List claims with optional filters (Admin / Shariah use).
 */
export function useListClaims(
  filterStatus: ClaimStatus | null = null,
  filterWaqfId: EntityId | null = null,
) {
  const { actor, isFetching } = useBackend();
  return useQuery<Claim[]>({
    queryKey: ["claims", filterStatus, filterWaqfId?.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listClaims(null, filterWaqfId, filterStatus);
    },
    enabled: !!actor && !isFetching,
  });
}

/**
 * Fetch a single claim by ID.
 */
export function useGetClaim(claimId: EntityId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery<Claim | null>({
    queryKey: ["claim", claimId?.toString()],
    queryFn: async () => {
      if (!actor || claimId === null) return null;
      return actor.getClaim(claimId);
    },
    enabled: !!actor && !isFetching && claimId !== null,
  });
}

/**
 * Create a new disbursement claim.
 */
export function useCreateClaim() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (params: {
      waqfId: EntityId;
      amount: bigint;
      currency: Currency;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.createClaim(params.waqfId, params.amount, params.currency);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["claims"] });
    },
  });
}

/**
 * Admin or Shariah Board: review a claim (approve / reject).
 */
export function useReviewClaim() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: ReviewClaimRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.reviewClaim(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["claims"] });
    },
  });
}

/**
 * Beneficiary: submit a new appeal for a rejected / delayed claim.
 */
export function useCreateAppeal() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateAppealRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.createAppeal(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["appeals"] });
      qc.invalidateQueries({ queryKey: ["claims"] });
    },
  });
}

/**
 * List appeals for the current user (or filtered).
 */
export function useMyAppealsQuery() {
  const { actor, isFetching } = useBackend();
  return useQuery<Appeal[]>({
    queryKey: ["appeals", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAppeals(null, null, null);
    },
    enabled: !!actor && !isFetching,
  });
}
