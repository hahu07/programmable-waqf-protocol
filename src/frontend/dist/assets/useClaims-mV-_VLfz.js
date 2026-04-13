import { l as useQueryClient, t as ClaimStatus, c as createActor } from "./index-NLdnOD_h.js";
import { b as useQuery, u as useActor } from "./x-BokeXKHc.js";
import { u as useMutation } from "./useMutation-Cu0zlA2H.js";
function isEligibleForAppeal(claim) {
  return claim.status === ClaimStatus.Rejected || claim.status === ClaimStatus.Approved && !claim.disbursementId;
}
function useBackend() {
  return useActor(createActor);
}
function useMyClaimsQuery() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["claims", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listClaims(null, null, null);
    },
    enabled: !!actor && !isFetching
  });
}
function useListClaims(filterStatus = null, filterWaqfId = null) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["claims", filterStatus, filterWaqfId == null ? void 0 : filterWaqfId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listClaims(null, filterWaqfId, filterStatus);
    },
    enabled: !!actor && !isFetching
  });
}
function useCreateClaim() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (params) => {
      if (!actor) throw new Error("Not connected");
      return actor.createClaim(params.waqfId, params.amount, params.currency);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["claims"] });
    }
  });
}
function useReviewClaim() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Not connected");
      return actor.reviewClaim(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["claims"] });
    }
  });
}
function useCreateAppeal() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Not connected");
      return actor.createAppeal(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["appeals"] });
      qc.invalidateQueries({ queryKey: ["claims"] });
    }
  });
}
function useMyAppealsQuery() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["appeals", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAppeals(null, null, null);
    },
    enabled: !!actor && !isFetching
  });
}
export {
  useReviewClaim as a,
  useMyClaimsQuery as b,
  useCreateAppeal as c,
  useCreateClaim as d,
  useMyAppealsQuery as e,
  isEligibleForAppeal as i,
  useListClaims as u
};
