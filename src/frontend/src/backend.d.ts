import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type EntityId = bigint;
export interface CauseAllocation {
    causeId: EntityId;
    percentage: bigint;
}
export interface BeneficiaryCategory {
    categoryName: string;
    description?: string;
    allocationPercent: bigint;
}
export interface AuditEntry {
    id: EntityId;
    action: ActionType;
    actorRole: Role;
    entityId: EntityId;
    notes: string;
    timestamp: Timestamp;
    entityName: string;
    actorPrincipal: Principal;
    entityType: EntityType;
}
export interface Dispute {
    id: EntityId;
    status: DisputeStatus;
    mediationNotes?: string;
    title: string;
    createdAt: Timestamp;
    description: string;
    rulingBy?: Principal;
    updatedAt: Timestamp;
    evidence: string;
    raisedBy: Principal;
    waqfId: EntityId;
    rulingNotes?: string;
}
export interface ContributionWithDonor {
    id: EntityId;
    paymentStatus: PaymentStatus;
    paymentMethod: PaymentMethod;
    proofOfPaymentUrl?: string;
    donorName: string;
    instrumentType: InstrumentType;
    currency: Currency;
    notes: string;
    timestamp: Timestamp;
    stripePaymentIntentId?: string;
    waqfId: EntityId;
    donorPrincipal: Principal;
    amount: bigint;
    transactionId: string;
}
export interface RebalanceRecord {
    id: EntityId;
    status: RebalanceStatus;
    triggerSource: TriggerSource;
    instruments: Array<InvestmentEntry>;
    waqfId: EntityId;
    adminNotes?: string;
    proposedAt: Timestamp;
    proposedBy: Principal;
}
export interface Disbursement {
    id: EntityId;
    beneficiaryPrincipal: Principal;
    status: DisbursementStatus;
    currency: Currency;
    notes?: string;
    waqfId: EntityId;
    amount: bigint;
    disbursedAt: Timestamp;
}
export interface RegisterRequest {
    name: string;
    role: Role;
}
export interface RebalanceTriggerRecord {
    id: EntityId;
    detectedAt: Timestamp;
    driftedInstruments: Array<InstrumentType>;
    triggerSource: TriggerSource;
    waqfId: EntityId;
    proposalId?: EntityId;
}
export interface Contribution {
    id: EntityId;
    paymentStatus: PaymentStatus;
    paymentMethod: PaymentMethod;
    proofOfPaymentUrl?: string;
    instrumentType: InstrumentType;
    currency: Currency;
    notes: string;
    timestamp: Timestamp;
    stripePaymentIntentId?: string;
    waqfId: EntityId;
    amount: bigint;
    transactionId: string;
}
export interface CreateWaqfRequest {
    corpusAmount: bigint;
    name: string;
    causeAllocations: Array<CauseAllocation>;
    description: string;
    waqfType: WaqfType;
    instrumentType: InstrumentType;
    currency: Currency;
    beneficiaryEntries: Array<BeneficiaryEntry>;
    coFounders: Array<string>;
    successionNotes?: string;
}
export interface Beneficiary {
    relationship: string;
    allocationPct: bigint;
    name: string;
}
export interface AddContributionRequest {
    paymentStatus?: PaymentStatus;
    paymentMethod: PaymentMethod;
    proofOfPaymentUrl?: string;
    instrumentType: InstrumentType;
    currency: Currency;
    notes: string;
    waqfId: EntityId;
    amount: bigint;
    transactionId: string;
}
export interface Claim {
    id: EntityId;
    status: ClaimStatus;
    adminSignature?: Signature;
    shariahSignature?: Signature;
    disbursementId?: EntityId;
    beneficiaryId: Principal;
    currency: Currency;
    submissionDate: Timestamp;
    waqfId: EntityId;
    amount: bigint;
    rejectionNotes?: string;
}
export interface AggregateForecast {
    totalActiveWaqfs: bigint;
    generatedAt: Timestamp;
    moderateAnnualPct: number;
    aggressiveAnnualPct: number;
    horizonYears: bigint;
    conservativeAnnualPct: number;
    dataPoints: Array<ForecastDataPoint>;
}
export interface InvestmentEntry {
    currentValue: bigint;
    instrumentType: InstrumentType;
    yieldAccrued: bigint;
    currency: Currency;
    dateInvested: Timestamp;
    amountInvested: bigint;
}
export interface Appeal {
    id: EntityId;
    status: AppealStatus;
    decisionDate?: Timestamp;
    shariahDecision?: AppealDecisionRecord;
    decisionNotes?: string;
    claimId: EntityId;
    adminDecision?: AppealDecisionRecord;
    grounds: AppealGrounds;
    beneficiaryId: Principal;
    submissionDate: Timestamp;
    caseDescription: string;
    supportingNotes?: string;
}
export interface HeirSlot {
    status: HeirStatus;
    contact: string;
    relationship: string;
    name: string;
}
export interface BreakevenResult {
    breakevenYieldPct: number;
    shortfallAmount: number;
    annualOperationalCost: number;
    annualBeneficiaryDist: number;
    gapToModeratePct: number;
    gapToConservativePct: number;
    gapToAggressivePct: number;
}
export interface CorpusPreservationMetric {
    minCorpus: number;
    preservationProbabilityPct: number;
    initialCorpus: number;
    scenario: YieldScenario;
    erosionRiskPct: number;
    maxCorpus: number;
}
export interface Cause {
    id: EntityId;
    impactMetricsLabel: string;
    status: CauseStatus;
    reviewNotes: string;
    name: string;
    createdAt: Timestamp;
    createdBy: Principal;
    description: string;
    reviewedBy?: Principal;
    updatedAt: Timestamp;
    currency: Currency;
    riskProfile: RiskProfile;
    category: CauseCategory;
    fundingTarget?: bigint;
}
export interface UserProfile {
    principal: Principal;
    name: string;
    role: Role;
    registeredAt: Timestamp;
}
export type Timestamp = bigint;
export interface InstrumentYieldAssumption {
    moderateYieldPct: number;
    aggressiveYieldPct: number;
    instrumentType: InstrumentType;
    conservativeYieldPct: number;
}
export interface ReviewDisputeRequest {
    decision: DisputeDecision;
    notes: string;
    disputeId: EntityId;
}
export interface SuccessionRules {
    primaryHeir?: HeirSlot;
    lastUpdated: Timestamp;
    backupHeir?: HeirSlot;
    lastUpdatedBy: Principal;
    waqfId: EntityId;
}
export interface ReviewClaimRequest {
    decision: ClaimDecision;
    claimId: EntityId;
    notes: string;
}
export interface CreateDisputeRequest {
    title: string;
    description: string;
    evidence: string;
    waqfId: EntityId;
}
export interface Waqf {
    id: EntityId;
    portfolio: Array<InvestmentEntry>;
    status: WaqfStatus;
    corpusAmount: bigint;
    lastContributedAt?: Timestamp;
    name: string;
    createdAt: Timestamp;
    causeAllocations: Array<CauseAllocation>;
    description: string;
    waqfType: WaqfType;
    isPerpetual: boolean;
    updatedAt: Timestamp;
    instrumentType: InstrumentType;
    beneficiaries: Array<Beneficiary>;
    currency: Currency;
    beneficiaryEntries: Array<BeneficiaryEntry>;
    donorPrincipal: Principal;
    coFounders: Array<string>;
    successionNotes?: string;
}
export interface CreateCauseRequest {
    impactMetricsLabel: string;
    name: string;
    description: string;
    currency: Currency;
    riskProfile: RiskProfile;
    category: CauseCategory;
    fundingTarget?: bigint;
}
export interface CreateDisbursementRequest {
    beneficiaryPrincipal: Principal;
    currency: Currency;
    notes?: string;
    waqfId: EntityId;
    amount: bigint;
}
export interface NamedBeneficiary {
    relationship: string;
    allocationPct: bigint;
    name: string;
}
export interface SensitivityResult {
    instrument: InstrumentType;
    corpusImpact10yr: number;
    corpusImpactPct: number;
    yieldDelta: number;
}
export interface InstrumentBreakdown {
    annualContributions: Array<number>;
    instrument: InstrumentType;
    pctOfTotalYield: number;
    cumulativeYield: number;
}
export interface Signature {
    signerRole: Role;
    signerPrincipal: Principal;
    notes: string;
    timestamp: Timestamp;
}
export interface WaqfYieldForecast {
    generatedAt: Timestamp;
    moderateAnnualPct: number;
    aggressiveAnnualPct: number;
    waqfName: string;
    horizonYears: bigint;
    conservativeAnnualPct: number;
    waqfId: EntityId;
    dataPoints: Array<ForecastDataPoint>;
}
export interface HistoricalDataPoint {
    forecastedYield: number;
    year: bigint;
    actualYield: number;
    variancePct: number;
}
export interface AppealDecisionRecord {
    decision: AppealDecision;
    deciderPrincipal: Principal;
    notes: string;
    timestamp: Timestamp;
    deciderRole: Role;
}
export interface InstrumentThreshold {
    minPct: bigint;
    instrumentType: InstrumentType;
    maxPct: bigint;
}
export interface WhatIfScenario {
    id: string;
    name: string;
    createdAt: Timestamp;
    customAssumptions: Array<InstrumentYieldAssumption>;
    waqfId: string;
    forecast: WaqfYieldForecast;
}
export interface CreateRebalanceRequest {
    instruments: Array<InvestmentEntry>;
    notes?: string;
    waqfId: EntityId;
}
export interface SuccessionEvent {
    adminPrincipal: Principal;
    heirName: string;
    heirRole: HeirRole;
    notes?: string;
    timestamp: Timestamp;
    waqfId: EntityId;
    eventType: SuccessionEventType;
}
export interface GlobalRebalanceConfig {
    updatedAt: Timestamp;
    updatedBy: Principal;
    thresholds: Array<InstrumentThreshold>;
}
export interface DriftCheckResult {
    driftedInstruments: Array<InstrumentType>;
    hasDrift: boolean;
    waqfId: EntityId;
    proposalId?: EntityId;
}
export interface CreateAppealRequest {
    claimId: EntityId;
    grounds: AppealGrounds;
    caseDescription: string;
    supportingNotes?: string;
}
export type BeneficiaryEntry = {
    __kind__: "Named";
    Named: NamedBeneficiary;
} | {
    __kind__: "Category";
    Category: BeneficiaryCategory;
};
export interface YieldAssumptionConfig {
    updatedAt: Timestamp;
    updatedBy: Principal;
    assumptions: Array<InstrumentYieldAssumption>;
}
export interface ReviewAppealRequest {
    appealId: EntityId;
    decision: AppealDecision;
    notes: string;
}
export interface ForecastDataPoint {
    year: bigint;
    aggressiveYield: bigint;
    conservativeYield: bigint;
    moderateYield: bigint;
    corpusValue: bigint;
}
export enum ActionType {
    DisputeEscalated = "DisputeEscalated",
    DisputeRaised = "DisputeRaised",
    AdminApproved = "AdminApproved",
    ReopenedForReview = "ReopenedForReview",
    Updated = "Updated",
    Approved = "Approved",
    Rejected = "Rejected",
    DisputeResolved = "DisputeResolved",
    MediationAttempted = "MediationAttempted",
    PaymentApproved = "PaymentApproved",
    Submitted = "Submitted",
    Escalated = "Escalated",
    PaymentRejected = "PaymentRejected",
    Created = "Created",
    Appealed = "Appealed",
    ShariahApproved = "ShariahApproved"
}
export enum AppealDecision {
    Reject = "Reject",
    Accept = "Accept",
    Escalate = "Escalate"
}
export enum AppealGrounds {
    CalculationError = "CalculationError",
    EligibilityDispute = "EligibilityDispute",
    Other = "Other",
    DelayedPayment = "DelayedPayment"
}
export enum AppealStatus {
    ShariahReview = "ShariahReview",
    AdminReview = "AdminReview",
    Submitted = "Submitted",
    Resolved = "Resolved"
}
export enum CauseCategory {
    Healthcare = "Healthcare",
    SMEFinancing = "SMEFinancing",
    Other = "Other",
    Education = "Education"
}
export enum CauseStatus {
    UnderReview = "UnderReview",
    Approved = "Approved",
    Draft = "Draft",
    Rejected = "Rejected"
}
export enum ClaimDecision {
    Approve = "Approve",
    Reject = "Reject"
}
export enum ClaimStatus {
    ShariahReview = "ShariahReview",
    UnderReview = "UnderReview",
    AdminApproved = "AdminApproved",
    Approved = "Approved",
    Rejected = "Rejected",
    Submitted = "Submitted"
}
export enum Currency {
    EUR = "EUR",
    GBP = "GBP",
    NGN = "NGN",
    USD = "USD"
}
export enum DisbursementStatus {
    Completed = "Completed",
    Pending = "Pending"
}
export enum DisputeDecision {
    Resolve = "Resolve",
    Mediate = "Mediate",
    Escalate = "Escalate",
    Close = "Close",
    Acknowledge = "Acknowledge"
}
export enum DisputeStatus {
    UnderReview = "UnderReview",
    Open = "Open",
    Closed = "Closed",
    Mediation = "Mediation",
    Escalated = "Escalated",
    Resolved = "Resolved"
}
export enum EntityType {
    Waqf = "Waqf",
    Rebalance = "Rebalance",
    Disbursement = "Disbursement",
    Dispute = "Dispute",
    Contribution = "Contribution",
    Appeal = "Appeal",
    Cause = "Cause",
    Succession = "Succession",
    Claim = "Claim"
}
export enum HeirRole {
    Primary = "Primary",
    Backup = "Backup"
}
export enum HeirStatus {
    Active = "Active",
    Deceased = "Deceased"
}
export enum InstrumentType {
    Sukuk = "Sukuk",
    Ijara = "Ijara",
    CommodityMurabaha = "CommodityMurabaha",
    Musharakah = "Musharakah",
    Murabaha = "Murabaha"
}
export enum PaymentMethod {
    Card = "Card",
    BankTransferInternational = "BankTransferInternational",
    BankTransferLocal = "BankTransferLocal"
}
export enum PaymentStatus {
    Failed = "Failed",
    Completed = "Completed",
    Pending = "Pending"
}
export enum RebalanceStatus {
    Approved = "Approved",
    Proposed = "Proposed",
    Executed = "Executed"
}
export enum RiskProfile {
    Aggressive = "Aggressive",
    Moderate = "Moderate",
    Conservative = "Conservative"
}
export enum Role {
    Beneficiary = "Beneficiary",
    Donor = "Donor",
    ShariahBoard = "ShariahBoard",
    Admin = "Admin"
}
export enum SuccessionEventType {
    NewBackupDesignated = "NewBackupDesignated",
    HeirDesignated = "HeirDesignated",
    BackupPromotedToPrimary = "BackupPromotedToPrimary",
    HeirDeceasedConfirmed = "HeirDeceasedConfirmed"
}
export enum TriggerSource {
    Manual = "Manual",
    Automated = "Automated"
}
export enum WaqfStatus {
    Closed = "Closed",
    Active = "Active",
    Draft = "Draft",
    PendingApproval = "PendingApproval"
}
export enum WaqfType {
    Family = "Family",
    Personal = "Personal",
    Business = "Business",
    Joint = "Joint"
}
export interface backendInterface {
    addContribution(req: AddContributionRequest): Promise<Contribution>;
    approveCause(id: EntityId, notes: string): Promise<Cause>;
    approveContributionPayment(contributionId: EntityId): Promise<Contribution>;
    approveRebalance(id: EntityId, notes: string | null): Promise<RebalanceRecord>;
    approveWaqf(id: EntityId, notes: string): Promise<Waqf>;
    calculateBreakevenYield(waqfId: EntityId, operationalCost: number, beneficiaryDist: number): Promise<BreakevenResult>;
    completeDisbursement(id: EntityId): Promise<Disbursement>;
    confirmHeirDeceased(waqfId: EntityId, heirRole: HeirRole, notes: string | null): Promise<{
        __kind__: "ok";
        ok: SuccessionRules;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createAppeal(req: CreateAppealRequest): Promise<Appeal>;
    createCause(req: CreateCauseRequest): Promise<Cause>;
    createClaim(waqfId: EntityId, amount: bigint, currency: Currency): Promise<Claim>;
    createDisbursement(req: CreateDisbursementRequest): Promise<Disbursement>;
    createDispute(req: CreateDisputeRequest): Promise<Dispute>;
    createWaqf(req: CreateWaqfRequest): Promise<Waqf>;
    createWhatIfScenario(waqfId: string, name: string, customAssumptions: Array<InstrumentYieldAssumption>): Promise<WhatIfScenario>;
    deleteWhatIfScenario(scenarioId: string): Promise<void>;
    executeRebalance(id: EntityId): Promise<RebalanceRecord>;
    getAggregateForecast(): Promise<AggregateForecast | null>;
    getAppeal(appealId: EntityId): Promise<Appeal | null>;
    getAuditLog(): Promise<Array<AuditEntry>>;
    getCause(id: EntityId): Promise<Cause | null>;
    getClaim(claimId: EntityId): Promise<Claim | null>;
    getCorpusPreservationMetrics(waqfId: EntityId): Promise<Array<CorpusPreservationMetric>>;
    getDisbursement(id: EntityId): Promise<Disbursement | null>;
    getDispute(disputeId: EntityId): Promise<Dispute | null>;
    getGlobalRebalanceConfig(): Promise<GlobalRebalanceConfig | null>;
    getHistoricalForecastComparison(waqfId: EntityId): Promise<Array<HistoricalDataPoint>>;
    getInstrumentBreakdown(waqfId: EntityId): Promise<Array<InstrumentBreakdown>>;
    getMyProfile(): Promise<UserProfile | null>;
    getRebalance(id: EntityId): Promise<RebalanceRecord | null>;
    getSensitivityAnalysis(waqfId: EntityId, instrument: InstrumentType): Promise<Array<SensitivityResult>>;
    getSuccessionRules(waqfId: EntityId): Promise<SuccessionRules | null>;
    getWaqf(id: EntityId): Promise<Waqf | null>;
    getWaqfForecast(waqfId: EntityId): Promise<WaqfYieldForecast | null>;
    getYieldAssumptions(): Promise<YieldAssumptionConfig | null>;
    listAllCauses(): Promise<Array<Cause>>;
    listAllWaqfs(): Promise<Array<Waqf>>;
    listAppeals(filterBene: Principal | null, filterClaim: EntityId | null, filterStatus: AppealStatus | null): Promise<Array<Appeal>>;
    listAuditEntries(limit: bigint): Promise<Array<AuditEntry>>;
    listClaims(filterBene: Principal | null, filterWaqf: EntityId | null, filterStatus: ClaimStatus | null): Promise<Array<Claim>>;
    listContributions(waqfId: EntityId): Promise<Array<Contribution>>;
    listDisbursementsByWaqf(waqfId: EntityId): Promise<Array<Disbursement>>;
    listDisputes(filterWaqf: EntityId | null, filterRaisedBy: Principal | null, filterStatus: DisputeStatus | null): Promise<Array<Dispute>>;
    listMyContributions(): Promise<Array<Contribution>>;
    listMyDisbursements(): Promise<Array<Disbursement>>;
    listMyWaqfs(): Promise<Array<Waqf>>;
    listPendingApprovals(): Promise<{
        causes: Array<Cause>;
        waqfs: Array<Waqf>;
    }>;
    listPendingBankTransfers(): Promise<Array<ContributionWithDonor>>;
    listPendingCauses(): Promise<Array<Cause>>;
    listPendingWaqfs(): Promise<Array<Waqf>>;
    listRebalancesByWaqf(waqfId: EntityId): Promise<Array<RebalanceRecord>>;
    listSuccessionEvents(waqfId: EntityId): Promise<Array<SuccessionEvent>>;
    listTriggerHistory(waqfId: EntityId | null): Promise<Array<RebalanceTriggerRecord>>;
    listUsers(): Promise<Array<UserProfile>>;
    listWhatIfScenarios(waqfId: string): Promise<Array<WhatIfScenario>>;
    proposeRebalance(req: CreateRebalanceRequest): Promise<RebalanceRecord>;
    recalculateForecasts(): Promise<{
        __kind__: "ok";
        ok: bigint;
    } | {
        __kind__: "err";
        err: string;
    }>;
    registerUser(req: RegisterRequest): Promise<UserProfile>;
    rejectCause(id: EntityId, notes: string): Promise<Cause>;
    rejectContributionPayment(contributionId: EntityId, reason: string): Promise<Contribution>;
    rejectWaqf(id: EntityId, notes: string): Promise<Waqf>;
    reviewAppeal(req: ReviewAppealRequest): Promise<Appeal>;
    reviewClaim(req: ReviewClaimRequest): Promise<Claim>;
    reviewDisputeAdmin(req: ReviewDisputeRequest): Promise<Dispute>;
    reviewDisputeShariah(req: ReviewDisputeRequest): Promise<Dispute>;
    runDriftCheck(): Promise<Array<DriftCheckResult>>;
    setGlobalRebalanceConfig(thresholds: Array<InstrumentThreshold>): Promise<GlobalRebalanceConfig>;
    setSuccessionRules(waqfId: EntityId, primaryHeir: HeirSlot | null, backupHeir: HeirSlot | null): Promise<{
        __kind__: "ok";
        ok: SuccessionRules;
    } | {
        __kind__: "err";
        err: string;
    }>;
    setYieldAssumptions(assumptions: Array<InstrumentYieldAssumption>): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    submitCauseForReview(id: EntityId): Promise<Cause>;
    submitWaqfForApproval(id: EntityId): Promise<Waqf>;
    updateContributionPaymentStatus(contributionId: EntityId, status: PaymentStatus, proofUrl: string | null): Promise<Contribution>;
}
