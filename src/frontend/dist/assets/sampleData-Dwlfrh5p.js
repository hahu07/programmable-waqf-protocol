import { C as Currency, I as InstrumentType, W as WaqfStatus, e as WaqfType, i as CauseStatus, k as CauseCategory, g as PaymentStatus, P as PaymentMethod, E as EntityType, A as ActionType, R as Role, T as TriggerSource, m as RebalanceStatus, D as DisbursementStatus, w as AppealStatus, y as AppealGrounds, x as AppealDecision, t as ClaimStatus } from "./index-NLdnOD_h.js";
const MOCK_PRINCIPAL = {
  toText: () => "aaaaa-aa",
  isAnonymous: () => false,
  toUint8Array: () => new Uint8Array(),
  compareTo: () => "eq",
  toJSON: () => "aaaaa-aa",
  toString: () => "aaaaa-aa"
};
const MOCK_PRINCIPAL_2 = {
  toText: () => "bbbbb-bb",
  isAnonymous: () => false,
  toUint8Array: () => new Uint8Array(),
  compareTo: () => "eq",
  toJSON: () => "bbbbb-bb",
  toString: () => "bbbbb-bb"
};
const MOCK_PRINCIPAL_3 = {
  toText: () => "ccccc-cc",
  isAnonymous: () => false,
  toUint8Array: () => new Uint8Array(),
  compareTo: () => "eq",
  toJSON: () => "ccccc-cc",
  toString: () => "ccccc-cc"
};
const NOW = BigInt(Date.now()) * BigInt(1e6);
const DAY = BigInt(864e11);
const SAMPLE_PORTFOLIO = [
  {
    instrumentType: InstrumentType.Sukuk,
    amountInvested: BigInt(2e8),
    currency: Currency.NGN,
    dateInvested: NOW - DAY * BigInt(100),
    currentValue: BigInt(2185e5),
    yieldAccrued: BigInt(185e5)
  },
  {
    instrumentType: InstrumentType.Murabaha,
    amountInvested: BigInt(15e7),
    currency: Currency.NGN,
    dateInvested: NOW - DAY * BigInt(80),
    currentValue: BigInt(1612e5),
    yieldAccrued: BigInt(112e5)
  },
  {
    instrumentType: InstrumentType.Ijara,
    amountInvested: BigInt(8e7),
    currency: Currency.NGN,
    dateInvested: NOW - DAY * BigInt(60),
    currentValue: BigInt(848e5),
    yieldAccrued: BigInt(48e5)
  }
];
const SAMPLE_PORTFOLIO_USD = [
  {
    instrumentType: InstrumentType.Sukuk,
    amountInvested: BigInt(5e5),
    currency: Currency.USD,
    dateInvested: NOW - DAY * BigInt(90),
    currentValue: BigInt(541e3),
    yieldAccrued: BigInt(41e3)
  },
  {
    instrumentType: InstrumentType.Musharakah,
    amountInvested: BigInt(3e5),
    currency: Currency.USD,
    dateInvested: NOW - DAY * BigInt(75),
    currentValue: BigInt(324e3),
    yieldAccrued: BigInt(24e3)
  }
];
function generateSampleWaqfs() {
  return [
    {
      id: BigInt(1),
      name: "Al-Noor Education Waqf",
      description: "A perpetual endowment dedicated to funding scholarships for underprivileged students across West Africa, providing access to quality Islamic and secular education.",
      corpusAmount: BigInt(5e8),
      currency: Currency.NGN,
      isPerpetual: true,
      waqfType: WaqfType.Business,
      instrumentType: InstrumentType.Sukuk,
      status: WaqfStatus.Active,
      donorPrincipal: MOCK_PRINCIPAL,
      causeAllocations: [
        { causeId: BigInt(1), percentage: BigInt(70) },
        { causeId: BigInt(2), percentage: BigInt(30) }
      ],
      beneficiaries: [
        {
          name: "Fatimah Ibrahim",
          relationship: "Community Scholar",
          allocationPct: BigInt(40)
        },
        {
          name: "Hassan Musa",
          relationship: "Orphan Student",
          allocationPct: BigInt(60)
        }
      ],
      beneficiaryEntries: [
        {
          __kind__: "Named",
          Named: {
            name: "Fatimah Ibrahim",
            relationship: "Community Scholar",
            allocationPct: BigInt(40)
          }
        },
        {
          __kind__: "Named",
          Named: {
            name: "Hassan Musa",
            relationship: "Orphan Student",
            allocationPct: BigInt(60)
          }
        }
      ],
      portfolio: SAMPLE_PORTFOLIO,
      coFounders: [],
      successionNotes: void 0,
      createdAt: NOW - DAY * BigInt(120),
      updatedAt: NOW - DAY * BigInt(80),
      lastContributedAt: NOW - DAY * BigInt(5)
    },
    {
      id: BigInt(2),
      name: "Baitul Shifa Healthcare Waqf",
      description: "Dedicated to providing free and subsidised medical care to indigent communities in Northern Nigeria, including dialysis, cancer screening, and maternal health.",
      corpusAmount: BigInt(12e5),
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
          allocationPct: BigInt(100)
        }
      ],
      beneficiaryEntries: [
        {
          __kind__: "Category",
          Category: {
            categoryName: "Poor People",
            allocationPercent: BigInt(100)
          }
        }
      ],
      portfolio: SAMPLE_PORTFOLIO_USD,
      coFounders: [],
      successionNotes: void 0,
      createdAt: NOW - DAY * BigInt(14),
      updatedAt: NOW - DAY * BigInt(12),
      lastContributedAt: void 0
    },
    {
      id: BigInt(3),
      name: "Taqwa SME Growth Waqf",
      description: "Supports Shariah-compliant micro-financing for Muslim-owned small and medium enterprises, providing Murabaha-based working capital facilities.",
      corpusAmount: BigInt(8e5),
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
          allocationPct: BigInt(100)
        }
      ],
      beneficiaryEntries: [
        {
          __kind__: "Category",
          Category: {
            categoryName: "SME Entrepreneurs",
            allocationPercent: BigInt(100)
          }
        }
      ],
      portfolio: [],
      coFounders: [],
      successionNotes: void 0,
      createdAt: NOW - DAY * BigInt(3),
      updatedAt: NOW - DAY * BigInt(3),
      lastContributedAt: void 0
    },
    {
      id: BigInt(4),
      name: "Rahma Maternal & Child Health Waqf",
      description: "A perpetual endowment funding maternal care, child nutrition, and immunisation programmes across rural communities in the Sahel region.",
      corpusAmount: BigInt(35e4),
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
          allocationPct: BigInt(100)
        }
      ],
      beneficiaryEntries: [
        {
          __kind__: "Category",
          Category: {
            categoryName: "Poor People",
            allocationPercent: BigInt(100)
          }
        }
      ],
      portfolio: [],
      coFounders: [],
      successionNotes: void 0,
      createdAt: NOW - DAY * BigInt(200),
      updatedAt: NOW - DAY * BigInt(193),
      lastContributedAt: NOW - DAY * BigInt(45)
    },
    {
      id: BigInt(5),
      name: "Maktab Al-Furqan Literacy Waqf",
      description: "A completed 10-year waqf that funded Quranic literacy centres across Lagos, Kano, and Abuja, enrolling over 4,000 students annually.",
      corpusAmount: BigInt(12e7),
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
          allocationPct: BigInt(100)
        }
      ],
      beneficiaryEntries: [
        {
          __kind__: "Named",
          Named: {
            name: "Maktab Students",
            relationship: "Enrolled Children",
            allocationPct: BigInt(100)
          }
        }
      ],
      portfolio: [],
      coFounders: [],
      successionNotes: void 0,
      createdAt: NOW - DAY * BigInt(3650),
      updatedAt: NOW - DAY * BigInt(365),
      lastContributedAt: NOW - DAY * BigInt(365)
    },
    {
      id: BigInt(6),
      name: "Al-Barakah Family Heritage Waqf",
      description: "A family waqf preserving ancestral assets for future generations of the Al-Hassan family, with dedicated allocations for education, healthcare, and housing.",
      corpusAmount: BigInt(25e5),
      currency: Currency.USD,
      isPerpetual: true,
      waqfType: WaqfType.Family,
      instrumentType: InstrumentType.Sukuk,
      status: WaqfStatus.Active,
      donorPrincipal: MOCK_PRINCIPAL,
      causeAllocations: [
        { causeId: BigInt(1), percentage: BigInt(50) },
        { causeId: BigInt(3), percentage: BigInt(50) }
      ],
      beneficiaries: [
        {
          name: "Ibrahim Al-Hassan",
          relationship: "Son",
          allocationPct: BigInt(30)
        },
        {
          name: "Maryam Al-Hassan",
          relationship: "Daughter",
          allocationPct: BigInt(30)
        },
        {
          name: "Extended Family",
          relationship: "Family Members",
          allocationPct: BigInt(40)
        }
      ],
      beneficiaryEntries: [
        {
          __kind__: "Named",
          Named: {
            name: "Ibrahim Al-Hassan",
            relationship: "Son",
            allocationPct: BigInt(30)
          }
        },
        {
          __kind__: "Named",
          Named: {
            name: "Maryam Al-Hassan",
            relationship: "Daughter",
            allocationPct: BigInt(30)
          }
        },
        {
          __kind__: "Category",
          Category: {
            categoryName: "Extended Family",
            allocationPercent: BigInt(40)
          }
        }
      ],
      portfolio: SAMPLE_PORTFOLIO_USD,
      coFounders: [],
      successionNotes: "Upon the death of the founding donor, management passes to the eldest son Ibrahim. In his absence, the Board of Trustees (comprising all adult children) shall govern by majority consensus. The corpus shall never be dissolved — only the annual yield is distributed to named beneficiaries in the proportions stated.",
      createdAt: NOW - DAY * BigInt(300),
      updatedAt: NOW - DAY * BigInt(250),
      lastContributedAt: NOW - DAY * BigInt(60)
    },
    {
      id: BigInt(8),
      name: "Al-Rashid Family Legacy Waqf",
      description: "A multi-generational family waqf preserving the Al-Rashid heritage through Shariah-compliant investments, with yield dedicated to education and health for descendants across three continents.",
      corpusAmount: BigInt(18e5),
      currency: Currency.USD,
      isPerpetual: true,
      waqfType: WaqfType.Family,
      instrumentType: InstrumentType.Sukuk,
      status: WaqfStatus.Active,
      donorPrincipal: MOCK_PRINCIPAL_2,
      causeAllocations: [
        { causeId: BigInt(1), percentage: BigInt(60) },
        { causeId: BigInt(2), percentage: BigInt(40) }
      ],
      beneficiaries: [
        {
          name: "Yusuf Al-Rashid",
          relationship: "Eldest Son",
          allocationPct: BigInt(40)
        },
        {
          name: "Fatimah Al-Rashid",
          relationship: "Daughter",
          allocationPct: BigInt(35)
        },
        {
          name: "Al-Rashid Grandchildren",
          relationship: "Future Generations",
          allocationPct: BigInt(25)
        }
      ],
      beneficiaryEntries: [
        {
          __kind__: "Named",
          Named: {
            name: "Yusuf Al-Rashid",
            relationship: "Eldest Son",
            allocationPct: BigInt(40)
          }
        },
        {
          __kind__: "Named",
          Named: {
            name: "Fatimah Al-Rashid",
            relationship: "Daughter",
            allocationPct: BigInt(35)
          }
        },
        {
          __kind__: "Category",
          Category: {
            categoryName: "Al-Rashid Grandchildren",
            allocationPercent: BigInt(25)
          }
        }
      ],
      portfolio: SAMPLE_PORTFOLIO_USD,
      coFounders: [],
      successionNotes: "Management of this waqf passes to the eldest living male descendant upon the founding donor's passing. In the absence of a male heir, the eldest female descendant shall serve as trustee. The corpus shall remain perpetual and intact; only annual yield is distributed per the stated allocation.",
      createdAt: NOW - DAY * BigInt(150),
      updatedAt: NOW - DAY * BigInt(140),
      lastContributedAt: NOW - DAY * BigInt(20)
    },
    {
      id: BigInt(7),
      name: "Ummah Clean Water Joint Waqf",
      description: "A joint endowment co-founded by three philanthropists to fund borehole drilling, solar water pumps, and sanitation infrastructure across rural West Africa.",
      corpusAmount: BigInt(75e4),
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
          allocationPct: BigInt(100)
        }
      ],
      beneficiaryEntries: [
        {
          __kind__: "Category",
          Category: {
            categoryName: "Poor People",
            allocationPercent: BigInt(100)
          }
        }
      ],
      portfolio: [],
      coFounders: [
        "Co-Founder: Alhaji Musa Dankwambo",
        "Co-Founder: Dr. Aisha Bello"
      ],
      successionNotes: void 0,
      createdAt: NOW - DAY * BigInt(180),
      updatedAt: NOW - DAY * BigInt(170),
      lastContributedAt: NOW - DAY * BigInt(30)
    }
  ];
}
function generateSampleCauses() {
  return [
    {
      id: BigInt(1),
      name: "Islamic Education Scholarships",
      description: "Provide full scholarships covering tuition, accommodation, and living expenses for outstanding students at accredited Islamic universities.",
      category: CauseCategory.Education,
      fundingTarget: BigInt(25e7),
      impactMetricsLabel: "Scholars Funded per Year",
      status: CauseStatus.Approved,
      currency: Currency.NGN,
      riskProfile: "Conservative",
      createdBy: MOCK_PRINCIPAL,
      reviewedBy: MOCK_PRINCIPAL,
      createdAt: NOW - DAY * BigInt(200),
      updatedAt: NOW - DAY * BigInt(195),
      reviewNotes: "Meets all Shariah compliance requirements. Approved unanimously."
    },
    {
      id: BigInt(2),
      name: "Quranic Literacy Programme",
      description: "Fund community maktabs and Quran recitation centres, providing Tajweed instruction and Hifz programmes for children aged 6–16.",
      category: CauseCategory.Education,
      fundingTarget: BigInt(8e7),
      impactMetricsLabel: "Students Enrolled per Cycle",
      status: CauseStatus.Approved,
      currency: Currency.NGN,
      riskProfile: "Conservative",
      createdBy: MOCK_PRINCIPAL,
      reviewedBy: MOCK_PRINCIPAL,
      createdAt: NOW - DAY * BigInt(180),
      updatedAt: NOW - DAY * BigInt(175),
      reviewNotes: "Strong community impact. Approved."
    },
    {
      id: BigInt(3),
      name: "Free Dialysis & Renal Care",
      description: "Operate dialysis centres providing free treatment sessions to indigent patients with end-stage renal disease across three states.",
      category: CauseCategory.Healthcare,
      fundingTarget: BigInt(5e5),
      impactMetricsLabel: "Patients Treated per Month",
      status: CauseStatus.UnderReview,
      currency: Currency.USD,
      riskProfile: "Moderate",
      createdBy: MOCK_PRINCIPAL,
      reviewedBy: void 0,
      createdAt: NOW - DAY * BigInt(10),
      updatedAt: NOW - DAY * BigInt(10),
      reviewNotes: ""
    },
    {
      id: BigInt(4),
      name: "Halal SME Financing Window",
      description: "Provide Murabaha-structured working capital to Muslim-owned SMEs in manufacturing, trade, and services sectors.",
      category: CauseCategory.SMEFinancing,
      fundingTarget: BigInt(1e6),
      impactMetricsLabel: "Businesses Financed per Quarter",
      status: CauseStatus.Draft,
      currency: Currency.GBP,
      riskProfile: "Moderate",
      createdBy: MOCK_PRINCIPAL,
      reviewedBy: void 0,
      createdAt: NOW - DAY * BigInt(2),
      updatedAt: NOW - DAY * BigInt(2),
      reviewNotes: ""
    }
  ];
}
function generateSampleAuditEntries() {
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
      notes: "Waqf created with initial corpus of ₦500,000,000."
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
      notes: "Submitted for Shariah Board approval."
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
      notes: "Approved unanimously. Compliant with Waqf Act 2010 and AAOIFI standards."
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
      notes: "Cause created and submitted for Shariah review."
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
      notes: "Meets all Shariah compliance requirements. Approved unanimously."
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
      notes: "Contribution of ₦25,000,000 received. Transaction ID: TXN-2026-00423."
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
      notes: "Waqf created with initial corpus of $1,200,000."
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
      notes: "Submitted for Shariah Board approval."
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
      notes: "Cause created and submitted for Shariah Board review."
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
      notes: "Strong community impact confirmed. Approved."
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
      notes: "Contribution of ₦50,000,000 received. Transaction ID: TXN-2026-00187."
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
      notes: "Contribution of ₦100,000,000 received. Transaction ID: TXN-2025-00912."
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
      notes: "Cause submitted to Shariah Board for compliance review."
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
      notes: "Waqf created in draft with corpus of £800,000."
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
      notes: "Cause created in draft state pending further details."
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
      notes: "Waqf created with initial corpus of €350,000."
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
      notes: "Submitted for Shariah Board compliance review."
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
      notes: "Approved. Beneficiary eligibility criteria comply with AAOIFI Waqf Standard No. 33."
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
      notes: "Contribution of €15,000 received. Transaction ID: TXN-2026-00310."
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
      notes: "Funding target updated from ₦200,000,000 to ₦250,000,000 following partner pledge."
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
      notes: "Rejected pending clarification on procurement of dialysis equipment — must confirm Shariah-compliant financing structure."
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
      notes: "Cause resubmitted after updating procurement clause to Murabaha-based equipment financing."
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
      notes: "Beneficiary list updated: added two new scholarship recipients following annual review."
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
      notes: "Dispute raised: co-donor objects to yield allocation directed entirely to water infrastructure, proposes 30% diversion to Quranic literacy programmes."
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
      notes: "Admin acknowledged governance concern regarding rebalance proposal submitted without co-donor consent. Joint consultation meeting scheduled for 20 April 2026; rebalance proposal placed on hold."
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
      notes: "Admin mediation failed to reach consensus on trustee appointment process. Matter escalated to Shariah Board for binding ruling per AAOIFI Waqf Governance Standard No. 33."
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
      notes: "Shariah Board reviewed all documentation on the undisclosed related-party transaction. Transaction confirmed at fair market value; trustee formally cautioned and required to implement a conflict-of-interest declaration policy. Dispute resolved."
    }
  ];
}
function generateSampleContributions() {
  return [
    {
      id: BigInt(1),
      waqfId: BigInt(1),
      amount: BigInt(25e6),
      currency: Currency.NGN,
      instrumentType: InstrumentType.Sukuk,
      notes: "Annual scholarship fund top-up.",
      timestamp: NOW - DAY * BigInt(5),
      transactionId: "TXN-2026-00423",
      paymentMethod: PaymentMethod.Card,
      paymentStatus: PaymentStatus.Completed,
      proofOfPaymentUrl: void 0,
      stripePaymentIntentId: void 0
    },
    {
      id: BigInt(2),
      waqfId: BigInt(1),
      amount: BigInt(5e7),
      currency: Currency.NGN,
      instrumentType: InstrumentType.Murabaha,
      notes: "Mid-year corpus enhancement.",
      timestamp: NOW - DAY * BigInt(30),
      transactionId: "TXN-2026-00187",
      paymentMethod: PaymentMethod.BankTransferLocal,
      paymentStatus: PaymentStatus.Completed,
      proofOfPaymentUrl: void 0,
      stripePaymentIntentId: void 0
    },
    {
      id: BigInt(3),
      waqfId: BigInt(1),
      amount: BigInt(1e8),
      currency: Currency.NGN,
      instrumentType: InstrumentType.Sukuk,
      notes: "Year-end major contribution.",
      timestamp: NOW - DAY * BigInt(90),
      transactionId: "TXN-2025-00912",
      paymentMethod: PaymentMethod.BankTransferInternational,
      paymentStatus: PaymentStatus.Completed,
      proofOfPaymentUrl: void 0,
      stripePaymentIntentId: void 0
    }
  ];
}
function generateSampleDisbursements() {
  return [
    {
      id: BigInt(1),
      waqfId: BigInt(1),
      beneficiaryPrincipal: MOCK_PRINCIPAL,
      amount: BigInt(74e5),
      currency: Currency.NGN,
      disbursedAt: NOW - DAY * BigInt(60),
      status: DisbursementStatus.Completed,
      notes: "Q3 2025 Scholarship Disbursement — Al-Noor Education Waqf. Covers semester fees for 12 scholars."
    },
    {
      id: BigInt(2),
      waqfId: BigInt(1),
      beneficiaryPrincipal: MOCK_PRINCIPAL,
      amount: BigInt(444e4),
      currency: Currency.NGN,
      disbursedAt: NOW - DAY * BigInt(120),
      status: DisbursementStatus.Completed,
      notes: "Q2 2025 Scholarship Disbursement — Living allowance for 8 scholars."
    },
    {
      id: BigInt(3),
      waqfId: BigInt(6),
      beneficiaryPrincipal: MOCK_PRINCIPAL,
      amount: BigInt(16400),
      currency: Currency.USD,
      disbursedAt: NOW - DAY * BigInt(30),
      status: DisbursementStatus.Completed,
      notes: "Annual family yield distribution — Al-Barakah Family Heritage Waqf."
    },
    {
      id: BigInt(4),
      waqfId: BigInt(1),
      beneficiaryPrincipal: MOCK_PRINCIPAL,
      amount: BigInt(925e4),
      currency: Currency.NGN,
      disbursedAt: NOW - DAY * BigInt(7),
      status: DisbursementStatus.Pending,
      notes: "Q4 2025 Scholarship Disbursement — pending admin confirmation."
    },
    {
      id: BigInt(5),
      waqfId: BigInt(4),
      beneficiaryPrincipal: MOCK_PRINCIPAL,
      amount: BigInt(1920),
      currency: Currency.EUR,
      disbursedAt: NOW - DAY * BigInt(15),
      status: DisbursementStatus.Completed,
      notes: "Maternal health programme quarterly yield — Rahma Waqf."
    }
  ];
}
function generateSampleRebalanceRecords() {
  return [
    {
      id: BigInt(1),
      waqfId: BigInt(1),
      proposedBy: MOCK_PRINCIPAL_2,
      proposedAt: NOW - DAY * BigInt(20),
      instruments: [
        {
          instrumentType: InstrumentType.Sukuk,
          amountInvested: BigInt(25e7),
          currency: Currency.NGN,
          dateInvested: NOW - DAY * BigInt(20),
          currentValue: BigInt(25e7),
          yieldAccrued: BigInt(0)
        },
        {
          instrumentType: InstrumentType.Murabaha,
          amountInvested: BigInt(15e7),
          currency: Currency.NGN,
          dateInvested: NOW - DAY * BigInt(20),
          currentValue: BigInt(15e7),
          yieldAccrued: BigInt(0)
        },
        {
          instrumentType: InstrumentType.CommodityMurabaha,
          amountInvested: BigInt(1e8),
          currency: Currency.NGN,
          dateInvested: NOW - DAY * BigInt(20),
          currentValue: BigInt(1e8),
          yieldAccrued: BigInt(0)
        }
      ],
      status: RebalanceStatus.Proposed,
      triggerSource: TriggerSource.Automated,
      adminNotes: "Auto-detected: Ijara allocation drifted to 19% (max threshold 15%). Rebalancing to increase Sukuk and reduce Ijara."
    },
    {
      id: BigInt(2),
      waqfId: BigInt(2),
      proposedBy: MOCK_PRINCIPAL_2,
      proposedAt: NOW - DAY * BigInt(45),
      instruments: [
        {
          instrumentType: InstrumentType.Sukuk,
          amountInvested: BigInt(7e5),
          currency: Currency.USD,
          dateInvested: NOW - DAY * BigInt(45),
          currentValue: BigInt(7e5),
          yieldAccrued: BigInt(0)
        },
        {
          instrumentType: InstrumentType.Ijara,
          amountInvested: BigInt(5e5),
          currency: Currency.USD,
          dateInvested: NOW - DAY * BigInt(45),
          currentValue: BigInt(5e5),
          yieldAccrued: BigInt(0)
        }
      ],
      status: RebalanceStatus.Approved,
      triggerSource: TriggerSource.Manual,
      adminNotes: "Approved by Shariah Board. Execution scheduled for next quarter."
    },
    {
      id: BigInt(3),
      waqfId: BigInt(6),
      proposedBy: MOCK_PRINCIPAL_2,
      proposedAt: NOW - DAY * BigInt(90),
      instruments: [
        {
          instrumentType: InstrumentType.Sukuk,
          amountInvested: BigInt(15e5),
          currency: Currency.USD,
          dateInvested: NOW - DAY * BigInt(90),
          currentValue: BigInt(1562e3),
          yieldAccrued: BigInt(62e3)
        },
        {
          instrumentType: InstrumentType.Musharakah,
          amountInvested: BigInt(1e6),
          currency: Currency.USD,
          dateInvested: NOW - DAY * BigInt(90),
          currentValue: BigInt(1082e3),
          yieldAccrued: BigInt(82e3)
        }
      ],
      status: RebalanceStatus.Executed,
      triggerSource: TriggerSource.Manual,
      adminNotes: "Successfully executed. Portfolio now aligned with conservative risk profile."
    }
  ];
}
function generateSampleGlobalRebalanceConfig() {
  return {
    thresholds: [
      {
        instrumentType: InstrumentType.Sukuk,
        minPct: BigInt(30),
        maxPct: BigInt(60)
      },
      {
        instrumentType: InstrumentType.Murabaha,
        minPct: BigInt(20),
        maxPct: BigInt(50)
      },
      {
        instrumentType: InstrumentType.Ijara,
        minPct: BigInt(5),
        maxPct: BigInt(25)
      },
      {
        instrumentType: InstrumentType.Musharakah,
        minPct: BigInt(5),
        maxPct: BigInt(30)
      },
      {
        instrumentType: InstrumentType.CommodityMurabaha,
        minPct: BigInt(5),
        maxPct: BigInt(20)
      }
    ],
    updatedAt: NOW - DAY * BigInt(7),
    updatedBy: MOCK_PRINCIPAL_2
  };
}
function generateSampleTriggerHistory() {
  return [
    {
      id: BigInt(1),
      waqfId: BigInt(1),
      detectedAt: NOW - DAY * BigInt(20),
      driftedInstruments: [InstrumentType.Ijara, InstrumentType.Sukuk],
      triggerSource: TriggerSource.Automated,
      proposalId: BigInt(1)
    },
    {
      id: BigInt(2),
      waqfId: BigInt(6),
      detectedAt: NOW - DAY * BigInt(7),
      driftedInstruments: [InstrumentType.Musharakah],
      triggerSource: TriggerSource.Automated,
      proposalId: void 0
    },
    {
      id: BigInt(3),
      waqfId: BigInt(2),
      detectedAt: NOW - DAY * BigInt(3),
      driftedInstruments: [
        InstrumentType.Murabaha,
        InstrumentType.CommodityMurabaha
      ],
      triggerSource: TriggerSource.Automated,
      proposalId: void 0
    }
  ];
}
function generateSampleClaims() {
  return [
    {
      id: BigInt(1),
      beneficiaryId: MOCK_PRINCIPAL,
      waqfId: BigInt(1),
      amount: BigInt(45e3),
      currency: Currency.NGN,
      status: ClaimStatus.Rejected,
      submissionDate: NOW - DAY * BigInt(14),
      rejectionNotes: "Insufficient yield accrued for this period."
    },
    {
      id: BigInt(2),
      beneficiaryId: MOCK_PRINCIPAL,
      waqfId: BigInt(4),
      amount: BigInt(12e4),
      currency: Currency.NGN,
      status: ClaimStatus.AdminApproved,
      submissionDate: NOW - DAY * BigInt(30),
      adminSignature: {
        signerRole: Role.Admin,
        signerPrincipal: MOCK_PRINCIPAL_2,
        notes: "Approved by Admin — awaiting Shariah co-signature.",
        timestamp: NOW - DAY * BigInt(28)
      }
    },
    {
      id: BigInt(3),
      beneficiaryId: MOCK_PRINCIPAL,
      waqfId: BigInt(1),
      amount: BigInt(75e3),
      currency: Currency.NGN,
      status: ClaimStatus.Approved,
      submissionDate: NOW - DAY * BigInt(60),
      adminSignature: {
        signerRole: Role.Admin,
        signerPrincipal: MOCK_PRINCIPAL_2,
        notes: "Approved.",
        timestamp: NOW - DAY * BigInt(58)
      },
      shariahSignature: {
        signerRole: Role.ShariahBoard,
        signerPrincipal: MOCK_PRINCIPAL_3,
        notes: "Shariah compliant.",
        timestamp: NOW - DAY * BigInt(55)
      }
    }
  ];
}
function generateSampleSuccessionRules() {
  return [
    {
      waqfId: BigInt(6),
      primaryHeir: {
        name: "Ibrahim Al-Hassan",
        contact: "ibrahim.alhassan@email.com",
        relationship: "Eldest Son",
        status: "Active"
      },
      backupHeir: {
        name: "Maryam Al-Hassan",
        contact: "+234 801 234 5678",
        relationship: "Eldest Daughter",
        status: "Active"
      },
      lastUpdated: NOW - DAY * BigInt(250),
      lastUpdatedBy: "aaaaa-aa"
    },
    {
      waqfId: BigInt(8),
      primaryHeir: {
        name: "Aisha Bello-Garba",
        contact: "aisha.bellogarba@email.com",
        relationship: "Daughter",
        status: "Active"
      },
      backupHeir: null,
      lastUpdated: NOW - DAY * BigInt(10),
      lastUpdatedBy: "aaaaa-aa"
    }
  ];
}
function generateSampleSuccessionEvents() {
  return [
    {
      id: BigInt(1),
      waqfId: BigInt(6),
      eventType: "HeirDesignated",
      heirName: "Ibrahim Al-Hassan",
      heirRole: "Primary",
      timestamp: NOW - DAY * BigInt(250),
      adminPrincipal: "aaaaa-aa",
      notes: "Designated as primary heir per donor instructions at waqf creation."
    },
    {
      id: BigInt(2),
      waqfId: BigInt(6),
      eventType: "HeirDesignated",
      heirName: "Maryam Al-Hassan",
      heirRole: "Backup",
      timestamp: NOW - DAY * BigInt(248),
      adminPrincipal: "aaaaa-aa",
      notes: "Backup heir designated to ensure continuity."
    },
    {
      id: BigInt(3),
      waqfId: BigInt(8),
      eventType: "HeirDesignated",
      heirName: "Aisha Bello-Garba",
      heirRole: "Primary",
      timestamp: NOW - DAY * BigInt(10),
      adminPrincipal: "aaaaa-aa",
      notes: null
    }
  ];
}
function generateSampleAppeals() {
  return [
    {
      id: BigInt(1),
      beneficiaryId: MOCK_PRINCIPAL,
      claimId: BigInt(1),
      grounds: AppealGrounds.CalculationError,
      caseDescription: "I believe the rejection was based on an incorrect yield calculation. The waqf portfolio showed a 9.2% annual yield in the Q3 report, which should have been sufficient to cover my allocation of ₦45,000 for the period. I request a recalculation of the available yield.",
      supportingNotes: "Reference: Q3 Portfolio Report dated 15 September 2025.",
      status: AppealStatus.AdminReview,
      submissionDate: NOW - DAY * BigInt(10),
      adminDecision: void 0,
      shariahDecision: void 0
    },
    {
      id: BigInt(2),
      beneficiaryId: MOCK_PRINCIPAL,
      claimId: BigInt(2),
      grounds: AppealGrounds.DelayedPayment,
      caseDescription: "My claim (ID #2) was approved by the Admin 28 days ago and has been awaiting Shariah Board co-signature ever since. The expected release window was 7–14 business days. This significant delay is causing financial hardship and I request urgent review and release of the approved disbursement.",
      supportingNotes: "Approval timestamp: 14 March 2026.",
      status: AppealStatus.ShariahReview,
      submissionDate: NOW - DAY * BigInt(5),
      adminDecision: {
        decision: AppealDecision.Escalate,
        deciderPrincipal: MOCK_PRINCIPAL_2,
        deciderRole: Role.Admin,
        notes: "Legitimate delay concern. Escalating to Shariah Board for binding ruling.",
        timestamp: NOW - DAY * BigInt(3)
      },
      shariahDecision: void 0
    },
    {
      id: BigInt(3),
      beneficiaryId: MOCK_PRINCIPAL,
      claimId: BigInt(1),
      grounds: AppealGrounds.EligibilityDispute,
      caseDescription: "In a prior quarter, my eligibility was challenged without formal notification. I was a named beneficiary in the waqf deed at the time of the relevant period. I have confirmed my standing with the original deed documentation. Please reinstate my eligibility for the disputed period.",
      status: AppealStatus.Resolved,
      submissionDate: NOW - DAY * BigInt(45),
      decisionDate: NOW - DAY * BigInt(30),
      decisionNotes: "Shariah Board reviewed the original waqf deed. Beneficiary eligibility confirmed. Claim returned to re-signature queue.",
      adminDecision: {
        decision: AppealDecision.Escalate,
        deciderPrincipal: MOCK_PRINCIPAL_2,
        deciderRole: Role.Admin,
        notes: "Eligibility requires Shariah Board clarification.",
        timestamp: NOW - DAY * BigInt(40)
      },
      shariahDecision: {
        decision: AppealDecision.Accept,
        deciderPrincipal: MOCK_PRINCIPAL_3,
        deciderRole: Role.ShariahBoard,
        notes: "Deed reviewed. Beneficiary is duly named and entitled. Claim reinstated for re-signature.",
        timestamp: NOW - DAY * BigInt(30)
      }
    }
  ];
}
export {
  generateSampleCauses as a,
  generateSampleSuccessionRules as b,
  generateSampleContributions as c,
  generateSampleAuditEntries as d,
  generateSampleSuccessionEvents as e,
  generateSampleRebalanceRecords as f,
  generateSampleWaqfs as g,
  generateSampleGlobalRebalanceConfig as h,
  generateSampleTriggerHistory as i,
  generateSampleDisbursements as j,
  generateSampleAppeals as k,
  generateSampleClaims as l
};
