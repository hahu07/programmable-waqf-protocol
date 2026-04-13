import { l as useQueryClient, c as createActor } from "./index-NLdnOD_h.js";
import { b as useQuery, u as useActor } from "./x-BokeXKHc.js";
import { u as useMutation } from "./useMutation-Cu0zlA2H.js";
function useBackend() {
  return useActor(createActor);
}
function usePendingBankTransfers() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["payments", "pending-bank-transfers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPendingBankTransfers();
    },
    enabled: !!actor && !isFetching
  });
}
function useApprovePayment() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (contributionId) => {
      if (!actor) throw new Error("Not connected");
      return actor.approveContributionPayment(contributionId);
    },
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ["payments", "pending-bank-transfers"]
      });
      qc.invalidateQueries({ queryKey: ["contributions"] });
      qc.invalidateQueries({ queryKey: ["audit"] });
    }
  });
}
function useDonorContributionHistory(donorPrincipal) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["payments", "donor-history", donorPrincipal],
    queryFn: async () => {
      if (!actor || !donorPrincipal) return [];
      const waqfs = await actor.listAllWaqfs();
      const donorWaqfs = waqfs.filter(
        (w) => w.donorPrincipal.toText() === donorPrincipal
      );
      const results = await Promise.all(
        donorWaqfs.map(async (waqf) => {
          const contribs = await actor.listContributions(waqf.id);
          return contribs.map((c) => ({ ...c, waqfName: waqf.name }));
        })
      );
      const flat = results.flat();
      flat.sort((a, b) => Number(b.timestamp - a.timestamp));
      return flat;
    },
    enabled: !!actor && !isFetching && !!donorPrincipal
  });
}
function useRejectPayment() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      contributionId,
      reason
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.rejectContributionPayment(contributionId, reason);
    },
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ["payments", "pending-bank-transfers"]
      });
      qc.invalidateQueries({ queryKey: ["contributions"] });
      qc.invalidateQueries({ queryKey: ["audit"] });
    }
  });
}
export {
  useApprovePayment as a,
  useRejectPayment as b,
  useDonorContributionHistory as c,
  usePendingBankTransfers as u
};
