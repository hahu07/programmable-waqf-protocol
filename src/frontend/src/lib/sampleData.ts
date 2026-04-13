import type {
  Appeal,
  AuditEntry,
  Cause,
  Claim,
  Contribution,
  Disbursement,
  Dispute,
  GlobalRebalanceConfig,
  InvestmentEntry,
  RebalanceRecord,
  RebalanceTriggerRecord,
  SuccessionEvent,
  SuccessionRules,
  UserProfile,
  Waqf,
} from "../types";
import {
  ActionType,
  AppealDecision,
  AppealGrounds,
  AppealStatus,
  CauseCategory,
  CauseStatus,
  ClaimStatus,
  Currency,
  DisbursementStatus,
  DisputeStatus,
  EntityType,
  InstrumentType,
  PaymentMethod,
  PaymentStatus,
  RebalanceStatus,
  Role,
  TriggerSource,
  WaqfStatus,
  WaqfType,
} from "../types";

const MOCK_PRINCIPAL = {
  toText: () => "aaaaa-aa",
  isAnonymous: () => false,
  toUint8Array: () => new Uint8Array(),
  compareTo: () => "eq" as const,
  toJSON: () => "aaaaa-aa",
  toString: () => "aaaaa-aa",
} as unknown as import("@icp-sdk/core/principal").Principal;

const MOCK_PRINCIPAL_2 = {
  toText: () => "bbbbb-bb",
  isAnonymous: () => false,
  toUint8Array: () => new Uint8Array(),
  compareTo: () => "eq" as const,
  toJSON: () => "bbbbb-bb",
  toString: () => "bbbbb-bb",
} as unknown as import("@icp-sdk/core/principal").Principal;

const MOCK_PRINCIPAL_3 = {
  toText: () => "ccccc-cc",
  isAnonymous: () => false,
  toUint8Array: () => new Uint8Array(),
  compareTo: () => "eq" as const,
  toJSON: () => "ccccc-cc",
  toString: () => "ccccc-cc",
} as unknown as import("@icp-sdk/core/principal").Principal;

const NOW = BigInt(Date.now()) * BigInt(1_000_000);
const DAY = BigInt(86_400_000_000_000);

const SAMPLE_PORTFOLIO: InvestmentEntry[] = [
  {
    instrumentType: InstrumentType.Sukuk,
    amountInvested: BigInt(200_000_000),
    currency: Currency.NGN,
    dateInvested: NOW - DAY * BigInt(100),
    currentValue: BigInt(218_500_000),
    yieldAccrued: BigInt(18_500_000),
  },
  {
    instrumentType: InstrumentType.Murabaha,
    amountInvested: BigInt(150_000_000),
    currency: Currency.NGN,
    dateInvested: NOW - DAY * BigInt(80),
    currentValue: BigInt(161_200_000),
    yieldAccrued: BigInt(11_200_000),
  },
  {
    instrumentType: InstrumentType.Ijara,
    amountInvested: BigInt(80_000_000),
    currency: Currency.NGN,
    dateInvested: NOW - DAY * BigInt(60),
    currentValue: BigInt(84_800_000),
    yieldAccrued: BigInt(4_800_000),
  },
];

const SAMPLE_PORTFOLIO_USD: InvestmentEntry[] = [
  {
    instrumentType: InstrumentType.Sukuk,
    amountInvested: BigInt(500_000),
    currency: Currency.USD,
    dateInvested: NOW - DAY * BigInt(90),
    currentValue: BigInt(541_000),
    yieldAccrued: BigInt(41_000),
  },
  {
    instrumentType: InstrumentType.Musharakah,
    amountInvested: BigInt(300_000),
    currency: Currency.USD,
    dateInvested: NOW - DAY * BigInt(75),
    currentValue: BigInt(324_000),
    yieldAccrued: BigInt(24_000),
  },
];

