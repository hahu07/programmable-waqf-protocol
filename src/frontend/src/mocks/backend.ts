import {
  ActionType,
  AppealDecision,
  AppealGrounds,
  AppealStatus,
  CauseCategory,
  CauseStatus,
  ClaimDecision,
  ClaimStatus,
  Currency,
  DisbursementStatus,
  DisputeDecision,
  DisputeStatus,
  EntityType,
  HeirRole,
  HeirStatus,
  InstrumentType,
  PaymentMethod,
  PaymentStatus,
  RebalanceStatus,
  RiskProfile,
  Role,
  SuccessionEventType,
  TriggerSource,
  WaqfStatus,
  WaqfType,
  type BeneficiaryEntry,
  type ForecastDataPoint,
  type backendInterface,
} from "../backend.d";
import {
  SAMPLE_BREAKEVEN_RESULT,
  SAMPLE_CORPUS_PRESERVATION,
  SAMPLE_HISTORICAL_COMPARISON,
  SAMPLE_INSTRUMENT_BREAKDOWN,
  SAMPLE_SENSITIVITY,
  SAMPLE_WHAT_IF_SCENARIOS,
} from "../lib/forecastSampleData";

const mockPrincipal = {
  toText: () => "aaaaa-aa",
  toString: () => "aaaaa-aa",
  toUint8Array: () => new Uint8Array(29),
  isAnonymous: () => false,
  compareTo: () => 0,
} as unknown as import("@icp-sdk/core/principal").Principal;

const now = BigInt(Date.now()) * BigInt(1_000_000);

const MOCK_PORTFOLIO = [
  {
    instrumentType: InstrumentType.Sukuk,
    amountInvested: BigInt(2_000_000),
    currency: Currency.NGN,
    dateInvested: now - BigInt(30 * 24 * 60 * 60 * 1_000_000_000),
    currentValue: BigInt(2_185_000),
    yieldAccrued: BigInt(185_000),
  },
  {
    instrumentType: InstrumentType.Murabaha,
    amountInvested: BigInt(1_500_000),
    currency: Currency.NGN,
    dateInvested: now - BigInt(20 * 24 * 60 * 60 * 1_000_000_000),
    currentValue: BigInt(1_612_000),
    yieldAccrued: BigInt(112_000),
  },
];

// ─── Shared mock waqf objects ─────────────────────────────────────────────────
const waqfAlNur = {
  id: BigInt(1),
  name: "Al-Nur Education Waqf",
  description: "Supporting Islamic education for underprivileged youth across West Africa.",
  status: WaqfStatus.Active,
  corpusAmount: BigInt(5_000_000),
  isPerpetual: true,
  currency: Currency.NGN,
  waqfType: WaqfType.Business,
  instrumentType: InstrumentType.Murabaha,
  donorPrincipal: mockPrincipal,
  createdAt: now - BigInt(30 * 24 * 60 * 60 * 1_000_000_000),
  updatedAt: now - BigInt(2 * 24 * 60 * 60 * 1_000_000_000),
  lastContributedAt: now - BigInt(2 * 24 * 60 * 60 * 1_000_000_000),
  causeAllocations: [
    { causeId: BigInt(1), percentage: BigInt(60) },
    { causeId: BigInt(2), percentage: BigInt(40) },
  ],
  beneficiaries: [
    { name: "Fatima Aliyu", relationship: "Daughter", allocationPct: BigInt(50) },
    { name: "Ibrahim Aliyu", relationship: "Son", allocationPct: BigInt(50) },
  ],
  beneficiaryEntries: [
    { __kind__: "Named" as const, Named: { name: "Fatima Aliyu", relationship: "Daughter", allocationPct: BigInt(50) } },
    { __kind__: "Named" as const, Named: { name: "Ibrahim Aliyu", relationship: "Son", allocationPct: BigInt(50) } },
  ] as BeneficiaryEntry[],
  portfolio: MOCK_PORTFOLIO,
  coFounders: [] as string[],
  successionNotes: undefined as string | undefined,
};

const waqfShifa = {
  id: BigInt(2),
  name: "Bayt Al-Shifa Healthcare Waqf",
  description: "Providing free medical consultations and medicines to the needy.",
  status: WaqfStatus.PendingApproval,
  corpusAmount: BigInt(2_500_000),
  isPerpetual: true,
  currency: Currency.USD,
  waqfType: WaqfType.Business,
  instrumentType: InstrumentType.Sukuk,
  donorPrincipal: mockPrincipal,
  createdAt: now - BigInt(3 * 24 * 60 * 60 * 1_000_000_000),
  updatedAt: now - BigInt(1 * 24 * 60 * 60 * 1_000_000_000),
  causeAllocations: [{ causeId: BigInt(3), percentage: BigInt(100) }],
  beneficiaries: [] as { name: string; relationship: string; allocationPct: bigint }[],
  beneficiaryEntries: [] as BeneficiaryEntry[],
  portfolio: [] as typeof MOCK_PORTFOLIO,
  coFounders: [] as string[],
  successionNotes: undefined as string | undefined,
};

