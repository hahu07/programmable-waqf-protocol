import { useActor } from "@caffeineai/core-infrastructure";
import type { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  Appeal,
  AppealStatus,
  CreateAppealRequest,
  EntityId,
  ReviewAppealRequest,
} from "../backend";

function useBackend() {
  return useActor(createActor);
}

/**
 * List appeals — filterable by beneficiary principal, claim ID, or status.
 */
export function useListAppeals(
  filterBene: Principal | null = null,
  filterClaim: EntityId | null = null,
  filterStatus: AppealStatus | null = null,
) {
  const { actor, isFetching } = useBackend();
  return useQuery<Appeal[]>({
    queryKey: [
      "appeals",
      filterBene?.toText() ?? null,
      filterClaim?.toString() ?? null,
      filterStatus ?? null,
    ],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAppeals(filterBene, filterClaim, filterStatus);
    },
    enabled: !!actor && !isFetching,
  });
}

/**
 * Fetch a single appeal by ID.
 */
export function useGetAppeal(appealId: EntityId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery<Appeal | null>({
    queryKey: ["appeal", appealId?.toString() ?? null],
    queryFn: async () => {
      if (!actor || appealId === null) return null;
      return actor.getAppeal(appealId);
    },
    enabled: !!actor && !isFetching && appealId !== null,
  });
}

/**
 * Create a new beneficiary appeal.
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
 * Review an appeal (Admin or Shariah Board).
 */
export function useReviewAppeal() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: ReviewAppealRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.reviewAppeal(req);
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: ["appeals"] });
      qc.invalidateQueries({
        queryKey: ["appeal", variables.appealId.toString()],
      });
      qc.invalidateQueries({ queryKey: ["claims"] });
    },
  });
}