export function generateSampleWaqfs(): Waqf[] {
  return [
    {
      id: BigInt(1),
      name: "Al-Noor Education Waqf",
      description:
        "A perpetual endowment dedicated to funding scholarships for underprivileged students across West Africa, providing access to quality Islamic and secular education.",
      corpusAmount: BigInt(500_000_000),
      currency: Currency.NGN,
      isPerpetual: true,
      waqfType: WaqfType.Business,
      instrumentType: InstrumentType.Sukuk,
      status: WaqfStatus.Active,
      donorPrincipal: MOCK_PRINCIPAL,
      causeAllocations: [
        { causeId: BigInt(1), percentage: BigInt(70) },
        { causeId: BigInt(2), percentage: BigInt(30) },
      ],
      beneficiaries: [
        {
          name: "Fatimah Ibrahim",
          relationship: "Community Scholar",
          allocationPct: BigInt(40),
        },
        {
          name: "Hassan Musa",
          relationship: "Orphan Student",
          allocationPct: BigInt(60),
        },
      ],
      beneficiaryEntries: [
        {
          __kind__: "Named" as const,
          Named: {
            name: "Fatimah Ibrahim",
            relationship: "Community Scholar",
            allocationPct: BigInt(40),
          },
        },
        {
          __kind__: "Named" as const,
          Named: {
            name: "Hassan Musa",
            relationship: "Orphan Student",
            allocationPct: BigInt(60),
          },
        },
      ],
      portfolio: SAMPLE_PORTFOLIO,
      coFounders: [],
      successionNotes: undefined,
      createdAt: NOW - DAY * BigInt(120),
      updatedAt: NOW - DAY * BigInt(80),
      lastContributedAt: NOW - DAY * BigInt(5),
    },
    {
      id: BigInt(2),
      name: "Baitul Shifa Healthcare Waqf",
      description:
        "Dedicated to providing free and subsidised medical care to indigent communities in Northern Nigeria, including dialysis, cancer screening, and maternal health.",
      corpusAmount: BigInt(1_200_000),
      currency: Currency.USD,
      isPerpetual: true,
      waqfType: WaqfType.Business,
      instrumentType: InstrumentType.Murabaha,
      status: WaqfStatus.PendingApproval,
      donorPrincipal: MOCK_PRINCIPAL,
      causeAllocations: [{ causeId: BigInt(3), percentage: BigInt(100) }],
      beneficiaries: [
        {
          name: "General Public",
          relationship: "Community Beneficiaries",
          allocationPct: BigInt(100),
        },
      ],
      beneficiaryEntries: [
        {
          __kind__: "Category" as const,
          Category: {
            categoryName: "Poor People",
            allocationPercent: BigInt(100),
          },
        },
      ],
      portfolio: SAMPLE_PORTFOLIO_USD,
      coFounders: [],
      successionNotes: undefined,
      createdAt: NOW - DAY * BigInt(14),
      updatedAt: NOW - DAY * BigInt(12),
      lastContributedAt: undefined,
    },
    {
      id: BigInt(3),
      name: "Taqwa SME Growth Waqf",
      description:
        "Supports Shariah-compliant micro-financing for Muslim-owned small and medium enterprises, providing Murabaha-based working capital facilities.",
      corpusAmount: BigInt(800_000),
      currency: Currency.GBP,
      isPerpetual: true,
      waqfType: WaqfType.Business,
      instrumentType: InstrumentType.Musharakah,
      status: WaqfStatus.Draft,
      donorPrincipal: MOCK_PRINCIPAL,
      causeAllocations: [{ causeId: BigInt(4), percentage: BigInt(100) }],
      beneficiaries: [
        {
          name: "SME Entrepreneurs",
          relationship: "Business Owners",
          allocationPct: BigInt(100),
        },
      ],
      beneficiaryEntries: [
        {
          __kind__: "Category" as const,
          Category: {
            categoryName: "SME Entrepreneurs",
            allocationPercent: BigInt(100),
          },
        },
      ],
      portfolio: [],
      coFounders: [],
      successionNotes: undefined,
      createdAt: NOW - DAY * BigInt(3),
      updatedAt: NOW - DAY * BigInt(3),
      lastContributedAt: undefined,
    },
    {
      id: BigInt(4),
      name: "Rahma Maternal & Child Health Waqf",
      description:
        "A perpetual endowment funding maternal care, child nutrition, and immunisation programmes across rural communities in the Sahel region.",
      corpusAmount: BigInt(350_000),
      currency: Currency.EUR,
      isPerpetual: true,
      waqfType: WaqfType.Business,
      instrumentType: InstrumentType.Ijara,
      status: WaqfStatus.Active,
      donorPrincipal: MOCK_PRINCIPAL,
      causeAllocations: [{ causeId: BigInt(3), percentage: BigInt(100) }],
      beneficiaries: [
        {
          name: "Rural Mothers & Children",
          relationship: "Community Beneficiaries",
          allocationPct: BigInt(100),
        },
      ],
      beneficiaryEntries: [
        {
          __kind__: "Category" as const,
          Category: {
            categoryName: "Poor People",
            allocationPercent: BigInt(100),
          },
        },
      ],
      portfolio: [],
      coFounders: [],
      successionNotes: undefined,
      createdAt: NOW - DAY * BigInt(200),
      updatedAt: NOW - DAY * BigInt(193),
      lastContributedAt: NOW - DAY * BigInt(45),
    },
    {
      id: BigInt(5),
      name: "Maktab Al-Furqan Literacy Waqf",
      description:
        "A completed 10-year waqf that funded Quranic literacy centres across Lagos, Kano, and Abuja, enrolling over 4,000 students annually.",
      corpusAmount: BigInt(120_000_000),
      currency: Currency.NGN,
      isPerpetual: true,
      waqfType: WaqfType.Business,
      instrumentType: InstrumentType.CommodityMurabaha,
      status: WaqfStatus.Closed,
      donorPrincipal: MOCK_PRINCIPAL,
      causeAllocations: [{ causeId: BigInt(2), percentage: BigInt(100) }],
      beneficiaries: [
        {
          name: "Maktab Students",
          relationship: "Enrolled Children",
          allocationPct: BigInt(100),
        },
      ],
      beneficiaryEntries: [
        {
          __kind__: "Named" as const,
          Named: {
            name: "Maktab Students",
            relationship: "Enrolled Children",
            allocationPct: BigInt(100),
          },
        },
      ],
      portfolio: [],
      coFounders: [],
      successionNotes: undefined,
      createdAt: NOW - DAY * BigInt(3650),
      updatedAt: NOW - DAY * BigInt(365),
      lastContributedAt: NOW - DAY * BigInt(365),
    },
    {
      id: BigInt(6),
      name: "Al-Barakah Family Heritage Waqf",
      description:
        "A family waqf preserving ancestral assets for future generations of the Al-Hassan family, with dedicated allocations for education, healthcare, and housing.",
      corpusAmount: BigInt(2_500_000),
      currency: Currency.USD,
      isPerpetual: true,
      waqfType: WaqfType.Family,
      instrumentType: InstrumentType.Sukuk,
      status: WaqfStatus.Active,
      donorPrincipal: MOCK_PRINCIPAL,
      causeAllocations: [
        { causeId: BigInt(1), percentage: BigInt(50) },
        { causeId: BigInt(3), percentage: BigInt(50) },
      ],
      beneficiaries: [
        {
          name: "Ibrahim Al-Hassan",
          relationship: "Son",
          allocationPct: BigInt(30),
        },
        {
          name: "Maryam Al-Hassan",
          relationship: "Daughter",
          allocationPct: BigInt(30),
        },
        {
          name: "Extended Family",
          relationship: "Family Members",
          allocationPct: BigInt(40),
        },
      ],
      beneficiaryEntries: [
        {
          __kind__: "Named" as const,
          Named: {
            name: "Ibrahim Al-Hassan",
            relationship: "Son",
            allocationPct: BigInt(30),
          },
        },
        {
          __kind__: "Named" as const,
          Named: {
            name: "Maryam Al-Hassan",
            relationship: "Daughter",
            allocationPct: BigInt(30),
          },
        },
        {
          __kind__: "Category" as const,
          Category: {
            categoryName: "Extended Family",
            allocationPercent: BigInt(40),
          },
        },
      ],
      portfolio: SAMPLE_PORTFOLIO_USD,
      coFounders: [],
      successionNotes:
        "Upon the death of the founding donor, management passes to the eldest son Ibrahim. In his absence, the Board of Trustees (comprising all adult children) shall govern by majority consensus. The corpus shall never be dissolved — only the annual yield is distributed to named beneficiaries in the proportions stated.",
      createdAt: NOW - DAY * BigInt(300),
      updatedAt: NOW - DAY * BigInt(250),
      lastContributedAt: NOW - DAY * BigInt(60),
    },
    {
      id: BigInt(8),
      name: "Al-Rashid Family Legacy Waqf",
      description:
        "A multi-generational family waqf preserving the Al-Rashid heritage through Shariah-compliant investments, with yield dedicated to education and health for descendants across three continents.",
      corpusAmount: BigInt(1_800_000),
      currency: Currency.USD,
      isPerpetual: true,
      waqfType: WaqfType.Family,
      instrumentType: InstrumentType.Sukuk,
      status: WaqfStatus.Active,
      donorPrincipal: MOCK_PRINCIPAL_2,
      causeAllocations: [
        { causeId: BigInt(1), percentage: BigInt(60) },
        { causeId: BigInt(2), percentage: BigInt(40) },
      ],
      beneficiaries: [
        {
          name: "Yusuf Al-Rashid",
          relationship: "Eldest Son",
          allocationPct: BigInt(40),
        },
        {
          name: "Fatimah Al-Rashid",
          relationship: "Daughter",
          allocationPct: BigInt(35),
        },
        {
          name: "Al-Rashid Grandchildren",
          relationship: "Future Generations",
          allocationPct: BigInt(25),
        },
      ],
      beneficiaryEntries: [
        {
          __kind__: "Named" as const,
          Named: {
            name: "Yusuf Al-Rashid",
            relationship: "Eldest Son",
            allocationPct: BigInt(40),
          },
        },
        {
          __kind__: "Named" as const,
          Named: {
            name: "Fatimah Al-Rashid",
            relationship: "Daughter",
            allocationPct: BigInt(35),
          },
        },
        {
          __kind__: "Category" as const,
          Category: {
            categoryName: "Al-Rashid Grandchildren",
            allocationPercent: BigInt(25),
          },
        },
      ],
      portfolio: SAMPLE_PORTFOLIO_USD,
      coFounders: [],
      successionNotes:
        "Management of this waqf passes to the eldest living male descendant upon the founding donor's passing. In the absence of a male heir, the eldest female descendant shall serve as trustee. The corpus shall remain perpetual and intact; only annual yield is distributed per the stated allocation.",
      createdAt: NOW - DAY * BigInt(150),
      updatedAt: NOW - DAY * BigInt(140),
      lastContributedAt: NOW - DAY * BigInt(20),
    },
    {
      id: BigInt(7),
      name: "Ummah Clean Water Joint Waqf",
      description:
        "A joint endowment co-founded by three philanthropists to fund borehole drilling, solar water pumps, and sanitation infrastructure across rural West Africa.",
      corpusAmount: BigInt(750_000),
      currency: Currency.GBP,
      isPerpetual: true,
      waqfType: WaqfType.Joint,
      instrumentType: InstrumentType.Murabaha,
      status: WaqfStatus.Active,
      donorPrincipal: MOCK_PRINCIPAL,
      causeAllocations: [{ causeId: BigInt(4), percentage: BigInt(100) }],
      beneficiaries: [
        {
          name: "Rural Communities",
          relationship: "Water Programme Beneficiaries",
          allocationPct: BigInt(100),
        },
      ],
      beneficiaryEntries: [
        {
          __kind__: "Category" as const,
          Category: {
            categoryName: "Poor People",
            allocationPercent: BigInt(100),
          },
        },
      ],
      portfolio: [],
      coFounders: [
        "Co-Founder: Alhaji Musa Dankwambo",
        "Co-Founder: Dr. Aisha Bello",
      ],
      successionNotes: undefined,
      createdAt: NOW - DAY * BigInt(180),
      updatedAt: NOW - DAY * BigInt(170),
      lastContributedAt: NOW - DAY * BigInt(30),
    },
  ];
}

