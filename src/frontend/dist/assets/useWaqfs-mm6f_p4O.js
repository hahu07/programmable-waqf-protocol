import { l as useQueryClient, c as createActor } from "./index-NLdnOD_h.js";
import { b as useQuery, u as useActor } from "./x-BokeXKHc.js";
import { u as useMutation } from "./useMutation-Cu0zlA2H.js";
function useBackend() {
  return useActor(createActor);
}
function useMyWaqfs() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["waqfs", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMyWaqfs();
    },
    enabled: !!actor && !isFetching
  });
}
function useAllWaqfs() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["waqfs", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllWaqfs();
    },
    enabled: !!actor && !isFetching
  });
}
function useCreateWaqf() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Not connected");
      return actor.createWaqf(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["waqfs"] });
    }
  });
}
function useActivateWaqf() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitWaqfForApproval(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["waqfs"] });
    }
  });
}
function useSubmitWaqf() {
  return useActivateWaqf();
}
function useApproveWaqf() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, notes }) => {
      if (!actor) throw new Error("Not connected");
      return actor.approveWaqf(id, notes);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["waqfs"] });
      qc.invalidateQueries({ queryKey: ["audit"] });
      qc.invalidateQueries({ queryKey: ["pendingApprovals"] });
    }
  });
}
function useRejectWaqf() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, notes }) => {
      if (!actor) throw new Error("Not connected");
      return actor.rejectWaqf(id, notes);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["waqfs"] });
      qc.invalidateQueries({ queryKey: ["audit"] });
      qc.invalidateQueries({ queryKey: ["pendingApprovals"] });
    }
  });
}
function useContributions(waqfId) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["contributions", waqfId == null ? void 0 : waqfId.toString()],
    queryFn: async () => {
      if (!actor || waqfId === null) return [];
      return actor.listContributions(waqfId);
    },
    enabled: !!actor && !isFetching && waqfId !== null
  });
}
function useMyContributions() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["contributions", "mine"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMyContributions();
    },
    enabled: !!actor && !isFetching
  });
}
function useAddContribution() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Not connected");
      return actor.addContribution(req);
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({
        queryKey: ["contributions", variables.waqfId.toString()]
      });
      qc.invalidateQueries({ queryKey: ["contributions", "mine"] });
      qc.invalidateQueries({ queryKey: ["waqfs"] });
    }
  });
}
function useUpdateContributionPaymentStatus() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      contributionId,
      status,
      proofUrl
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateContributionPaymentStatus(
        contributionId,
        status,
        proofUrl ?? null
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["contributions"] });
      qc.invalidateQueries({ queryKey: ["waqfs"] });
    }
  });
}
function usePendingApprovals() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["pendingApprovals"],
    queryFn: async () => {
      if (!actor) return { causes: [], waqfs: [] };
      return actor.listPendingApprovals();
    },
    enabled: !!actor && !isFetching
  });
}
export {
  useMyContributions as a,
  useContributions as b,
  useAddContribution as c,
  useCreateWaqf as d,
  useUpdateContributionPaymentStatus as e,
  useSubmitWaqf as f,
  useAllWaqfs as g,
  usePendingApprovals as h,
  useApproveWaqf as i,
  useRejectWaqf as j,
  useMyWaqfs as u
};