const waqfSME = {
  id: BigInt(3),
  name: "Wasat SME Financing Waqf",
  description: "Murabaha-based financing for small Muslim-owned businesses.",
  status: WaqfStatus.Draft,
  corpusAmount: BigInt(1_000_000),
  isPerpetual: true,
  currency: Currency.GBP,
  waqfType: WaqfType.Business,
  instrumentType: InstrumentType.Murabaha,
  donorPrincipal: mockPrincipal,
  createdAt: now - BigInt(1 * 24 * 60 * 60 * 1_000_000_000),
  updatedAt: now - BigInt(1 * 24 * 60 * 60 * 1_000_000_000),
  causeAllocations: [] as { causeId: bigint; percentage: bigint }[],
  beneficiaries: [] as { name: string; relationship: string; allocationPct: bigint }[],
  beneficiaryEntries: [] as BeneficiaryEntry[],
  portfolio: [] as typeof MOCK_PORTFOLIO,
  coFounders: [] as string[],
  successionNotes: undefined as string | undefined,
};

const waqfJointRisala = {
  id: BigInt(4),
  name: "Risala Joint Community Waqf",
  description: "A jointly-funded waqf supporting masjid infrastructure and community programs across three Nigerian cities.",
  status: WaqfStatus.Active,
  corpusAmount: BigInt(8_000_000),
  isPerpetual: true,
  currency: Currency.NGN,
  waqfType: WaqfType.Joint,
  instrumentType: InstrumentType.Sukuk,
  donorPrincipal: mockPrincipal,
  createdAt: now - BigInt(45 * 24 * 60 * 60 * 1_000_000_000),
  updatedAt: now - BigInt(5 * 24 * 60 * 60 * 1_000_000_000),
  lastContributedAt: now - BigInt(5 * 24 * 60 * 60 * 1_000_000_000),
  causeAllocations: [
    { causeId: BigInt(1), percentage: BigInt(50) },
    { causeId: BigInt(2), percentage: BigInt(50) },
  ],
  beneficiaries: [] as { name: string; relationship: string; allocationPct: bigint }[],
  beneficiaryEntries: [] as BeneficiaryEntry[],
  portfolio: MOCK_PORTFOLIO,
  coFounders: ["co-donor-principal-aaaaa", "co-donor-principal-bbbbb"],
  successionNotes: undefined as string | undefined,
};

const waqfJointMizan = {
  id: BigInt(5),
  name: "Mizan Joint Endowment Fund",
  description: "Co-donor Islamic microfinance waqf providing Musharakah capital to Halal SMEs in Lagos.",
  status: WaqfStatus.Active,
  corpusAmount: BigInt(3_500_000),
  isPerpetual: true,
  currency: Currency.USD,
  waqfType: WaqfType.Joint,
  instrumentType: InstrumentType.Musharakah,
  donorPrincipal: mockPrincipal,
  createdAt: now - BigInt(20 * 24 * 60 * 60 * 1_000_000_000),
  updatedAt: now - BigInt(2 * 24 * 60 * 60 * 1_000_000_000),
  lastContributedAt: now - BigInt(2 * 24 * 60 * 60 * 1_000_000_000),
  causeAllocations: [{ causeId: BigInt(3), percentage: BigInt(100) }],
  beneficiaries: [] as { name: string; relationship: string; allocationPct: bigint }[],
  beneficiaryEntries: [] as BeneficiaryEntry[],
  portfolio: [] as typeof MOCK_PORTFOLIO,
  coFounders: ["co-donor-principal-ccccc"],
  successionNotes: undefined as string | undefined,
};

// ─── Shared mock cause objects ────────────────────────────────────────────────
const causeEducation = {
  id: BigInt(1),
  name: "Youth Islamic Education Fund",
  description: "Scholarships and learning materials for students in Islamic schools.",
  category: CauseCategory.Education,
  status: CauseStatus.Approved,
  impactMetricsLabel: "Students Supported",
  reviewNotes: "Reviewed and approved by the Shariah Board on 10 Safar 1446.",
  createdAt: now - BigInt(60 * 24 * 60 * 60 * 1_000_000_000),
  updatedAt: now - BigInt(2 * 24 * 60 * 60 * 1_000_000_000),
  currency: Currency.NGN,
  riskProfile: RiskProfile.Conservative,
  createdBy: mockPrincipal,
  fundingTarget: BigInt(10_000_000),
};

const causeHealthcare = {
  id: BigInt(2),
  name: "Rural Healthcare Access",
  description: "Mobile clinic services for underserved rural communities.",
  category: CauseCategory.Healthcare,
  status: CauseStatus.UnderReview,
  impactMetricsLabel: "Patients Treated",
  reviewNotes: "",
  createdAt: now - BigInt(5 * 24 * 60 * 60 * 1_000_000_000),
  updatedAt: now - BigInt(1 * 24 * 60 * 60 * 1_000_000_000),
  currency: Currency.USD,
  riskProfile: RiskProfile.Moderate,
  createdBy: mockPrincipal,
  fundingTarget: BigInt(5_000_000),
};

const causeSME = {
  id: BigInt(3),
  name: "Halal SME Microfinance",
  description: "Interest-free Murabaha micro-loans for Muslim entrepreneurs.",
  category: CauseCategory.SMEFinancing,
  status: CauseStatus.Draft,
  impactMetricsLabel: "Businesses Financed",
  reviewNotes: "",
  createdAt: now - BigInt(1 * 24 * 60 * 60 * 1_000_000_000),
  updatedAt: now - BigInt(1 * 24 * 60 * 60 * 1_000_000_000),
  currency: Currency.GBP,
  riskProfile: RiskProfile.Moderate,
  createdBy: mockPrincipal,
};

