import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  generateSampleSuccessionEvents,
  generateSampleSuccessionRules,
} from "../lib/sampleData";
import type { HeirRole, HeirSlot, SuccessionRules } from "../types";

// Succession hooks use sample data since backend API is not yet reflected in bindings.

export function useGetSuccessionRules(waqfId: bigint | null) {
  return useQuery({
    queryKey: ["succession", "rules", waqfId?.toString()],
    queryFn: async () => {
      if (waqfId === null) return null;
      const allRules = generateSampleSuccessionRules();
      return allRules.find((r) => r.waqfId === waqfId) ?? null;
    },
    enabled: waqfId !== null,
  });
}

export function useListSuccessionEvents(waqfId: bigint | null) {
  return useQuery({
    queryKey: ["succession", "events", waqfId?.toString()],
    queryFn: async () => {
      if (waqfId === null) return [];
      const allEvents = generateSampleSuccessionEvents();
      return allEvents.filter((e) => e.waqfId === waqfId);
    },
    enabled: waqfId !== null,
  });
}

export function useSetSuccessionRules() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (params: {
      waqfId: bigint;
      primaryHeir: HeirSlot | null;
      backupHeir: HeirSlot | null;
    }): Promise<SuccessionRules> => {
      // Optimistic mock — would call actor.setSuccessionRules in production
      return {
        waqfId: params.waqfId,
        primaryHeir: params.primaryHeir,
        backupHeir: params.backupHeir,
        lastUpdated: BigInt(Date.now()) * BigInt(1_000_000),
        lastUpdatedBy: "aaaaa-aa",
      };
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({
        queryKey: ["succession", "rules", variables.waqfId.toString()],
      });
      qc.invalidateQueries({
        queryKey: ["succession", "events", variables.waqfId.toString()],
      });
    },
  });
}

export function useConfirmHeirDeceased() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (params: {
      waqfId: bigint;
      heirRole: HeirRole;
      notes: string | null;
    }): Promise<SuccessionRules> => {
      // Optimistic mock — would call actor.confirmHeirDeceased in production
      const rules = generateSampleSuccessionRules().find(
        (r) => r.waqfId === params.waqfId,
      );
      if (!rules) throw new Error("No succession rules found");

      const updated: SuccessionRules = { ...rules };
      if (params.heirRole === "Primary" && updated.primaryHeir) {
        const prevBackup = updated.backupHeir;
        updated.primaryHeir = prevBackup
          ? { ...prevBackup, status: "Active" }
          : null;
        updated.backupHeir = null;
      } else if (params.heirRole === "Backup" && updated.backupHeir) {
        updated.backupHeir = { ...updated.backupHeir, status: "Deceased" };
      }
      updated.lastUpdated = BigInt(Date.now()) * BigInt(1_000_000);
      return updated;
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({
        queryKey: ["succession", "rules", variables.waqfId.toString()],
      });
      qc.invalidateQueries({
        queryKey: ["succession", "events", variables.waqfId.toString()],
      });
    },
  });
}