export function generateSampleCauses(): Cause[] {
  return [
    {
      id: BigInt(1),
      name: "Islamic Education Scholarships",
      description:
        "Provide full scholarships covering tuition, accommodation, and living expenses for outstanding students at accredited Islamic universities.",
      category: CauseCategory.Education,
      fundingTarget: BigInt(250_000_000),
      impactMetricsLabel: "Scholars Funded per Year",
      status: CauseStatus.Approved,
      currency: Currency.NGN,
      riskProfile: "Conservative" as Cause["riskProfile"],
      createdBy: MOCK_PRINCIPAL,
      reviewedBy: MOCK_PRINCIPAL,
      createdAt: NOW - DAY * BigInt(200),
      updatedAt: NOW - DAY * BigInt(195),
      reviewNotes:
        "Meets all Shariah compliance requirements. Approved unanimously.",
    },
    {
      id: BigInt(2),
      name: "Quranic Literacy Programme",
      description:
        "Fund community maktabs and Quran recitation centres, providing Tajweed instruction and Hifz programmes for children aged 6–16.",
      category: CauseCategory.Education,
      fundingTarget: BigInt(80_000_000),
      impactMetricsLabel: "Students Enrolled per Cycle",
      status: CauseStatus.Approved,
      currency: Currency.NGN,
      riskProfile: "Conservative" as Cause["riskProfile"],
      createdBy: MOCK_PRINCIPAL,
      reviewedBy: MOCK_PRINCIPAL,
      createdAt: NOW - DAY * BigInt(180),
      updatedAt: NOW - DAY * BigInt(175),
      reviewNotes: "Strong community impact. Approved.",
    },
    {
      id: BigInt(3),
      name: "Free Dialysis & Renal Care",
      description:
        "Operate dialysis centres providing free treatment sessions to indigent patients with end-stage renal disease across three states.",
      category: CauseCategory.Healthcare,
      fundingTarget: BigInt(500_000),
      impactMetricsLabel: "Patients Treated per Month",
      status: CauseStatus.UnderReview,
      currency: Currency.USD,
      riskProfile: "Moderate" as Cause["riskProfile"],
      createdBy: MOCK_PRINCIPAL,
      reviewedBy: undefined,
      createdAt: NOW - DAY * BigInt(10),
      updatedAt: NOW - DAY * BigInt(10),
      reviewNotes: "",
    },
    {
      id: BigInt(4),
      name: "Halal SME Financing Window",
      description:
        "Provide Murabaha-structured working capital to Muslim-owned SMEs in manufacturing, trade, and services sectors.",
      category: CauseCategory.SMEFinancing,
      fundingTarget: BigInt(1_000_000),
      impactMetricsLabel: "Businesses Financed per Quarter",
      status: CauseStatus.Draft,
      currency: Currency.GBP,
      riskProfile: "Moderate" as Cause["riskProfile"],
      createdBy: MOCK_PRINCIPAL,
      reviewedBy: undefined,
      createdAt: NOW - DAY * BigInt(2),
      updatedAt: NOW - DAY * BigInt(2),
      reviewNotes: "",
    },
  ];
}

