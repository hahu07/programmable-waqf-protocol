import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";

function useBackend() {
  return useActor(createActor);
}

export function useAuditLog() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["audit", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAuditLog();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRecentAuditEntries(n = 10) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["audit", "recent", n],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAuditEntries(BigInt(n));
    },
    enabled: !!actor && !isFetching,
  });
}
