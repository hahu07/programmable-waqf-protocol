import { l as useQueryClient, c as createActor } from "./index-NLdnOD_h.js";
import { b as useQuery, u as useActor } from "./x-BokeXKHc.js";
import { u as useMutation } from "./useMutation-Cu0zlA2H.js";
function useBackend() {
  return useActor(createActor);
}
function useMyDisbursements() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["disbursements", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMyDisbursements();
    },
    enabled: !!actor && !isFetching
  });
}
function useDisbursementsByWaqf(waqfId) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["disbursements", "waqf", waqfId == null ? void 0 : waqfId.toString()],
    queryFn: async () => {
      if (!actor || waqfId === null) return [];
      return actor.listDisbursementsByWaqf(waqfId);
    },
    enabled: !!actor && !isFetching && waqfId !== null
  });
}
function useCreateDisbursement() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Not connected");
      return actor.createDisbursement(req);
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: ["disbursements"] });
      qc.invalidateQueries({
        queryKey: ["disbursements", "waqf", variables.waqfId.toString()]
      });
    }
  });
}
export {
  useDisbursementsByWaqf as a,
  useMyDisbursements as b,
  useCreateDisbursement as u
};
