import { u as useAuth, l as useQueryClient, c as createActor } from "./index-NLdnOD_h.js";
import { b as useQuery, u as useActor } from "./x-BokeXKHc.js";
import { u as useMutation } from "./useMutation-Cu0zlA2H.js";
function useBackend() {
  return useActor(createActor);
}
function useListDisputes(filterWaqf = null, filterRaisedBy = null, filterStatus = null) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: [
      "disputes",
      (filterWaqf == null ? void 0 : filterWaqf.toString()) ?? null,
      (filterRaisedBy == null ? void 0 : filterRaisedBy.toText()) ?? null,
      filterStatus ?? null
    ],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listDisputes(filterWaqf, filterRaisedBy, filterStatus);
    },
    enabled: !!actor && !isFetching
  });
}
function useMyDisputesQuery() {
  const { principal } = useAuth();
  return useListDisputes(null, principal, null);
}
function useAllDisputesQuery() {
  return useListDisputes(null, null, null);
}
function useCreateDispute() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Not connected");
      return actor.createDispute(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["disputes"] });
    }
  });
}
function useReviewDisputeAdmin() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Not connected");
      return actor.reviewDisputeAdmin(req);
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: ["disputes"] });
      qc.invalidateQueries({
        queryKey: ["dispute", variables.disputeId.toString()]
      });
    }
  });
}
function useReviewDisputeShariah() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Not connected");
      return actor.reviewDisputeShariah(req);
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: ["disputes"] });
      qc.invalidateQueries({
        queryKey: ["dispute", variables.disputeId.toString()]
      });
    }
  });
}
export {
  useCreateDispute as a,
  useAllDisputesQuery as b,
  useReviewDisputeAdmin as c,
  useListDisputes as d,
  useReviewDisputeShariah as e,
  useMyDisputesQuery as u
};