const causeOrphan = {
  id: BigInt(4),
  name: "Orphan Welfare Initiative",
  description: "Monthly allowances and educational support for orphaned children.",
  category: CauseCategory.Other,
  status: CauseStatus.Rejected,
  impactMetricsLabel: "Children Supported",
  reviewNotes: "Documentation incomplete. Please resubmit with full governance plan.",
  createdAt: now - BigInt(20 * 24 * 60 * 60 * 1_000_000_000),
  updatedAt: now - BigInt(10 * 24 * 60 * 60 * 1_000_000_000),
  currency: Currency.USD,
  riskProfile: RiskProfile.Conservative,
  createdBy: mockPrincipal,
  fundingTarget: BigInt(3_000_000),
};

const mockDisbursement = {
  id: BigInt(1),
  waqfId: BigInt(1),
  beneficiaryPrincipal: mockPrincipal,
  amount: BigInt(185_000),
  currency: Currency.NGN,
  disbursedAt: now - BigInt(7 * 24 * 60 * 60 * 1_000_000_000),
  status: DisbursementStatus.Completed,
  notes: "Q3 yield disbursement — Al-Nur Education Waqf.",
};

const mockRebalance = {
  id: BigInt(1),
  waqfId: BigInt(1),
  proposedBy: mockPrincipal,
  proposedAt: now - BigInt(3 * 24 * 60 * 60 * 1_000_000_000),
  instruments: MOCK_PORTFOLIO,
  status: RebalanceStatus.Proposed,
  triggerSource: TriggerSource.Manual,
  adminNotes: "Proposed rebalancing to increase Sukuk exposure.",
};

