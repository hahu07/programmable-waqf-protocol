import { l as useQueryClient, c as createActor } from "./index-NLdnOD_h.js";
import { b as useQuery, u as useActor } from "./x-BokeXKHc.js";
import { u as useMutation } from "./useMutation-Cu0zlA2H.js";
function useBackend() {
  return useActor(createActor);
}
function useAllCauses() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["causes", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllCauses();
    },
    enabled: !!actor && !isFetching
  });
}
function usePendingCauses() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["causes", "pending"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPendingCauses();
    },
    enabled: !!actor && !isFetching
  });
}
function useCreateCause() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Not connected");
      return actor.createCause(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["causes"] });
    }
  });
}
function useSubmitCause() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitCauseForReview(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["causes"] });
    }
  });
}
function useApproveCause() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, notes }) => {
      if (!actor) throw new Error("Not connected");
      return actor.approveCause(id, notes);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["causes"] });
      qc.invalidateQueries({ queryKey: ["audit"] });
      qc.invalidateQueries({ queryKey: ["pendingApprovals"] });
    }
  });
}
function useRejectCause() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, notes }) => {
      if (!actor) throw new Error("Not connected");
      return actor.rejectCause(id, notes);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["causes"] });
      qc.invalidateQueries({ queryKey: ["audit"] });
      qc.invalidateQueries({ queryKey: ["pendingApprovals"] });
    }
  });
}
export {
  usePendingCauses as a,
  useSubmitCause as b,
  useCreateCause as c,
  useApproveCause as d,
  useRejectCause as e,
  useAllCauses as u
};