export function generateSampleAuditEntries(): AuditEntry[] {
  return [
    {
      id: BigInt(1),
      timestamp: NOW - DAY * BigInt(120),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.Donor,
      action: ActionType.Created,
      entityType: EntityType.Waqf,
      entityId: BigInt(1),
      entityName: "Al-Noor Education Waqf",
      notes: "Waqf created with initial corpus of ₦500,000,000.",
    },
    {
      id: BigInt(2),
      timestamp: NOW - DAY * BigInt(118),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.Donor,
      action: ActionType.Submitted,
      entityType: EntityType.Waqf,
      entityId: BigInt(1),
      entityName: "Al-Noor Education Waqf",
      notes: "Submitted for Shariah Board approval.",
    },
    {
      id: BigInt(3),
      timestamp: NOW - DAY * BigInt(115),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.ShariahBoard,
      action: ActionType.Approved,
      entityType: EntityType.Waqf,
      entityId: BigInt(1),
      entityName: "Al-Noor Education Waqf",
      notes:
        "Approved unanimously. Compliant with Waqf Act 2010 and AAOIFI standards.",
    },
    {
      id: BigInt(4),
      timestamp: NOW - DAY * BigInt(200),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.Admin,
      action: ActionType.Created,
      entityType: EntityType.Cause,
      entityId: BigInt(1),
      entityName: "Islamic Education Scholarships",
      notes: "Cause created and submitted for Shariah review.",
    },
    {
      id: BigInt(5),
      timestamp: NOW - DAY * BigInt(195),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.ShariahBoard,
      action: ActionType.Approved,
      entityType: EntityType.Cause,
      entityId: BigInt(1),
      entityName: "Islamic Education Scholarships",
      notes: "Meets all Shariah compliance requirements. Approved unanimously.",
    },
    {
      id: BigInt(6),
      timestamp: NOW - DAY * BigInt(5),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.Donor,
      action: ActionType.Created,
      entityType: EntityType.Contribution,
      entityId: BigInt(1),
      entityName: "Al-Noor Education Waqf",
      notes:
        "Contribution of ₦25,000,000 received. Transaction ID: TXN-2026-00423.",
    },
    {
      id: BigInt(7),
      timestamp: NOW - DAY * BigInt(14),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.Donor,
      action: ActionType.Created,
      entityType: EntityType.Waqf,
      entityId: BigInt(2),
      entityName: "Baitul Shifa Healthcare Waqf",
      notes: "Waqf created with initial corpus of $1,200,000.",
    },
    {
      id: BigInt(8),
      timestamp: NOW - DAY * BigInt(12),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.Donor,
      action: ActionType.Submitted,
      entityType: EntityType.Waqf,
      entityId: BigInt(2),
      entityName: "Baitul Shifa Healthcare Waqf",
      notes: "Submitted for Shariah Board approval.",
    },
    {
      id: BigInt(9),
      timestamp: NOW - DAY * BigInt(180),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.Admin,
      action: ActionType.Created,
      entityType: EntityType.Cause,
      entityId: BigInt(2),
      entityName: "Quranic Literacy Programme",
      notes: "Cause created and submitted for Shariah Board review.",
    },
    {
      id: BigInt(10),
      timestamp: NOW - DAY * BigInt(175),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.ShariahBoard,
      action: ActionType.Approved,
      entityType: EntityType.Cause,
      entityId: BigInt(2),
      entityName: "Quranic Literacy Programme",
      notes: "Strong community impact confirmed. Approved.",
    },
    {
      id: BigInt(11),
      timestamp: NOW - DAY * BigInt(30),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.Donor,
      action: ActionType.Created,
      entityType: EntityType.Contribution,
      entityId: BigInt(1),
      entityName: "Al-Noor Education Waqf",
      notes:
        "Contribution of ₦50,000,000 received. Transaction ID: TXN-2026-00187.",
    },
    {
      id: BigInt(12),
      timestamp: NOW - DAY * BigInt(90),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.Donor,
      action: ActionType.Created,
      entityType: EntityType.Contribution,
      entityId: BigInt(1),
      entityName: "Al-Noor Education Waqf",
      notes:
        "Contribution of ₦100,000,000 received. Transaction ID: TXN-2025-00912.",
    },
    {
      id: BigInt(13),
      timestamp: NOW - DAY * BigInt(10),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.Admin,
      action: ActionType.Created,
      entityType: EntityType.Cause,
      entityId: BigInt(3),
      entityName: "Free Dialysis & Renal Care",
      notes: "Cause submitted to Shariah Board for compliance review.",
    },
    {
      id: BigInt(14),
      timestamp: NOW - DAY * BigInt(3),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.Donor,
      action: ActionType.Created,
      entityType: EntityType.Waqf,
      entityId: BigInt(3),
      entityName: "Taqwa SME Growth Waqf",
      notes: "Waqf created in draft with corpus of £800,000.",
    },
    {
      id: BigInt(15),
      timestamp: NOW - DAY * BigInt(2),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.Admin,
      action: ActionType.Created,
      entityType: EntityType.Cause,
      entityId: BigInt(4),
      entityName: "Halal SME Financing Window",
      notes: "Cause created in draft state pending further details.",
    },
    {
      id: BigInt(16),
      timestamp: NOW - DAY * BigInt(200),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.Donor,
      action: ActionType.Created,
      entityType: EntityType.Waqf,
      entityId: BigInt(4),
      entityName: "Rahma Maternal & Child Health Waqf",
      notes: "Waqf created with initial corpus of €350,000.",
    },
    {
      id: BigInt(17),
      timestamp: NOW - DAY * BigInt(198),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.Donor,
      action: ActionType.Submitted,
      entityType: EntityType.Waqf,
      entityId: BigInt(4),
      entityName: "Rahma Maternal & Child Health Waqf",
      notes: "Submitted for Shariah Board compliance review.",
    },
    {
      id: BigInt(18),
      timestamp: NOW - DAY * BigInt(193),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.ShariahBoard,
      action: ActionType.Approved,
      entityType: EntityType.Waqf,
      entityId: BigInt(4),
      entityName: "Rahma Maternal & Child Health Waqf",
      notes:
        "Approved. Beneficiary eligibility criteria comply with AAOIFI Waqf Standard No. 33.",
    },
    {
      id: BigInt(19),
      timestamp: NOW - DAY * BigInt(45),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.Donor,
      action: ActionType.Created,
      entityType: EntityType.Contribution,
      entityId: BigInt(4),
      entityName: "Rahma Maternal & Child Health Waqf",
      notes:
        "Contribution of €15,000 received. Transaction ID: TXN-2026-00310.",
    },
    {
      id: BigInt(20),
      timestamp: NOW - DAY * BigInt(110),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.Admin,
      action: ActionType.Updated,
      entityType: EntityType.Cause,
      entityId: BigInt(1),
      entityName: "Islamic Education Scholarships",
      notes:
        "Funding target updated from ₦200,000,000 to ₦250,000,000 following partner pledge.",
    },
    {
      id: BigInt(21),
      timestamp: NOW - DAY * BigInt(50),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.ShariahBoard,
      action: ActionType.Rejected,
      entityType: EntityType.Cause,
      entityId: BigInt(3),
      entityName: "Free Dialysis & Renal Care",
      notes:
        "Rejected pending clarification on procurement of dialysis equipment — must confirm Shariah-compliant financing structure.",
    },
    {
      id: BigInt(22),
      timestamp: NOW - DAY * BigInt(45),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.Admin,
      action: ActionType.Updated,
      entityType: EntityType.Cause,
      entityId: BigInt(3),
      entityName: "Free Dialysis & Renal Care",
      notes:
        "Cause resubmitted after updating procurement clause to Murabaha-based equipment financing.",
    },
    {
      id: BigInt(23),
      timestamp: NOW - DAY * BigInt(80),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.Admin,
      action: ActionType.Updated,
      entityType: EntityType.Waqf,
      entityId: BigInt(1),
      entityName: "Al-Noor Education Waqf",
      notes:
        "Beneficiary list updated: added two new scholarship recipients following annual review.",
    },
    {
      id: BigInt(24),
      timestamp: NOW - DAY * BigInt(7),
      actorPrincipal: MOCK_PRINCIPAL,
      actorRole: Role.Donor,
      action: ActionType.DisputeRaised,
      entityType: EntityType.Dispute,
      entityId: BigInt(1),
      entityName: "Ummah Clean Water Joint Waqf",
      notes:
        "Dispute raised: co-donor objects to yield allocation directed entirely to water infrastructure, proposes 30% diversion to Quranic literacy programmes.",
    },
    {
      id: BigInt(25),
      timestamp: NOW - DAY * BigInt(12),
      actorPrincipal: MOCK_PRINCIPAL_2,
      actorRole: Role.Admin,
      action: ActionType.MediationAttempted,
      entityType: EntityType.Dispute,
      entityId: BigInt(2),
      entityName: "Ummah Clean Water Joint Waqf",
      notes:
        "Admin acknowledged governance concern regarding rebalance proposal submitted without co-donor consent. Joint consultation meeting scheduled for 20 April 2026; rebalance proposal placed on hold.",
    },
    {
      id: BigInt(26),
      timestamp: NOW - DAY * BigInt(10),
      actorPrincipal: MOCK_PRINCIPAL_2,
      actorRole: Role.Admin,
      action: ActionType.DisputeEscalated,
      entityType: EntityType.Dispute,
      entityId: BigInt(3),
      entityName: "Ummah Clean Water Joint Waqf",
      notes:
        "Admin mediation failed to reach consensus on trustee appointment process. Matter escalated to Shariah Board for binding ruling per AAOIFI Waqf Governance Standard No. 33.",
    },
    {
      id: BigInt(27),
      timestamp: NOW - DAY * BigInt(50),
      actorPrincipal: MOCK_PRINCIPAL_3,
      actorRole: Role.ShariahBoard,
      action: ActionType.DisputeResolved,
      entityType: EntityType.Dispute,
      entityId: BigInt(4),
      entityName: "Ummah Clean Water Joint Waqf",
      notes:
        "Shariah Board reviewed all documentation on the undisclosed related-party transaction. Transaction confirmed at fair market value; trustee formally cautioned and required to implement a conflict-of-interest declaration policy. Dispute resolved.",
    },
  ];
}