export const mockBackend: backendInterface = {
  getMyProfile: async () => ({
    principal: mockPrincipal,
    name: "Ustadh Ahmad Suleiman",
    role: Role.Donor,
    registeredAt: now - BigInt(7 * 24 * 60 * 60 * 1_000_000_000),
  }),

  registerUser: async (req) => ({
    principal: mockPrincipal,
    name: req.name,
    role: req.role,
    registeredAt: now,
  }),

  listMyWaqfs: async () => [waqfAlNur, waqfShifa, waqfSME, waqfJointRisala, waqfJointMizan],

  listAllWaqfs: async () => [waqfAlNur, waqfShifa],

  listAllCauses: async () => [causeEducation, causeHealthcare, causeSME, causeOrphan],

  listPendingApprovals: async () => ({
    waqfs: [waqfShifa],
    causes: [causeHealthcare],
  }),

  listPendingWaqfs: async () => [waqfShifa],

  listPendingCauses: async () => [causeHealthcare],

  getAuditLog: async () => [
    {
      id: BigInt(1),
      action: ActionType.Approved,
      actorRole: Role.ShariahBoard,
      entityId: BigInt(1),
      entityName: "Youth Islamic Education Fund",
      entityType: EntityType.Cause,
      notes: "Reviewed and compliant with Shariah principles.",
      timestamp: now - BigInt(2 * 24 * 60 * 60 * 1_000_000_000),
      actorPrincipal: mockPrincipal,
    },
    {
      id: BigInt(2),
      action: ActionType.Created,
      actorRole: Role.Donor,
      entityId: BigInt(1),
      entityName: "Al-Nur Education Waqf",
      entityType: EntityType.Waqf,
      notes: "Waqf created with initial corpus of ₦5,000,000.",
      timestamp: now - BigInt(30 * 24 * 60 * 60 * 1_000_000_000),
      actorPrincipal: mockPrincipal,
    },
    {
      id: BigInt(3),
      action: ActionType.Submitted,
      actorRole: Role.Admin,
      entityId: BigInt(2),
      entityName: "Rural Healthcare Access",
      entityType: EntityType.Cause,
      notes: "Submitted for Shariah Board review.",
      timestamp: now - BigInt(5 * 24 * 60 * 60 * 1_000_000_000),
      actorPrincipal: mockPrincipal,
    },
    {
      id: BigInt(4),
      action: ActionType.Rejected,
      actorRole: Role.ShariahBoard,
      entityId: BigInt(4),
      entityName: "Orphan Welfare Initiative",
      entityType: EntityType.Cause,
      notes: "Documentation incomplete.",
      timestamp: now - BigInt(10 * 24 * 60 * 60 * 1_000_000_000),
      actorPrincipal: mockPrincipal,
    },
  ],

  listAuditEntries: async (_limit) => [
    {
      id: BigInt(1),
      action: ActionType.Approved,
      actorRole: Role.ShariahBoard,
      entityId: BigInt(1),
      entityName: "Youth Islamic Education Fund",
      entityType: EntityType.Cause,
      notes: "Reviewed and compliant with Shariah principles.",
      timestamp: now - BigInt(2 * 24 * 60 * 60 * 1_000_000_000),
      actorPrincipal: mockPrincipal,
    },
    {
      id: BigInt(2),
      action: ActionType.Created,
      actorRole: Role.Donor,
      entityId: BigInt(1),
      entityName: "Al-Nur Education Waqf",
      entityType: EntityType.Waqf,
      notes: "Initial corpus deposited.",
      timestamp: now - BigInt(30 * 24 * 60 * 60 * 1_000_000_000),
      actorPrincipal: mockPrincipal,
    },
  ],

  listContributions: async (waqfId) => [
    {
      id: BigInt(1),
      waqfId,
      amount: BigInt(1_000_000),
      currency: Currency.NGN,
      instrumentType: InstrumentType.Murabaha,
      notes: "Initial endowment seed contribution.",
      transactionId: "TXN-001-MOCK",
      timestamp: now - BigInt(2 * 24 * 60 * 60 * 1_000_000_000),
      paymentMethod: PaymentMethod.Card,
      paymentStatus: PaymentStatus.Completed,
      proofOfPaymentUrl: undefined,
      stripePaymentIntentId: undefined,
    },
    {
      id: BigInt(2),
      waqfId,
      amount: BigInt(500_000),
      currency: Currency.NGN,
      instrumentType: InstrumentType.Sukuk,
      notes: "Supplementary contribution via Sukuk proceeds.",
      transactionId: "TXN-002-MOCK",
      timestamp: now - BigInt(7 * 24 * 60 * 60 * 1_000_000_000),
      paymentMethod: PaymentMethod.BankTransferLocal,
      paymentStatus: PaymentStatus.Completed,
      proofOfPaymentUrl: undefined,
      stripePaymentIntentId: undefined,
    },
  ],

  listMyContributions: async () => [
    {
      id: BigInt(1),
      waqfId: BigInt(1),
      amount: BigInt(1_000_000),
      currency: Currency.NGN,
      instrumentType: InstrumentType.Murabaha,
      notes: "Initial endowment seed contribution.",
      transactionId: "TXN-001-MOCK",
      timestamp: now - BigInt(2 * 24 * 60 * 60 * 1_000_000_000),
      paymentMethod: PaymentMethod.Card,
      paymentStatus: PaymentStatus.Completed,
      proofOfPaymentUrl: undefined,
      stripePaymentIntentId: undefined,
    },
  ],

  listUsers: async () => [
    {
      principal: mockPrincipal,
      name: "Ustadh Ahmad Suleiman",
      role: Role.Donor,
      registeredAt: now - BigInt(30 * 24 * 60 * 60 * 1_000_000_000),
    },
    {
      principal: mockPrincipal,
      name: "Admin Musa Al-Farouq",
      role: Role.Admin,
      registeredAt: now - BigInt(60 * 24 * 60 * 60 * 1_000_000_000),
    },
    {
      principal: mockPrincipal,
      name: "Sheikh Abdurrahman Yusuf",
      role: Role.ShariahBoard,
      registeredAt: now - BigInt(90 * 24 * 60 * 60 * 1_000_000_000),
    },
    {
      principal: mockPrincipal,
      name: "Fatima Aliyu",
      role: Role.Beneficiary,
      registeredAt: now - BigInt(15 * 24 * 60 * 60 * 1_000_000_000),
    },
  ],

  getWaqf: async (id) => ({
    ...waqfAlNur,
    id,
  }),

  getCause: async (id) => ({
    ...causeEducation,
    id,
  }),

  createWaqf: async (req) => ({
    id: BigInt(99),
    name: req.name,
    description: req.description,
    corpusAmount: req.corpusAmount,
    isPerpetual: true,
    currency: req.currency,
    causeAllocations: req.causeAllocations,
    beneficiaries: [],
    beneficiaryEntries: req.beneficiaryEntries,
    instrumentType: req.instrumentType,
    waqfType: req.waqfType,
    coFounders: req.coFounders,
    successionNotes: req.successionNotes,
    portfolio: [],
    status: WaqfStatus.Draft,
    donorPrincipal: mockPrincipal,
    createdAt: now,
    updatedAt: now,
  }),

  createCause: async (req) => ({
    id: BigInt(99),
    name: req.name,
    description: req.description,
    impactMetricsLabel: req.impactMetricsLabel,
    category: req.category,
    currency: req.currency,
    riskProfile: req.riskProfile,
    fundingTarget: req.fundingTarget,
    status: CauseStatus.Draft,
    reviewNotes: "",
    createdAt: now,
    updatedAt: now,
    createdBy: mockPrincipal,
  }),

  addContribution: async (req) => ({
    id: BigInt(99),
    waqfId: req.waqfId,
    amount: req.amount,
    currency: req.currency,
    instrumentType: req.instrumentType,
    notes: req.notes,
    transactionId: req.transactionId,
    timestamp: now,
    paymentMethod: req.paymentMethod,
    paymentStatus: PaymentStatus.Completed,
    proofOfPaymentUrl: req.proofOfPaymentUrl,
    stripePaymentIntentId: undefined,
  }),

  updateContributionPaymentStatus: async (contributionId, status, proofUrl) => ({
    id: contributionId,
    waqfId: BigInt(1),
    amount: BigInt(1_000_000),
    currency: Currency.NGN,
    instrumentType: InstrumentType.Murabaha,
    notes: "Updated payment status.",
    transactionId: "TXN-001-MOCK",
    timestamp: now,
    paymentMethod: PaymentMethod.Card,
    paymentStatus: status,
    proofOfPaymentUrl: proofUrl ?? undefined,
    stripePaymentIntentId: undefined,
  }),

  approveContributionPayment: async (contributionId) => ({
    id: contributionId,
    waqfId: BigInt(1),
    amount: BigInt(1_000_000),
    currency: Currency.NGN,
    instrumentType: InstrumentType.Murabaha,
    notes: "Payment approved.",
    transactionId: "TXN-APPROVED-MOCK",
    timestamp: now,
    paymentMethod: PaymentMethod.BankTransferLocal,
    paymentStatus: PaymentStatus.Completed,
    proofOfPaymentUrl: undefined,
    stripePaymentIntentId: undefined,
  }),

  rejectContributionPayment: async (contributionId, _reason) => ({
    id: contributionId,
    waqfId: BigInt(1),
    amount: BigInt(1_000_000),
    currency: Currency.NGN,
    instrumentType: InstrumentType.Murabaha,
    notes: "Payment rejected.",
    transactionId: "TXN-REJECTED-MOCK",
    timestamp: now,
    paymentMethod: PaymentMethod.BankTransferLocal,
    paymentStatus: PaymentStatus.Failed,
    proofOfPaymentUrl: undefined,
    stripePaymentIntentId: undefined,
  }),

  listPendingBankTransfers: async () => [],

  approveCause: async (id, notes) => ({
    ...causeHealthcare,
    id,
    status: CauseStatus.Approved,
    reviewNotes: notes,
    updatedAt: now,
    reviewedBy: mockPrincipal,
  }),

  rejectCause: async (id, notes) => ({
    ...causeHealthcare,
    id,
    status: CauseStatus.Rejected,
    reviewNotes: notes,
    updatedAt: now,
    reviewedBy: mockPrincipal,
  }),

  approveWaqf: async (id, _notes) => ({
    ...waqfShifa,
    id,
    status: WaqfStatus.Active,
    updatedAt: now,
  }),

  rejectWaqf: async (id, _notes) => ({
    ...waqfShifa,
    id,
    status: WaqfStatus.Draft,
    updatedAt: now,
  }),

  submitCauseForReview: async (id) => ({
    ...causeSME,
    id,
    status: CauseStatus.UnderReview,
    updatedAt: now,
  }),

  submitWaqfForApproval: async (id) => ({
    ...waqfSME,
    id,
    status: WaqfStatus.PendingApproval,
    updatedAt: now,
  }),

  // ─── Disbursement methods ────────────────────────────────────────────────────
  listMyDisbursements: async () => [mockDisbursement],

  listDisbursementsByWaqf: async (_waqfId) => [mockDisbursement],

  getDisbursement: async (_id) => mockDisbursement,

  createDisbursement: async (req) => ({
    id: BigInt(99),
    waqfId: req.waqfId,
    beneficiaryPrincipal: req.beneficiaryPrincipal,
    amount: req.amount,
    currency: req.currency,
    notes: req.notes,
    disbursedAt: now,
    status: DisbursementStatus.Pending,
  }),

  completeDisbursement: async (id) => ({
    ...mockDisbursement,
    id,
    status: DisbursementStatus.Completed,
  }),

  // ─── Rebalance methods ───────────────────────────────────────────────────────
  listRebalancesByWaqf: async (_waqfId) => [mockRebalance],

  getRebalance: async (_id) => mockRebalance,

  proposeRebalance: async (req) => ({
    id: BigInt(99),
    waqfId: req.waqfId,
    proposedBy: mockPrincipal,
    proposedAt: now,
    instruments: req.instruments,
    status: RebalanceStatus.Proposed,
    triggerSource: TriggerSource.Manual,
    adminNotes: req.notes,
  }),

  approveRebalance: async (id, notes) => ({
    ...mockRebalance,
    id,
    status: RebalanceStatus.Approved,
    adminNotes: notes ?? undefined,
  }),

  executeRebalance: async (id) => ({
    ...mockRebalance,
    id,
    status: RebalanceStatus.Executed,
  }),

  // ─── Claims methods ──────────────────────────────────────────────────────────
  createClaim: async (waqfId, amount, currency) => ({
    id: BigInt(99),
    beneficiaryId: mockPrincipal,
    waqfId,
    amount,
    currency,
    status: ClaimStatus.Submitted,
    submissionDate: BigInt(Date.now()) * BigInt(1_000_000),
  }),

  getClaim: async (_claimId) => null,

  listClaims: async (_filterBene, _filterWaqf, _filterStatus) => [],

  reviewClaim: async (req) => ({
    id: req.claimId,
    beneficiaryId: mockPrincipal,
    waqfId: BigInt(1),
    amount: BigInt(50_000),
    currency: Currency.NGN,
    status:
      req.decision === ClaimDecision.Approve
        ? ClaimStatus.AdminApproved
        : ClaimStatus.Rejected,
    submissionDate: BigInt(Date.now()) * BigInt(1_000_000),
    rejectionNotes: req.decision === ClaimDecision.Reject ? req.notes : undefined,
  }),

  // ─── Appeals methods ─────────────────────────────────────────────────────────
  createAppeal: async (req) => ({
    id: BigInt(99),
    beneficiaryId: mockPrincipal,
    claimId: req.claimId,
    grounds: req.grounds,
    caseDescription: req.caseDescription,
    supportingNotes: req.supportingNotes,
    status: AppealStatus.Submitted,
    submissionDate: BigInt(Date.now()) * BigInt(1_000_000),
  }),

  getAppeal: async (_appealId) => null,

  listAppeals: async (_filterBene, _filterClaim, _filterStatus) => [],

  reviewAppeal: async (req) => ({
    id: req.appealId,
    beneficiaryId: mockPrincipal,
    claimId: BigInt(1),
    grounds: AppealGrounds.Other,
    caseDescription: "Mock case",
    status:
      req.decision === AppealDecision.Escalate
        ? AppealStatus.ShariahReview
        : AppealStatus.Resolved,
    submissionDate: BigInt(Date.now()) * BigInt(1_000_000),
    adminDecision: {
      decision: req.decision,
      deciderPrincipal: mockPrincipal,
      deciderRole: Role.Admin,
      notes: req.notes,
      timestamp: BigInt(Date.now()) * BigInt(1_000_000),
    },
  }),

  // ─── Rebalance trigger / config methods ─────────────────────────────────────
  getGlobalRebalanceConfig: async () => ({
    thresholds: [
      { instrumentType: InstrumentType.Sukuk, minPct: BigInt(30), maxPct: BigInt(60) },
      { instrumentType: InstrumentType.Murabaha, minPct: BigInt(20), maxPct: BigInt(50) },
      { instrumentType: InstrumentType.Ijara, minPct: BigInt(5), maxPct: BigInt(25) },
      { instrumentType: InstrumentType.Musharakah, minPct: BigInt(5), maxPct: BigInt(30) },
      { instrumentType: InstrumentType.CommodityMurabaha, minPct: BigInt(5), maxPct: BigInt(20) },
    ],
    updatedAt: now - BigInt(7 * 24 * 60 * 60 * 1_000_000_000),
    updatedBy: mockPrincipal,
  }),

  setGlobalRebalanceConfig: async (thresholds) => ({
    thresholds,
    updatedAt: now,
    updatedBy: mockPrincipal,
  }),

  runDriftCheck: async () => [
    {
      waqfId: BigInt(1),
      hasDrift: true,
      driftedInstruments: [InstrumentType.Ijara],
      proposalId: BigInt(99),
    },
    {
      waqfId: BigInt(2),
      hasDrift: false,
      driftedInstruments: [],
    },
  ],

  listTriggerHistory: async (_waqfId) => [
    {
      id: BigInt(1),
      waqfId: BigInt(1),
      detectedAt: now - BigInt(20 * 24 * 60 * 60 * 1_000_000_000),
      driftedInstruments: [InstrumentType.Ijara],
      triggerSource: TriggerSource.Automated,
      proposalId: BigInt(1),
    },
  ],

  // ─── Yield Forecasting methods ───────────────────────────────────────────────
  getYieldAssumptions: async () => ({
    assumptions: [
      { instrumentType: InstrumentType.Sukuk, conservativeYieldPct: 5.0, moderateYieldPct: 7.0, aggressiveYieldPct: 9.5 },
      { instrumentType: InstrumentType.Murabaha, conservativeYieldPct: 4.5, moderateYieldPct: 6.5, aggressiveYieldPct: 9.0 },
      { instrumentType: InstrumentType.Ijara, conservativeYieldPct: 4.8, moderateYieldPct: 6.8, aggressiveYieldPct: 9.2 },
      { instrumentType: InstrumentType.Musharakah, conservativeYieldPct: 5.5, moderateYieldPct: 8.0, aggressiveYieldPct: 11.5 },
      { instrumentType: InstrumentType.CommodityMurabaha, conservativeYieldPct: 4.2, moderateYieldPct: 6.0, aggressiveYieldPct: 8.5 },
    ],
    updatedAt: now - BigInt(7 * 24 * 60 * 60 * 1_000_000_000),
    updatedBy: mockPrincipal,
  }),

  setYieldAssumptions: async (_assumptions) => ({
    __kind__: "ok" as const,
    ok: null,
  }),

  getWaqfForecast: async (_waqfId) => {
    const pts: ForecastDataPoint[] = [];
    let corpus = BigInt(500_000_000);
    for (let yr = 1; yr <= 25; yr++) {
      const cYield = BigInt(Math.round(Number(corpus) * 0.05));
      const mYield = BigInt(Math.round(Number(corpus) * 0.07));
      const aYield = BigInt(Math.round(Number(corpus) * 0.095));
      corpus = corpus + mYield;
      pts.push({ year: BigInt(yr), conservativeYield: cYield, moderateYield: mYield, aggressiveYield: aYield, corpusValue: corpus });
    }
    return {
      waqfId: BigInt(1),
      waqfName: "Al-Noor Education Waqf",
      horizonYears: BigInt(25),
      dataPoints: pts,
      generatedAt: now,
      conservativeAnnualPct: 5.0,
      moderateAnnualPct: 7.0,
      aggressiveAnnualPct: 9.5,
    };
  },

  getAggregateForecast: async () => {
    const pts: ForecastDataPoint[] = [];
    let corpus = BigInt(3_750_000_000);
    for (let yr = 1; yr <= 25; yr++) {
      const cYield = BigInt(Math.round(Number(corpus) * 0.0483));
      const mYield = BigInt(Math.round(Number(corpus) * 0.0683));
      const aYield = BigInt(Math.round(Number(corpus) * 0.0933));
      corpus = corpus + mYield;
      pts.push({ year: BigInt(yr), conservativeYield: cYield, moderateYield: mYield, aggressiveYield: aYield, corpusValue: corpus });
    }
    return {
      totalActiveWaqfs: BigInt(3),
      horizonYears: BigInt(25),
      dataPoints: pts,
      generatedAt: now,
      conservativeAnnualPct: 4.83,
      moderateAnnualPct: 6.83,
      aggressiveAnnualPct: 9.33,
    };
  },

  recalculateForecasts: async () => ({
    __kind__: "ok" as const,
    ok: BigInt(3),
  }),

  getSuccessionRules: async (_waqfId) => ({
    waqfId: _waqfId,
    lastUpdated: now,
    lastUpdatedBy: mockPrincipal,
    primaryHeir: {
      name: "Fatimah Al-Rashid",
      relationship: "Daughter",
      contact: "fatimah@example.com",
      status: HeirStatus.Active,
    },
    backupHeir: {
      name: "Ibrahim Al-Rashid",
      relationship: "Son",
      contact: "ibrahim@example.com",
      status: HeirStatus.Active,
    },
  }),

  setSuccessionRules: async (_waqfId, primaryHeir, backupHeir) => ({
    __kind__: "ok" as const,
    ok: {
      waqfId: _waqfId,
      lastUpdated: now,
      lastUpdatedBy: mockPrincipal,
      primaryHeir: primaryHeir ?? undefined,
      backupHeir: backupHeir ?? undefined,
    },
  }),

  listSuccessionEvents: async (_waqfId) => [
    {
      waqfId: _waqfId,
      adminPrincipal: mockPrincipal,
      heirName: "Fatimah Al-Rashid",
      heirRole: HeirRole.Primary,
      eventType: SuccessionEventType.HeirDesignated,
      timestamp: now - BigInt(14 * 24 * 60 * 60 * 1_000_000_000),
      notes: "Primary heir designated at waqf creation.",
    },
    {
      waqfId: _waqfId,
      adminPrincipal: mockPrincipal,
      heirName: "Ibrahim Al-Rashid",
      heirRole: HeirRole.Backup,
      eventType: SuccessionEventType.NewBackupDesignated,
      timestamp: now - BigInt(7 * 24 * 60 * 60 * 1_000_000_000),
      notes: "Backup heir designated by donor.",
    },
  ],

  confirmHeirDeceased: async (_waqfId, _heirRole, _notes) => ({
    __kind__: "ok" as const,
    ok: {
      waqfId: _waqfId,
      lastUpdated: now,
      lastUpdatedBy: mockPrincipal,
      primaryHeir: {
        name: "Ibrahim Al-Rashid",
        relationship: "Son",
        contact: "ibrahim@example.com",
        status: HeirStatus.Active,
      },
      backupHeir: undefined,
    },
  }),

  // ─── Dispute methods ─────────────────────────────────────────────────────────
  createDispute: async (req) => ({
    id: BigInt(99),
    waqfId: req.waqfId,
    raisedBy: mockPrincipal,
    title: req.title,
    description: req.description,
    evidence: req.evidence,
    status: DisputeStatus.Open,
    createdAt: now,
    updatedAt: now,
  }),

  getDispute: async (_disputeId) => ({
    id: BigInt(1),
    waqfId: BigInt(3),
    raisedBy: mockPrincipal,
    title: "Yield Allocation Disagreement",
    description: "Co-donor disputes the current yield allocation to causes, arguing it exceeds the agreed-upon limits.",
    evidence: "Original waqf deed, signed agreement from Muharram 1446.",
    status: DisputeStatus.Mediation,
    mediationNotes: "Admin reviewed the deed and is attempting mediation with both co-donors.",
    createdAt: now - BigInt(7 * 24 * 60 * 60 * 1_000_000_000),
    updatedAt: now - BigInt(1 * 24 * 60 * 60 * 1_000_000_000),
  }),

  listDisputes: async (_filterWaqf, _filterRaisedBy, _filterStatus) => [
    {
      id: BigInt(1),
      waqfId: BigInt(4),
      raisedBy: mockPrincipal,
      title: "Yield Allocation to Causes Exceeds Agreed Limit",
      description: "The current yield allocation of 50% to each cause exceeds the 40% cap agreed in the original co-donor agreement signed on 10 Rabi' al-Awwal 1446. This has reduced the reinvestment buffer below the minimum threshold.",
      evidence: "Original co-donor agreement (signed 10 Rabi' al-Awwal 1446), waqf deed clause 7(b), and Q3 yield distribution report showing 58% to causes.",
      status: DisputeStatus.Mediation,
      mediationNotes: "Admin has reviewed the original deed and confirmed the 40% cap clause. Both co-donors have been contacted. A mediation session is scheduled for next week.",
      createdAt: now - BigInt(7 * 24 * 60 * 60 * 1_000_000_000),
      updatedAt: now - BigInt(1 * 24 * 60 * 60 * 1_000_000_000),
    },
    {
      id: BigInt(2),
      waqfId: BigInt(4),
      raisedBy: mockPrincipal,
      title: "Investment Instrument Outside Agreed Risk Profile",
      description: "The addition of Musharakah Ventures to the portfolio was not approved by all co-donors as required by clause 12(a) of our agreement. This instrument carries an Aggressive risk profile, while the waqf was constituted as Conservative.",
      evidence: "Email correspondence dated 15 Safar 1447, waqf deed clause 12(a), and portfolio rebalancing log from 2 Rabi' al-Awwal 1447.",
      status: DisputeStatus.Escalated,
      mediationNotes: "Admin mediation failed to resolve the disagreement. Escalated to Shariah Board for a binding ruling.",
      createdAt: now - BigInt(14 * 24 * 60 * 60 * 1_000_000_000),
      updatedAt: now - BigInt(3 * 24 * 60 * 60 * 1_000_000_000),
    },
    {
      id: BigInt(3),
      waqfId: BigInt(5),
      raisedBy: mockPrincipal,
      title: "Unilateral Cause Substitution Without Co-Donor Consent",
      description: "The Rural Healthcare Access cause was substituted for the Halal SME Microfinance cause without the required unanimous co-donor consent. This changes the social impact mandate of the waqf unilaterally.",
      evidence: "Original waqf registration record listing Halal SME Microfinance as the sole cause, and the admin log showing the substitution on 22 Jumada I 1447.",
      status: DisputeStatus.Open,
      createdAt: now - BigInt(2 * 24 * 60 * 60 * 1_000_000_000),
      updatedAt: now - BigInt(2 * 24 * 60 * 60 * 1_000_000_000),
    },
    {
      id: BigInt(4),
      waqfId: BigInt(5),
      raisedBy: mockPrincipal,
      title: "Delayed Quarterly Disbursement — Q2 1447",
      description: "The Q2 1447 disbursement to beneficiaries was not processed within the 7-day window specified in the waqf deed. Co-donor requests a formal explanation and commitment to timely future disbursements.",
      evidence: "Disbursement schedule in waqf deed clause 9(c), and the ledger showing Q2 disbursement processed 19 days after the due date.",
      status: DisputeStatus.Resolved,
      mediationNotes: "Admin confirmed the delay was due to Shariah Board availability for claim co-signature. A new expedited review protocol has been introduced.",
      rulingNotes: "Shariah Board confirms the delay was procedural, not a breach of Shariah compliance. The new protocol satisfies the co-donor's concern. No further action required.",
      createdAt: now - BigInt(30 * 24 * 60 * 60 * 1_000_000_000),
      updatedAt: now - BigInt(10 * 24 * 60 * 60 * 1_000_000_000),
    },
  ],

  reviewDisputeAdmin: async (req) => ({
    id: req.disputeId,
    waqfId: BigInt(3),
    raisedBy: mockPrincipal,
    title: "Yield Allocation Disagreement",
    description: "Co-donor disputes the current yield allocation to causes.",
    evidence: "Original waqf deed.",
    status:
      req.decision === DisputeDecision.Escalate
        ? DisputeStatus.Escalated
        : req.decision === DisputeDecision.Resolve
          ? DisputeStatus.Resolved
          : DisputeStatus.Mediation,
    mediationNotes: req.decision === DisputeDecision.Mediate ? req.notes : undefined,
    createdAt: now - BigInt(7 * 24 * 60 * 60 * 1_000_000_000),
    updatedAt: now,
  }),

  reviewDisputeShariah: async (req) => ({
    id: req.disputeId,
    waqfId: BigInt(3),
    raisedBy: mockPrincipal,
    title: "Yield Allocation Disagreement",
    description: "Co-donor disputes the current yield allocation to causes.",
    evidence: "Original waqf deed.",
    status: req.decision === DisputeDecision.Resolve ? DisputeStatus.Resolved : DisputeStatus.Closed,
    rulingNotes: req.notes,
    rulingBy: mockPrincipal,
    createdAt: now - BigInt(7 * 24 * 60 * 60 * 1_000_000_000),
    updatedAt: now,
  }),

  // ─── Advanced Forecast Analysis methods ──────────────────────────────────────
  getSensitivityAnalysis: async (_waqfId, instrument) =>
    SAMPLE_SENSITIVITY.filter((s) => s.instrument === instrument),

  createWhatIfScenario: async (waqfId, name, customAssumptions) => ({
    id: `scenario-${Date.now()}`,
    waqfId,
    name,
    customAssumptions,
    createdAt: now,
    forecast: {
      waqfId: BigInt(1),
      waqfName: "Al-Noor Education Waqf",
      horizonYears: BigInt(25),
      dataPoints: (() => {
        const pts: ForecastDataPoint[] = [];
        let corpus = BigInt(500_000_000);
        for (let yr = 1; yr <= 25; yr++) {
          const blended = customAssumptions.reduce((a, x) => a + x.moderateYieldPct, 0) / customAssumptions.length;
          const mYield = BigInt(Math.round(Number(corpus) * (blended / 100)));
          corpus = corpus + mYield;
          pts.push({ year: BigInt(yr), conservativeYield: mYield, moderateYield: mYield, aggressiveYield: mYield, corpusValue: corpus });
        }
        return pts;
      })(),
      generatedAt: now,
      conservativeAnnualPct: 5.0,
      moderateAnnualPct: 7.0,
      aggressiveAnnualPct: 9.5,
    },
  }),

  listWhatIfScenarios: async (waqfId) =>
    SAMPLE_WHAT_IF_SCENARIOS.filter((s) => s.waqfId === waqfId),

  deleteWhatIfScenario: async (_scenarioId) => undefined,

  getCorpusPreservationMetrics: async (_waqfId) => SAMPLE_CORPUS_PRESERVATION,

  getInstrumentBreakdown: async (_waqfId) => SAMPLE_INSTRUMENT_BREAKDOWN,

  getHistoricalForecastComparison: async (_waqfId) => SAMPLE_HISTORICAL_COMPARISON,

  calculateBreakevenYield: async (_waqfId, operationalCost, beneficiaryDist) => ({
    ...SAMPLE_BREAKEVEN_RESULT,
    annualOperationalCost: operationalCost,
    annualBeneficiaryDist: beneficiaryDist,
  }),
};
