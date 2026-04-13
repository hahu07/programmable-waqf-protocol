import { c as createLucideIcon, b as useQuery } from "./x-BokeXKHc.js";
import { l as useQueryClient } from "./index-NLdnOD_h.js";
import { u as useMutation } from "./useMutation-Cu0zlA2H.js";
import { b as generateSampleSuccessionRules, e as generateSampleSuccessionEvents } from "./sampleData-Dwlfrh5p.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m16 11 2 2 4-4", key: "9rsbq5" }],
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const UserCheck = createLucideIcon("user-check", __iconNode);
function useGetSuccessionRules(waqfId) {
  return useQuery({
    queryKey: ["succession", "rules", waqfId == null ? void 0 : waqfId.toString()],
    queryFn: async () => {
      if (waqfId === null) return null;
      const allRules = generateSampleSuccessionRules();
      return allRules.find((r) => r.waqfId === waqfId) ?? null;
    },
    enabled: waqfId !== null
  });
}
function useListSuccessionEvents(waqfId) {
  return useQuery({
    queryKey: ["succession", "events", waqfId == null ? void 0 : waqfId.toString()],
    queryFn: async () => {
      if (waqfId === null) return [];
      const allEvents = generateSampleSuccessionEvents();
      return allEvents.filter((e) => e.waqfId === waqfId);
    },
    enabled: waqfId !== null
  });
}
function useSetSuccessionRules() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (params) => {
      return {
        waqfId: params.waqfId,
        primaryHeir: params.primaryHeir,
        backupHeir: params.backupHeir,
        lastUpdated: BigInt(Date.now()) * BigInt(1e6),
        lastUpdatedBy: "aaaaa-aa"
      };
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({
        queryKey: ["succession", "rules", variables.waqfId.toString()]
      });
      qc.invalidateQueries({
        queryKey: ["succession", "events", variables.waqfId.toString()]
      });
    }
  });
}
function useConfirmHeirDeceased() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (params) => {
      const rules = generateSampleSuccessionRules().find(
        (r) => r.waqfId === params.waqfId
      );
      if (!rules) throw new Error("No succession rules found");
      const updated = { ...rules };
      if (params.heirRole === "Primary" && updated.primaryHeir) {
        const prevBackup = updated.backupHeir;
        updated.primaryHeir = prevBackup ? { ...prevBackup, status: "Active" } : null;
        updated.backupHeir = null;
      } else if (params.heirRole === "Backup" && updated.backupHeir) {
        updated.backupHeir = { ...updated.backupHeir, status: "Deceased" };
      }
      updated.lastUpdated = BigInt(Date.now()) * BigInt(1e6);
      return updated;
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({
        queryKey: ["succession", "rules", variables.waqfId.toString()]
      });
      qc.invalidateQueries({
        queryKey: ["succession", "events", variables.waqfId.toString()]
      });
    }
  });
}
export {
  UserCheck as U,
  useListSuccessionEvents as a,
  useSetSuccessionRules as b,
  useConfirmHeirDeceased as c,
  useGetSuccessionRules as u
};
