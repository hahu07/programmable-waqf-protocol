import { c as createActor } from "./index-NLdnOD_h.js";
import { b as useQuery, u as useActor } from "./x-BokeXKHc.js";
function useBackend() {
  return useActor(createActor);
}
function useAuditLog() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["audit", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAuditLog();
    },
    enabled: !!actor && !isFetching
  });
}
function useRecentAuditEntries(n = 10) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["audit", "recent", n],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAuditEntries(BigInt(n));
    },
    enabled: !!actor && !isFetching
  });
}
export {
  useAuditLog as a,
  useRecentAuditEntries as u
};
