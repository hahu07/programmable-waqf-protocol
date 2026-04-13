import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Contribution, ContributionWithDonor } from "../types";

function useBackend() {
  return useActor(createActor);
}

export interface ContributionWithWaqfName extends Contribution {
  waqfName: string;
}

export function usePendingBankTransfers() {
  const { actor, isFetching } = useBackend();
  return useQuery<ContributionWithDonor[]>({
    queryKey: ["payments", "pending-bank-transfers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPendingBankTransfers() as unknown as Promise<
        ContributionWithDonor[]
      >;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useApprovePayment() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (contributionId: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.approveContributionPayment(contributionId);
    },
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ["payments", "pending-bank-transfers"],
      });
      qc.invalidateQueries({ queryKey: ["contributions"] });
      qc.invalidateQueries({ queryKey: ["audit"] });
    },
  });
}

export function useDonorContributionHistory(donorPrincipal: string | null) {
  const { actor, isFetching } = useBackend();
  return useQuery<ContributionWithWaqfName[]>({
    queryKey: ["payments", "donor-history", donorPrincipal],
    queryFn: async () => {
      if (!actor || !donorPrincipal) return [];
      // Fetch all waqfs so we can get waqf names
      const waqfs = await actor.listAllWaqfs();
      // Filter to waqfs owned by this donor, then fetch their contributions
      const donorWaqfs = waqfs.filter(
        (w) => w.donorPrincipal.toText() === donorPrincipal,
      );
      const results = await Promise.all(
        donorWaqfs.map(async (waqf) => {
          const contribs = await actor.listContributions(waqf.id);
          return contribs.map((c) => ({ ...c, waqfName: waqf.name }));
        }),
      );
      const flat = results.flat();
      // Sort by timestamp descending (newest first)
      flat.sort((a, b) => Number(b.timestamp - a.timestamp));
      return flat;
    },
    enabled: !!actor && !isFetching && !!donorPrincipal,
  });
}

export function useRejectPayment() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      contributionId,
      reason,
    }: {
      contributionId: bigint;
      reason: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.rejectContributionPayment(contributionId, reason);
    },
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ["payments", "pending-bank-transfers"],
      });
      qc.invalidateQueries({ queryKey: ["contributions"] });
      qc.invalidateQueries({ queryKey: ["audit"] });
    },
  });
}