export function generateSampleContributions(): Contribution[] {
  return [
    {
      id: BigInt(1),
      waqfId: BigInt(1),
      amount: BigInt(25_000_000),
      currency: Currency.NGN,
      instrumentType: InstrumentType.Sukuk,
      notes: "Annual scholarship fund top-up.",
      timestamp: NOW - DAY * BigInt(5),
      transactionId: "TXN-2026-00423",
      paymentMethod: PaymentMethod.Card,
      paymentStatus: PaymentStatus.Completed,
      proofOfPaymentUrl: undefined,
      stripePaymentIntentId: undefined,
    },
    {
      id: BigInt(2),
      waqfId: BigInt(1),
      amount: BigInt(50_000_000),
      currency: Currency.NGN,
      instrumentType: InstrumentType.Murabaha,
      notes: "Mid-year corpus enhancement.",
      timestamp: NOW - DAY * BigInt(30),
      transactionId: "TXN-2026-00187",
      paymentMethod: PaymentMethod.BankTransferLocal,
      paymentStatus: PaymentStatus.Completed,
      proofOfPaymentUrl: undefined,
      stripePaymentIntentId: undefined,
    },
    {
      id: BigInt(3),
      waqfId: BigInt(1),
      amount: BigInt(100_000_000),
      currency: Currency.NGN,
      instrumentType: InstrumentType.Sukuk,
      notes: "Year-end major contribution.",
      timestamp: NOW - DAY * BigInt(90),
      transactionId: "TXN-2025-00912",
      paymentMethod: PaymentMethod.BankTransferInternational,
      paymentStatus: PaymentStatus.Completed,
      proofOfPaymentUrl: undefined,
      stripePaymentIntentId: undefined,
    },
  ];
}

export function generateSampleUsers(): UserProfile[] {
  return [
    {
      principal: MOCK_PRINCIPAL,
      name: "Ustadh Abdullahi Suleiman",
      role: Role.Donor,
      registeredAt: NOW - DAY * BigInt(200),
    },
    {
      principal: MOCK_PRINCIPAL_2,
      name: "Br. Yusuf Al-Makki",
      role: Role.Admin,
      registeredAt: NOW - DAY * BigInt(300),
    },
    {
      principal: MOCK_PRINCIPAL_3,
      name: "Sheikh Dr. Musa Lawal",
      role: Role.ShariahBoard,
      registeredAt: NOW - DAY * BigInt(350),
    },
    {
      principal: MOCK_PRINCIPAL,
      name: "Fatimah Ibrahim",
      role: Role.Beneficiary,
      registeredAt: NOW - DAY * BigInt(90),
    },
    {
      principal: MOCK_PRINCIPAL,
      name: "Hassan Musa",
      role: Role.Beneficiary,
      registeredAt: NOW - DAY * BigInt(85),
    },
  ];
}

