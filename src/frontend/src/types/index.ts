// Re-export backend types for use across the frontend
export type {
  Waqf,
  Cause,
  Contribution,
  ContributionWithDonor,
  AuditEntry,
  UserProfile,
  CauseAllocation,
  Beneficiary,
  BeneficiaryCategory,
  BeneficiaryEntry,
  NamedBeneficiary,
  CreateWaqfRequest,
  CreateCauseRequest,
  AddContributionRequest,
  EntityId,
  Timestamp,
  InvestmentEntry,
  RebalanceRecord,
  CreateRebalanceRequest,
  Disbursement,
  CreateDisbursementRequest,
  Claim,
  Signature,
  ReviewClaimRequest,
  Appeal,
  AppealDecisionRecord,
  CreateAppealRequest,
  ReviewAppealRequest,
  GlobalRebalanceConfig,
  InstrumentThreshold,
  RebalanceTriggerRecord,
  DriftCheckResult,
  WaqfYieldForecast,
  AggregateForecast,
  ForecastDataPoint,
  InstrumentYieldAssumption,
  YieldAssumptionConfig,
  SensitivityResult,
  WhatIfScenario,
  CorpusPreservationMetric,
  InstrumentBreakdown,
  HistoricalDataPoint,
  BreakevenResult,
  Dispute,
  CreateDisputeRequest,
  ReviewDisputeRequest,
} from "../backend";

// Succession types (frontend-only, not yet in backend bindings)
export type HeirStatus = "Active" | "Deceased";
export type HeirRole = "Primary" | "Backup";

export interface HeirSlot {
  name: string;
  contact: string;
  relationship: string;
  status: HeirStatus;
}

export interface SuccessionRules {
  waqfId: bigint;
  primaryHeir: HeirSlot | null;
  backupHeir: HeirSlot | null;
  lastUpdated: bigint;
  lastUpdatedBy: string;
}

export type SuccessionEventType =
  | "HeirDesignated"
  | "HeirDeceasedConfirmed"
  | "BackupPromotedToPrimary"
  | "NewBackupDesignated";

export interface SuccessionEvent {
  id: bigint;
  waqfId: bigint;
  eventType: SuccessionEventType;
  heirName: string;
  heirRole: HeirRole;
  timestamp: bigint;
  adminPrincipal: string;
  notes: string | null;
}

// Frontend-only beneficiary entry type for wizard form state
export type BeneficiaryEntryForm =
  | {
      type: "named";
      _rowId: string;
      name: string;
      relationship: string;
      allocationPct: number;
    }
  | {
      type: "category";
      _rowId: string;
      categoryName: string;
      allocationPercent: number;
      description?: string;
    };

// Payment types
export type PaymentMethodForm =
  | "Card"
  | "BankTransferLocal"
  | "BankTransferInternational";
export type PaymentStatusForm = "Pending" | "Completed" | "Failed";

export {
  Role,
  WaqfStatus,
  CauseStatus,
  CauseCategory,
  Currency,
  ActionType,
  EntityType,
  InstrumentType,
  RiskProfile,
  WaqfType,
  RebalanceStatus,
  DisbursementStatus,
  ClaimStatus,
  ClaimDecision,
  AppealStatus,
  AppealDecision,
  AppealGrounds,
  TriggerSource,
  DisputeStatus,
  DisputeDecision,
  PaymentMethod,
  PaymentStatus,
} from "../backend";
