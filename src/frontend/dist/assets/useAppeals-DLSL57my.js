import { l as useQueryClient, c as createActor } from "./index-NLdnOD_h.js";
import { b as useQuery, u as useActor } from "./x-BokeXKHc.js";
import { u as useMutation } from "./useMutation-Cu0zlA2H.js";
function useBackend() {
  return useActor(createActor);
}
function useListAppeals(filterBene = null, filterClaim = null, filterStatus = null) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: [
      "appeals",
      (filterBene == null ? void 0 : filterBene.toText()) ?? null,
      (filterClaim == null ? void 0 : filterClaim.toString()) ?? null,
      filterStatus ?? null
    ],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAppeals(filterBene, filterClaim, filterStatus);
    },
    enabled: !!actor && !isFetching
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
function useReviewAppeal() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Not connected");
      return actor.reviewAppeal(req);
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: ["appeals"] });
      qc.invalidateQueries({
        queryKey: ["appeal", variables.appealId.toString()]
      });
      qc.invalidateQueries({ queryKey: ["claims"] });
    }
  });
}
export {
  useReviewAppeal as a,
  useCreateAppeal as b,
  useListAppeals as u
};