export function generateSampleDisbursements(): Disbursement[] {
  return [
    {
      id: BigInt(1),
      waqfId: BigInt(1),
      beneficiaryPrincipal: MOCK_PRINCIPAL,
      amount: BigInt(7_400_000),
      currency: Currency.NGN,
      disbursedAt: NOW - DAY * BigInt(60),
      status: DisbursementStatus.Completed,
      notes:
        "Q3 2025 Scholarship Disbursement — Al-Noor Education Waqf. Covers semester fees for 12 scholars.",
    },
    {
      id: BigInt(2),
      waqfId: BigInt(1),
      beneficiaryPrincipal: MOCK_PRINCIPAL,
      amount: BigInt(4_440_000),
      currency: Currency.NGN,
      disbursedAt: NOW - DAY * BigInt(120),
      status: DisbursementStatus.Completed,
      notes:
        "Q2 2025 Scholarship Disbursement — Living allowance for 8 scholars.",
    },
    {
      id: BigInt(3),
      waqfId: BigInt(6),
      beneficiaryPrincipal: MOCK_PRINCIPAL,
      amount: BigInt(16_400),
      currency: Currency.USD,
      disbursedAt: NOW - DAY * BigInt(30),
      status: DisbursementStatus.Completed,
      notes:
        "Annual family yield distribution — Al-Barakah Family Heritage Waqf.",
    },
    {
      id: BigInt(4),
      waqfId: BigInt(1),
      beneficiaryPrincipal: MOCK_PRINCIPAL,
      amount: BigInt(9_250_000),
      currency: Currency.NGN,
      disbursedAt: NOW - DAY * BigInt(7),
      status: DisbursementStatus.Pending,
      notes: "Q4 2025 Scholarship Disbursement — pending admin confirmation.",
    },
    {
      id: BigInt(5),
      waqfId: BigInt(4),
      beneficiaryPrincipal: MOCK_PRINCIPAL,
      amount: BigInt(1_920),
      currency: Currency.EUR,
      disbursedAt: NOW - DAY * BigInt(15),
      status: DisbursementStatus.Completed,
      notes: "Maternal health programme quarterly yield — Rahma Waqf.",
    },
  ];
}

export function generateSampleRebalanceRecords(): RebalanceRecord[] {
  return [
    {
      id: BigInt(1),
      waqfId: BigInt(1),
      proposedBy: MOCK_PRINCIPAL_2,
      proposedAt: NOW - DAY * BigInt(20),
      instruments: [
        {
          instrumentType: InstrumentType.Sukuk,
          amountInvested: BigInt(250_000_000),
          currency: Currency.NGN,
          dateInvested: NOW - DAY * BigInt(20),
          currentValue: BigInt(250_000_000),
          yieldAccrued: BigInt(0),
        },
        {
          instrumentType: InstrumentType.Murabaha,
          amountInvested: BigInt(150_000_000),
          currency: Currency.NGN,
          dateInvested: NOW - DAY * BigInt(20),
          currentValue: BigInt(150_000_000),
          yieldAccrued: BigInt(0),
        },
        {
          instrumentType: InstrumentType.CommodityMurabaha,
          amountInvested: BigInt(100_000_000),
          currency: Currency.NGN,
          dateInvested: NOW - DAY * BigInt(20),
          currentValue: BigInt(100_000_000),
          yieldAccrued: BigInt(0),
        },
      ],
      status: RebalanceStatus.Proposed,
      triggerSource: TriggerSource.Automated,
      adminNotes:
        "Auto-detected: Ijara allocation drifted to 19% (max threshold 15%). Rebalancing to increase Sukuk and reduce Ijara.",
    },
    {
      id: BigInt(2),
      waqfId: BigInt(2),
      proposedBy: MOCK_PRINCIPAL_2,
      proposedAt: NOW - DAY * BigInt(45),
      instruments: [
        {
          instrumentType: InstrumentType.Sukuk,
          amountInvested: BigInt(700_000),
          currency: Currency.USD,
          dateInvested: NOW - DAY * BigInt(45),
          currentValue: BigInt(700_000),
          yieldAccrued: BigInt(0),
        },
        {
          instrumentType: InstrumentType.Ijara,
          amountInvested: BigInt(500_000),
          currency: Currency.USD,
          dateInvested: NOW - DAY * BigInt(45),
          currentValue: BigInt(500_000),
          yieldAccrued: BigInt(0),
        },
      ],
      status: RebalanceStatus.Approved,
      triggerSource: TriggerSource.Manual,
      adminNotes:
        "Approved by Shariah Board. Execution scheduled for next quarter.",
    },
    {
      id: BigInt(3),
      waqfId: BigInt(6),
      proposedBy: MOCK_PRINCIPAL_2,
      proposedAt: NOW - DAY * BigInt(90),
      instruments: [
        {
          instrumentType: InstrumentType.Sukuk,
          amountInvested: BigInt(1_500_000),
          currency: Currency.USD,
          dateInvested: NOW - DAY * BigInt(90),
          currentValue: BigInt(1_562_000),
          yieldAccrued: BigInt(62_000),
        },
        {
          instrumentType: InstrumentType.Musharakah,
          amountInvested: BigInt(1_000_000),
          currency: Currency.USD,
          dateInvested: NOW - DAY * BigInt(90),
          currentValue: BigInt(1_082_000),
          yieldAccrued: BigInt(82_000),
        },
      ],
      status: RebalanceStatus.Executed,
      triggerSource: TriggerSource.Manual,
      adminNotes:
        "Successfully executed. Portfolio now aligned with conservative risk profile.",
    },
  ];
}

export function generateSampleGlobalRebalanceConfig(): GlobalRebalanceConfig {
  return {
    thresholds: [
      {
        instrumentType: InstrumentType.Sukuk,
        minPct: BigInt(30),
        maxPct: BigInt(60),
      },
      {
        instrumentType: InstrumentType.Murabaha,
        minPct: BigInt(20),
        maxPct: BigInt(50),
      },
      {
        instrumentType: InstrumentType.Ijara,
        minPct: BigInt(5),
        maxPct: BigInt(25),
      },
      {
        instrumentType: InstrumentType.Musharakah,
        minPct: BigInt(5),
        maxPct: BigInt(30),
      },
      {
        instrumentType: InstrumentType.CommodityMurabaha,
        minPct: BigInt(5),
        maxPct: BigInt(20),
      },
    ],
    updatedAt: NOW - DAY * BigInt(7),
    updatedBy: MOCK_PRINCIPAL_2,
  };
}

export function generateSampleTriggerHistory(): RebalanceTriggerRecord[] {
  return [
    {
      id: BigInt(1),
      waqfId: BigInt(1),
      detectedAt: NOW - DAY * BigInt(20),
      driftedInstruments: [InstrumentType.Ijara, InstrumentType.Sukuk],
      triggerSource: TriggerSource.Automated,
      proposalId: BigInt(1),
    },
    {
      id: BigInt(2),
      waqfId: BigInt(6),
      detectedAt: NOW - DAY * BigInt(7),
      driftedInstruments: [InstrumentType.Musharakah],
      triggerSource: TriggerSource.Automated,
      proposalId: undefined,
    },
    {
      id: BigInt(3),
      waqfId: BigInt(2),
      detectedAt: NOW - DAY * BigInt(3),
      driftedInstruments: [
        InstrumentType.Murabaha,
        InstrumentType.CommodityMurabaha,
      ],
      triggerSource: TriggerSource.Automated,
      proposalId: undefined,
    },
  ];
}

export function generateSampleClaims(): Claim[] {
  return [
    {
      id: BigInt(1),
      beneficiaryId: MOCK_PRINCIPAL,
      waqfId: BigInt(1),
      amount: BigInt(45_000),
      currency: Currency.NGN,
      status: ClaimStatus.Rejected,
      submissionDate: NOW - DAY * BigInt(14),
      rejectionNotes: "Insufficient yield accrued for this period.",
    },
    {
      id: BigInt(2),
      beneficiaryId: MOCK_PRINCIPAL,
      waqfId: BigInt(4),
      amount: BigInt(120_000),
      currency: Currency.NGN,
      status: ClaimStatus.AdminApproved,
      submissionDate: NOW - DAY * BigInt(30),
      adminSignature: {
        signerRole: Role.Admin,
        signerPrincipal: MOCK_PRINCIPAL_2,
        notes: "Approved by Admin — awaiting Shariah co-signature.",
        timestamp: NOW - DAY * BigInt(28),
      },
    },
    {
      id: BigInt(3),
      beneficiaryId: MOCK_PRINCIPAL,
      waqfId: BigInt(1),
      amount: BigInt(75_000),
      currency: Currency.NGN,
      status: ClaimStatus.Approved,
      submissionDate: NOW - DAY * BigInt(60),
      adminSignature: {
        signerRole: Role.Admin,
        signerPrincipal: MOCK_PRINCIPAL_2,
        notes: "Approved.",
        timestamp: NOW - DAY * BigInt(58),
      },
      shariahSignature: {
        signerRole: Role.ShariahBoard,
        signerPrincipal: MOCK_PRINCIPAL_3,
        notes: "Shariah compliant.",
        timestamp: NOW - DAY * BigInt(55),
      },
    },
  ];
}

export function generateSampleSuccessionRules(): SuccessionRules[] {
  return [
    {
      waqfId: BigInt(6),
      primaryHeir: {
        name: "Ibrahim Al-Hassan",
        contact: "ibrahim.alhassan@email.com",
        relationship: "Eldest Son",
        status: "Active",
      },
      backupHeir: {
        name: "Maryam Al-Hassan",
        contact: "+234 801 234 5678",
        relationship: "Eldest Daughter",
        status: "Active",
      },
      lastUpdated: NOW - DAY * BigInt(250),
      lastUpdatedBy: "aaaaa-aa",
    },
    {
      waqfId: BigInt(8),
      primaryHeir: {
        name: "Aisha Bello-Garba",
        contact: "aisha.bellogarba@email.com",
        relationship: "Daughter",
        status: "Active",
      },
      backupHeir: null,
      lastUpdated: NOW - DAY * BigInt(10),
      lastUpdatedBy: "aaaaa-aa",
    },
  ];
}

export function generateSampleSuccessionEvents(): SuccessionEvent[] {
  return [
    {
      id: BigInt(1),
      waqfId: BigInt(6),
      eventType: "HeirDesignated",
      heirName: "Ibrahim Al-Hassan",
      heirRole: "Primary",
      timestamp: NOW - DAY * BigInt(250),
      adminPrincipal: "aaaaa-aa",
      notes:
        "Designated as primary heir per donor instructions at waqf creation.",
    },
    {
      id: BigInt(2),
      waqfId: BigInt(6),
      eventType: "HeirDesignated",
      heirName: "Maryam Al-Hassan",
      heirRole: "Backup",
      timestamp: NOW - DAY * BigInt(248),
      adminPrincipal: "aaaaa-aa",
      notes: "Backup heir designated to ensure continuity.",
    },
    {
      id: BigInt(3),
      waqfId: BigInt(8),
      eventType: "HeirDesignated",
      heirName: "Aisha Bello-Garba",
      heirRole: "Primary",
      timestamp: NOW - DAY * BigInt(10),
      adminPrincipal: "aaaaa-aa",
      notes: null,
    },
  ];
}

export function generateSampleAppeals(): Appeal[] {
  return [
    {
      id: BigInt(1),
      beneficiaryId: MOCK_PRINCIPAL,
      claimId: BigInt(1),
      grounds: AppealGrounds.CalculationError,
      caseDescription:
        "I believe the rejection was based on an incorrect yield calculation. The waqf portfolio showed a 9.2% annual yield in the Q3 report, which should have been sufficient to cover my allocation of ₦45,000 for the period. I request a recalculation of the available yield.",
      supportingNotes:
        "Reference: Q3 Portfolio Report dated 15 September 2025.",
      status: AppealStatus.AdminReview,
      submissionDate: NOW - DAY * BigInt(10),
      adminDecision: undefined,
      shariahDecision: undefined,
    },
    {
      id: BigInt(2),
      beneficiaryId: MOCK_PRINCIPAL,
      claimId: BigInt(2),
      grounds: AppealGrounds.DelayedPayment,
      caseDescription:
        "My claim (ID #2) was approved by the Admin 28 days ago and has been awaiting Shariah Board co-signature ever since. The expected release window was 7–14 business days. This significant delay is causing financial hardship and I request urgent review and release of the approved disbursement.",
      supportingNotes: "Approval timestamp: 14 March 2026.",
      status: AppealStatus.ShariahReview,
      submissionDate: NOW - DAY * BigInt(5),
      adminDecision: {
        decision: AppealDecision.Escalate,
        deciderPrincipal: MOCK_PRINCIPAL_2,
        deciderRole: Role.Admin,
        notes:
          "Legitimate delay concern. Escalating to Shariah Board for binding ruling.",
        timestamp: NOW - DAY * BigInt(3),
      },
      shariahDecision: undefined,
    },
    {
      id: BigInt(3),
      beneficiaryId: MOCK_PRINCIPAL,
      claimId: BigInt(1),
      grounds: AppealGrounds.EligibilityDispute,
      caseDescription:
        "In a prior quarter, my eligibility was challenged without formal notification. I was a named beneficiary in the waqf deed at the time of the relevant period. I have confirmed my standing with the original deed documentation. Please reinstate my eligibility for the disputed period.",
      status: AppealStatus.Resolved,
      submissionDate: NOW - DAY * BigInt(45),
      decisionDate: NOW - DAY * BigInt(30),
      decisionNotes:
        "Shariah Board reviewed the original waqf deed. Beneficiary eligibility confirmed. Claim returned to re-signature queue.",
      adminDecision: {
        decision: AppealDecision.Escalate,
        deciderPrincipal: MOCK_PRINCIPAL_2,
        deciderRole: Role.Admin,
        notes: "Eligibility requires Shariah Board clarification.",
        timestamp: NOW - DAY * BigInt(40),
      },
      shariahDecision: {
        decision: AppealDecision.Accept,
        deciderPrincipal: MOCK_PRINCIPAL_3,
        deciderRole: Role.ShariahBoard,
        notes:
          "Deed reviewed. Beneficiary is duly named and entitled. Claim reinstated for re-signature.",
        timestamp: NOW - DAY * BigInt(30),
      },
    },
  ];
}

export function generateSampleDisputes(): Dispute[] {
  return [
    {
      id: BigInt(1),
      waqfId: BigInt(7),
      title: "Disagreement on yield allocation to education causes",
      description:
        "Co-donor Alhaji Musa Dankwambo objects to the current yield allocation directing 100% of returns to water infrastructure projects. He proposes diverting 30% of annual yield toward Quranic literacy programmes in the same rural communities, arguing that holistic development serves the waqf's charitable intent more effectively.",
      evidence:
        "Reference to original waqf deed Section 4.2, and a feasibility report on community literacy needs prepared by Maktab Al-Furqan dated January 2026.",
      status: DisputeStatus.Open,
      raisedBy: MOCK_PRINCIPAL,
      createdAt: NOW - DAY * BigInt(7),
      updatedAt: NOW - DAY * BigInt(7),
      mediationNotes: undefined,
      rulingBy: undefined,
      rulingNotes: undefined,
    },
    {
      id: BigInt(2),
      waqfId: BigInt(7),
      title:
        "Objection to portfolio rebalancing proposal without co-donor consent",
      description:
        "Co-donor Dr. Aisha Bello contends that the recent rebalance proposal (shifting from Murabaha to Sukuk) was submitted by the trustee without seeking prior consent from co-donors, in contradiction to the joint governance clause of the waqf agreement. She requests the proposal be withdrawn pending co-donor consultation.",
      evidence:
        "Joint governance clause (Section 7.1) of the Ummah Clean Water Waqf deed, and email correspondence dated 2 April 2026 confirming no prior consultation was conducted.",
      status: DisputeStatus.Mediation,
      raisedBy: MOCK_PRINCIPAL_2,
      createdAt: NOW - DAY * BigInt(20),
      updatedAt: NOW - DAY * BigInt(12),
      mediationNotes:
        "Admin has acknowledged the governance concern. A joint consultation meeting has been scheduled for 20 April 2026. The rebalance proposal has been placed on hold pending the outcome.",
      rulingBy: undefined,
      rulingNotes: undefined,
    },
    {
      id: BigInt(3),
      waqfId: BigInt(7),
      title:
        "Dispute over trustee appointment process following founding donor withdrawal",
      description:
        "Following the retirement of the original founding donor from active oversight, co-donors disagree on the process for selecting a replacement trustee. Alhaji Musa Dankwambo insists the deed requires unanimous co-donor approval; Dr. Aisha Bello argues a simple majority suffices based on standard waqf governance precedent.",
      evidence:
        "Waqf deed Clause 3.4 (trustee appointment), AAOIFI Waqf Governance Standard No. 33 Section 8, and two legal opinions obtained from Shariah scholars in November 2025.",
      status: DisputeStatus.Escalated,
      raisedBy: MOCK_PRINCIPAL,
      createdAt: NOW - DAY * BigInt(45),
      updatedAt: NOW - DAY * BigInt(10),
      mediationNotes:
        "Admin mediation was unable to reach consensus between co-donors. Matter escalated to Shariah Board for binding ruling on 2 April 2026.",
      rulingBy: undefined,
      rulingNotes: undefined,
    },
    {
      id: BigInt(4),
      waqfId: BigInt(7),
      title:
        "Allegation of undisclosed related-party transaction in borehole procurement",
      description:
        "A co-donor raised concerns that the borehole drilling contract awarded in Q2 2025 was granted to a firm in which the trustee holds a financial interest, without disclosure to co-donors. This potentially violates the conflict-of-interest provisions of the waqf deed and Shariah prohibitions on undisclosed related-party dealings.",
      evidence:
        "Company registry extract showing trustee's directorship, contract award documentation, and waqf deed Clause 9 (conflict of interest policy).",
      status: DisputeStatus.Resolved,
      raisedBy: MOCK_PRINCIPAL_2,
      createdAt: NOW - DAY * BigInt(90),
      updatedAt: NOW - DAY * BigInt(50),
      mediationNotes:
        "Admin conducted an internal review. Trustee disclosed interest retroactively and the contract was found to be market-rate. Dispute escalated to Shariah Board for final ruling.",
      rulingBy: MOCK_PRINCIPAL_3,
      rulingNotes:
        "Shariah Board reviewed all documentation. The transaction, while improperly disclosed, was at fair market value and produced no harm to the waqf corpus. The trustee has been formally cautioned and required to implement a conflict-of-interest declaration policy. Dispute resolved with no further action required.",
    },
  ];
}
