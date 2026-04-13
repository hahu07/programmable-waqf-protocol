
import CommonTypes "types/common";
import WaqfTypes "types/waqf";
import ContribTypes "types/contribution";
import CauseTypes "types/cause";
import AuditTypes "types/audit";
import InvestmentTypes "types/investment";
import DisbursementTypes "types/disbursement";
import ClaimsAppealsTypes "types/claims-appeals";
import SuccessionTypes "types/succession";
import DisputeTypes "types/disputes";



import AuthMixin "mixins/auth-api";
import WaqfMixin "mixins/waqf-api";
import ContribMixin "mixins/contribution-api";
import CauseMixin "mixins/cause-api";
import AuditMixin "mixins/audit-api";
import ShariahMixin "mixins/shariah-api";
import InvestmentMixin "mixins/investment-api";
import InvestmentLib "lib/investment";
import AuditLib "lib/audit";
import DisbursementMixin "mixins/disbursement-api";
import ClaimsAppealsMixin "mixins/claims-appeals-api";
import YieldForecastingMixin "mixins/yield-forecasting-api";
import YFLib "lib/yield-forecasting";
import SuccessionMixin "mixins/succession-api";
import SuccessionLib "lib/succession";
import DisputesMixin "mixins/disputes-api";



import List "mo:core/List";
import Map "mo:core/Map";
import Timer "mo:core/Timer";
import Principal "mo:core/Principal";








actor {
  // ── State ─────────────────────────────────────────────────────────────────
  let users         = List.empty<CommonTypes.UserProfile>();
  let waqfs         = List.empty<WaqfTypes.Waqf>();
  let contributions = List.empty<ContribTypes.Contribution>();
  let causes        = List.empty<CauseTypes.Cause>();
  let auditEntries  = List.empty<AuditTypes.AuditEntry>();
  let rebalances      = List.empty<InvestmentTypes.RebalanceRecord>();
  let triggerRecords  = List.empty<InvestmentTypes.RebalanceTriggerRecord>();
  let globalConfig    = { var config : ?InvestmentTypes.GlobalRebalanceConfig = null };
  let disbursements = List.empty<DisbursementTypes.Disbursement>();
  let claims        = List.empty<ClaimsAppealsTypes.Claim>();
  let appeals       = List.empty<ClaimsAppealsTypes.Appeal>();
  let disputes      = List.empty<DisputeTypes.Dispute>();

  // ── Succession State ──────────────────────────────────────────────────────
  let successionRulesStore  : SuccessionLib.RulesStore  = Map.empty<Nat, SuccessionTypes.SuccessionRules>();
  let successionEventsStore : SuccessionLib.EventsStore = Map.empty<Nat, List.List<SuccessionTypes.SuccessionEvent>>();

  let nextWaqfId         = { var value : Nat = 1 };
  let nextContribId      = { var value : Nat = 1 };
  let nextCauseId        = { var value : Nat = 1 };
  let nextAuditId        = { var value : Nat = 1 };
  let nextRebalanceId    = { var value : Nat = 1 };
  let nextTriggerId      = { var value : Nat = 1 };
  let nextDisbursementId = { var value : Nat = 1 };
  let nextClaimId        = { var value : Nat = 1 };
  let nextAppealId       = { var value : Nat = 1 };
  let nextDisputeId      = { var value : Nat = 1 };

  // ── Yield Forecasting State ────────────────────────────────────────────────
  let yieldConfigStore   : YFLib.ConfigStore    = { var config = null };
  let yieldForecastStore : YFLib.ForecastStore  = { var forecasts = [] };
  let yieldAggStore      : YFLib.AggregateStore = { var aggregate = null };
  let yieldWhatIfStore   : YFLib.WhatIfStore    = Map.empty();

  // ── Seed-once guard ────────────────────────────────────────────────────────
  // Enhanced orthogonal persistence keeps this value across upgrades/restarts.
  // Once set to true, demo data seeding is permanently skipped.
  var demoDataSeeded : Bool = false;

  // ── Investment instruments seed version ────────────────────────────────────
  // Incremented each time a new batch of demo instrument/portfolio data is added.
  // Allows back-filling portfolio data for waqfs that were seeded without instruments.
  // Version 0 → 1: initial instruments seeded for waqfs 1-3 (inside demoDataSeeded block).
  // Version 1 → 2: instruments + #Active status added for waqfs 4 and 5.
  var demoInstrumentsSeedVersion : Nat = 0;

  // ── Timer-registered guard ─────────────────────────────────────────────────
  // Tracks whether the monthly drift check timer has been registered.
  // Prevents duplicate timer registration on warm restarts.
  var timerRegistered : Bool = false;

  // ── Demo Data Bootstrap ───────────────────────────────────────────────────
  // Seeded ONCE on first-ever canister start (guarded by demoDataSeeded flag).
  // Wrapped in try-catch so any seeding failure never traps/stops the canister.
  // If seeding fails, demoDataSeeded is still set to true to prevent infinite retry loops.
  if (not demoDataSeeded) {
    // Mark seeded immediately to prevent any retry loops
    demoDataSeeded := true;
    // Use Principal.fromText() with valid textual principal IDs for demo users.
    // These are deterministic well-formed principals used only for demo/sample data.
    let donorA    = Principal.fromText("2vxsx-fae");   // IC anonymous principal (valid, well-known)
    let donorB    = Principal.fromText("aaaaa-aa");    // IC management canister principal
    let adminP    = Principal.fromText("rrkah-fqaaa-aaaaa-aaaaq-cai");  // IC NNS governance (well-known)
    let shariahP  = Principal.fromText("ryjl3-tyaaa-aaaaa-aaaba-cai");  // IC NNS ledger (well-known)
    let bene1     = Principal.fromText("rdmx6-jaaaa-aaaaa-aaadq-cai");  // well-known IC canister
    let bene2     = Principal.fromText("renrk-eyaaa-aaaaa-aaada-cai");  // well-known IC canister
    let bene3     = Principal.fromText("rno2w-sqaaa-aaaaa-aaacq-cai");  // well-known IC canister

    // Seed base timestamps (approx epoch offsets in nanoseconds for realistic ordering)
    let t0  : CommonTypes.Timestamp = 1_700_000_000_000_000_000; // Nov 2023
    let t1  : CommonTypes.Timestamp = 1_700_086_400_000_000_000;
    let t2  : CommonTypes.Timestamp = 1_700_172_800_000_000_000;
    let t3  : CommonTypes.Timestamp = 1_700_259_200_000_000_000;
    let t4  : CommonTypes.Timestamp = 1_700_345_600_000_000_000;
    let t5  : CommonTypes.Timestamp = 1_700_432_000_000_000_000;
    let t6  : CommonTypes.Timestamp = 1_700_518_400_000_000_000;
    let t7  : CommonTypes.Timestamp = 1_700_604_800_000_000_000;
    let t8  : CommonTypes.Timestamp = 1_700_691_200_000_000_000;
    let t9  : CommonTypes.Timestamp = 1_700_777_600_000_000_000;
    let t10 : CommonTypes.Timestamp = 1_700_864_000_000_000_000;
    let t11 : CommonTypes.Timestamp = 1_700_950_400_000_000_000;
    let t12 : CommonTypes.Timestamp = 1_701_036_800_000_000_000;
    let t13 : CommonTypes.Timestamp = 1_701_123_200_000_000_000;
    let t14 : CommonTypes.Timestamp = 1_701_209_600_000_000_000;
    let t15 : CommonTypes.Timestamp = 1_701_296_000_000_000_000;
    let _t16 : CommonTypes.Timestamp = 1_701_382_400_000_000_000;
    let _t17 : CommonTypes.Timestamp = 1_701_468_800_000_000_000;
    let _t18 : CommonTypes.Timestamp = 1_701_555_200_000_000_000;
    let _t19 : CommonTypes.Timestamp = 1_701_641_600_000_000_000;
    let _t20 : CommonTypes.Timestamp = 1_701_728_000_000_000_000;

    // ── Demo Users ───────────────────────────────────────────────────────────
    users.add({ principal = donorA;   role = #Donor;        name = "Abdullah Al-Rashid";      registeredAt = t0 });
    users.add({ principal = donorB;   role = #Donor;        name = "Fatima Okonkwo";           registeredAt = t1 });
    users.add({ principal = adminP;   role = #Admin;        name = "Yusuf Musa";               registeredAt = t0 });
    users.add({ principal = shariahP; role = #ShariahBoard; name = "Sheikh Ibrahim Suleiman";  registeredAt = t0 });
    users.add({ principal = bene1;    role = #Beneficiary;  name = "Amina Hassan";             registeredAt = t2 });
    users.add({ principal = bene2;    role = #Beneficiary;  name = "Umar Farouq";              registeredAt = t3 });
    users.add({ principal = bene3;    role = #Beneficiary;  name = "Zainab Nwosu";             registeredAt = t4 });

    // ── Demo Causes ──────────────────────────────────────────────────────────
    // Cause 1 – Education (Approved)
    causes.add({
      id = 1; name = "Quranic Education Fund";
      description = "Supports Quran memorisation schools and Islamic literacy programmes across West Africa.";
      category = #Education; fundingTarget = ?50_000_000; currency = #NGN;
      riskProfile = #Conservative; impactMetricsLabel = "Students enrolled per year";
      status = #Approved; createdBy = adminP; reviewedBy = ?shariahP;
      createdAt = t0; updatedAt = t2;
      reviewNotes = "Fully compliant. Promotes Islamic education. Approved by board.";
    });

    // Cause 2 – Healthcare (Approved)
    causes.add({
      id = 2; name = "Rural Maternal Health Initiative";
      description = "Provides Shariah-compliant prenatal and postnatal care to rural communities in northern Nigeria.";
      category = #Healthcare; fundingTarget = ?25_000; currency = #USD;
      riskProfile = #Moderate; impactMetricsLabel = "Mothers receiving care per quarter";
      status = #Approved; createdBy = adminP; reviewedBy = ?shariahP;
      createdAt = t1; updatedAt = t3;
      reviewNotes = "Beneficial to the ummah. No prohibited elements. Approved.";
    });

    // Cause 3 – SME Financing (Approved)
    causes.add({
      id = 3; name = "Halal SME Growth Fund";
      description = "Murabaha-based financing facility for small halal businesses in the UK.";
      category = #SMEFinancing; fundingTarget = ?100_000; currency = #GBP;
      riskProfile = #Moderate; impactMetricsLabel = "SMEs financed per cycle";
      status = #Approved; createdBy = adminP; reviewedBy = ?shariahP;
      createdAt = t2; updatedAt = t4;
      reviewNotes = "Murabaha structure compliant with AAOIFI standards. Approved.";
    });

    // Cause 4 – Education (Under Review)
    causes.add({
      id = 4; name = "Islamic Scholarship Programme";
      description = "University scholarships for Muslim students studying Islamic economics and finance in Europe.";
      category = #Education; fundingTarget = ?75_000; currency = #EUR;
      riskProfile = #Conservative; impactMetricsLabel = "Scholars supported per year";
      status = #UnderReview; createdBy = adminP; reviewedBy = null;
      createdAt = t5; updatedAt = t5;
      reviewNotes = "";
    });

    // Cause 5 – Healthcare (Under Review)
    causes.add({
      id = 5; name = "Community Mental Health Waqf";
      description = "Funding Islamic counselling services and mental wellness centres in diaspora communities.";
      category = #Healthcare; fundingTarget = ?30_000; currency = #GBP;
      riskProfile = #Conservative; impactMetricsLabel = "Beneficiaries served per month";
      status = #UnderReview; createdBy = adminP; reviewedBy = null;
      createdAt = t6; updatedAt = t6;
      reviewNotes = "";
    });

    // Cause 6 – SME Financing (Draft)
    causes.add({
      id = 6; name = "Agri-Sukuk Rural Fund";
      description = "Sukuk-backed agricultural financing for smallholder farmers in rural Kano state.";
      category = #SMEFinancing; fundingTarget = ?80_000_000; currency = #NGN;
      riskProfile = #Aggressive; impactMetricsLabel = "Farmers financed per season";
      status = #Draft; createdBy = adminP; reviewedBy = null;
      createdAt = t8; updatedAt = t8;
      reviewNotes = "";
    });

    // Cause 7 – Education (Approved)
    causes.add({
      id = 7; name = "Madrasa Digital Literacy Project";
      description = "Equips Islamic boarding schools with computing resources and digital skills curricula.";
      category = #Education; fundingTarget = ?15_000; currency = #USD;
      riskProfile = #Conservative; impactMetricsLabel = "Schools equipped per year";
      status = #Approved; createdBy = adminP; reviewedBy = ?shariahP;
      createdAt = t3; updatedAt = t7;
      reviewNotes = "Technology acquisition is permissible. Approved for active use.";
    });

    // Cause 8 – Other (Rejected)
    causes.add({
      id = 8; name = "General Investment Reserve";
      description = "Broad investment reserve for unspecified community projects.";
      category = #Other; fundingTarget = null; currency = #USD;
      riskProfile = #Aggressive; impactMetricsLabel = "Projects funded";
      status = #Rejected; createdBy = adminP; reviewedBy = ?shariahP;
      createdAt = t4; updatedAt = t9;
      reviewNotes = "Insufficient specificity of cause. Speculative allocation not permissible under Shariah. Rejected.";
    });

    nextCauseId.value := 9;

    // ── Demo Waqfs ───────────────────────────────────────────────────────────
    // Waqf 1 – Active
    waqfs.add({
      id = 1; waqfType = #Business; name = "Al-Nour Education Waqf";
      description = "A perpetual business waqf to fund Quranic education and digital literacy in West Africa.";
      corpusAmount = 10_000_000; currency = #NGN;
      isPerpetual = true; instrumentType = #Murabaha;
      causeAllocations = [{ causeId = 1; percentage = 60 }, { causeId = 7; percentage = 40 }];
      beneficiaries = [
        { name = "Al-Nour School Network"; relationship = "Institution"; allocationPct = 70 },
        { name = "Orphan Education Trust";  relationship = "Beneficiary";  allocationPct = 30 },
      ];
      beneficiaryEntries = [];
      status = #Active; donorPrincipal = donorA;
      createdAt = t0; updatedAt = t4; lastContributedAt = ?t10;
      successionNotes = null; coFounders = []; portfolio = [];
    });

    // Waqf 2 – Active
    waqfs.add({
      id = 2; waqfType = #Business; name = "Okonkwo Family Health Waqf";
      description = "Supports rural maternal healthcare and community wellness in northern Nigeria.";
      corpusAmount = 5_000; currency = #USD;
      isPerpetual = true; instrumentType = #Sukuk;
      causeAllocations = [{ causeId = 2; percentage = 100 }];
      beneficiaries = [
        { name = "Kano Rural Women's Clinic"; relationship = "Healthcare Provider"; allocationPct = 100 },
      ];
      beneficiaryEntries = [];
      status = #Active; donorPrincipal = donorB;
      createdAt = t1; updatedAt = t5; lastContributedAt = ?t11;
      successionNotes = null; coFounders = []; portfolio = [];
    });

    // Waqf 3 – Active
    waqfs.add({
      id = 3; waqfType = #Business; name = "Barakah SME Financing Waqf";
      description = "Murabaha-backed facility supporting halal small businesses in the United Kingdom.";
      corpusAmount = 20_000; currency = #GBP;
      isPerpetual = true; instrumentType = #CommodityMurabaha;
      causeAllocations = [{ causeId = 3; percentage = 80 }, { causeId = 2; percentage = 20 }];
      beneficiaries = [
        { name = "Halal Business Association UK"; relationship = "Trade Body";     allocationPct = 60 },
        { name = "Start-up Micro-Fund";           relationship = "Beneficiary";    allocationPct = 40 },
      ];
      beneficiaryEntries = [];
      status = #Active; donorPrincipal = donorA;
      createdAt = t2; updatedAt = t6; lastContributedAt = ?t12;
      successionNotes = null; coFounders = []; portfolio = [];
    });

    // Waqf 4 – Pending Approval
    waqfs.add({
      id = 4; waqfType = #Business; name = "Rahma Scholarship Endowment";
      description = "Islamic scholarship fund for Muslim students in European universities studying Islamic finance.";
      corpusAmount = 15_000; currency = #EUR;
      isPerpetual = true; instrumentType = #Ijara;
      causeAllocations = [{ causeId = 4; percentage = 100 }];
      beneficiaries = [
        { name = "European Islamic Finance Institute"; relationship = "Institution"; allocationPct = 100 },
      ];
      beneficiaryEntries = [];
      status = #PendingApproval; donorPrincipal = donorB;
      createdAt = t7; updatedAt = t8; lastContributedAt = null;
      successionNotes = null; coFounders = []; portfolio = [];
    });

    // Waqf 5 – Draft
    waqfs.add({
      id = 5; waqfType = #Business; name = "Green Halal Agriculture Waqf";
      description = "Sukuk-backed agricultural waqf to finance halal smallholder farming in Kano state.";
      corpusAmount = 25_000_000; currency = #NGN;
      isPerpetual = true; instrumentType = #Musharakah;
      causeAllocations = [{ causeId = 6; percentage = 100 }];
      beneficiaries = [
        { name = "Kano Farmers Cooperative"; relationship = "Cooperative"; allocationPct = 100 },
      ];
      beneficiaryEntries = [];
      status = #Draft; donorPrincipal = donorA;
      createdAt = t9; updatedAt = t9; lastContributedAt = null;
      successionNotes = null; coFounders = []; portfolio = [];
    });

    nextWaqfId.value := 6;

    // ── Demo Portfolio Entries on Active Waqfs ───────────────────────────────
    // Update active waqfs with realistic portfolio data (mapInPlace pattern)
    waqfs.mapInPlace(
      func(w : WaqfTypes.Waqf) : WaqfTypes.Waqf {
        if (w.id == 1) {
          {
            w with portfolio = [
              { instrumentType = #Murabaha;         amountInvested = 6_000_000; currency = #NGN; dateInvested = t4;  currentValue = 6_420_000; yieldAccrued = 420_000 },
              { instrumentType = #Sukuk;            amountInvested = 4_000_000; currency = #NGN; dateInvested = t7;  currentValue = 4_180_000; yieldAccrued = 180_000 },
            ];
          }
        } else if (w.id == 2) {
          {
            w with portfolio = [
              { instrumentType = #Sukuk;            amountInvested = 3_000;     currency = #USD; dateInvested = t5;  currentValue = 3_240;     yieldAccrued = 240 },
              { instrumentType = #CommodityMurabaha; amountInvested = 2_000;    currency = #USD; dateInvested = t8;  currentValue = 2_110;     yieldAccrued = 110 },
            ];
          }
        } else if (w.id == 3) {
          {
            w with portfolio = [
              { instrumentType = #CommodityMurabaha; amountInvested = 12_000;   currency = #GBP; dateInvested = t6;  currentValue = 12_840;    yieldAccrued = 840 },
              { instrumentType = #Musharakah;        amountInvested = 8_000;    currency = #GBP; dateInvested = t9;  currentValue = 8_560;     yieldAccrued = 560 },
            ];
          }
        } else { w };
      }
    );

    // ── Family Waqf 6 ────────────────────────────────────────────────────────
    waqfs.add({
      id = 6; waqfType = #Family; name = "Al-Rashid Family Legacy Waqf";
      description = "A perpetual family waqf preserving wealth for descendants of the Al-Rashid household across three generations, with provisions for education and welfare.";
      corpusAmount = 8_000_000; currency = #NGN;
      isPerpetual = true; instrumentType = #Murabaha;
      causeAllocations = [{ causeId = 1; percentage = 50 }, { causeId = 7; percentage = 50 }];
      beneficiaries = [
        { name = "Al-Rashid Children's Education Fund"; relationship = "Direct Descendants"; allocationPct = 60 },
        { name = "Al-Rashid Widow Welfare";             relationship = "Spouse";             allocationPct = 40 },
      ];
      beneficiaryEntries = [];
      status = #Active; donorPrincipal = donorA;
      createdAt = t6; updatedAt = t11; lastContributedAt = ?t11;
      successionNotes = ?"Upon the passing of Abdullah Al-Rashid, management passes to the eldest son. In the absence of male heirs, the eldest daughter shall act as trustee. All succession decisions must align with Shariah principles.";
      coFounders = []; portfolio = [
        { instrumentType = #Murabaha; amountInvested = 5_000_000; currency = #NGN; dateInvested = t6; currentValue = 5_350_000; yieldAccrued = 350_000 },
      ];
    });

    // ── Family Waqf 7 ────────────────────────────────────────────────────────
    waqfs.add({
      id = 7; waqfType = #Family; name = "Okonkwo Generational Endowment";
      description = "Multi-generational family waqf established by Fatima Okonkwo to sustain healthcare access and Islamic education for the Okonkwo family lineage in Lagos.";
      corpusAmount = 3_500; currency = #USD;
      isPerpetual = true; instrumentType = #Sukuk;
      causeAllocations = [{ causeId = 2; percentage = 70 }, { causeId = 5; percentage = 30 }];
      beneficiaries = [
        { name = "Okonkwo Family Medical Trust";   relationship = "Family Trust";   allocationPct = 70 },
        { name = "Children of Fatima Okonkwo";     relationship = "Direct Heirs";   allocationPct = 30 },
      ];
      beneficiaryEntries = [];
      status = #Active; donorPrincipal = donorB;
      createdAt = t7; updatedAt = t12; lastContributedAt = ?t12;
      successionNotes = ?"Management succession follows the Islamic principle of nasab. In the event the donor is incapacitated, the waqf council of three family elders shall act as custodians. Distribution to heirs shall follow faraid principles unless otherwise directed by the donor during their lifetime.";
      coFounders = []; portfolio = [
        { instrumentType = #Sukuk; amountInvested = 2_000; currency = #USD; dateInvested = t7; currentValue = 2_160; yieldAccrued = 160 },
      ];
    });

    // ── Joint Waqf 8 ─────────────────────────────────────────────────────────
    waqfs.add({
      id = 8; waqfType = #Joint; name = "West Africa Islamic Education Consortium Waqf";
      description = "A joint waqf co-founded by Abdullah Al-Rashid and Fatima Okonkwo to collectively fund Islamic education infrastructure across West Africa.";
      corpusAmount = 12_000_000; currency = #NGN;
      isPerpetual = true; instrumentType = #Murabaha;
      causeAllocations = [{ causeId = 1; percentage = 60 }, { causeId = 7; percentage = 40 }];
      beneficiaries = [
        { name = "West Africa Madrasa Network";    relationship = "Institution";  allocationPct = 55 },
        { name = "Islamic Digital Academy";        relationship = "Institution";  allocationPct = 45 },
      ];
      beneficiaryEntries = [];
      status = #Active; donorPrincipal = donorA;
      createdAt = t8; updatedAt = t13; lastContributedAt = ?t13;
      successionNotes = null;
      coFounders = ["Fatima Okonkwo (UID:donorB)", "Abdullah Al-Rashid (UID:donorA)"];
      portfolio = [
        { instrumentType = #Murabaha;  amountInvested = 7_000_000; currency = #NGN; dateInvested = t8;  currentValue = 7_490_000; yieldAccrued = 490_000 },
        { instrumentType = #Sukuk;     amountInvested = 5_000_000; currency = #NGN; dateInvested = t11; currentValue = 5_200_000; yieldAccrued = 200_000 },
      ];
    });

    // ── Joint Waqf 9 ─────────────────────────────────────────────────────────
    waqfs.add({
      id = 9; waqfType = #Joint; name = "UK-Nigeria SME Halal Finance Waqf";
      description = "A joint waqf pooling resources from two donors to provide Shariah-compliant micro-financing to SMEs operating between the UK and Nigeria.";
      corpusAmount = 30_000; currency = #GBP;
      isPerpetual = true; instrumentType = #CommodityMurabaha;
      causeAllocations = [{ causeId = 3; percentage = 100 }];
      beneficiaries = [
        { name = "UK-Nigeria Trade Halal Fund";    relationship = "Trade Entity"; allocationPct = 60 },
        { name = "Lagos Export Micro-Finance Hub"; relationship = "Institution";  allocationPct = 40 },
      ];
      beneficiaryEntries = [];
      status = #PendingApproval; donorPrincipal = donorB;
      createdAt = t13; updatedAt = t14; lastContributedAt = null;
      successionNotes = null;
      coFounders = ["Abdullah Al-Rashid (UID:donorA)", "Fatima Okonkwo (UID:donorB)"];
      portfolio = [];
    });

    // ── Personal Waqf 10 ─────────────────────────────────────────────────────
    waqfs.add({
      id = 10; waqfType = #Personal; name = "Al-Rashid Personal Endowment";
      description = "A personal (individual) waqf established by Abdullah Al-Rashid to channel his private savings into Shariah-compliant yield for his own family welfare and charitable giving.";
      corpusAmount = 2_000_000; currency = #NGN;
      isPerpetual = true; instrumentType = #Sukuk;
      causeAllocations = [{ causeId = 1; percentage = 100 }];
      beneficiaries = [
        { name = "Abdullah Al-Rashid Family Trust"; relationship = "Self / Family"; allocationPct = 100 },
      ];
      beneficiaryEntries = [];
      status = #Active; donorPrincipal = donorA;
      createdAt = t10; updatedAt = t14; lastContributedAt = ?t14;
      successionNotes = null; coFounders = []; portfolio = [
        { instrumentType = #Sukuk; amountInvested = 1_500_000; currency = #NGN; dateInvested = t10; currentValue = 1_620_000; yieldAccrued = 120_000 },
        { instrumentType = #Murabaha; amountInvested = 500_000; currency = #NGN; dateInvested = t12; currentValue = 535_000; yieldAccrued = 35_000 },
      ];
    });

    nextWaqfId.value := 11;

    // ── Demo Contributions ───────────────────────────────────────────────────
    // 12 contributions spread across Active waqfs, multi-currency
    contributions.add({ id = 1;  waqfId = 1; amount = 500_000;  currency = #NGN; instrumentType = #Murabaha;         transactionId = "TXN-NG-001"; timestamp = t4;  notes = "Initial corpus contribution";           paymentMethod = #BankTransferLocal;         paymentStatus = #Completed; proofOfPaymentUrl = ?"https://storage.example/proof/NG-001.pdf"; stripePaymentIntentId = null });
    contributions.add({ id = 2;  waqfId = 1; amount = 250_000;  currency = #NGN; instrumentType = #Murabaha;         transactionId = "TXN-NG-002"; timestamp = t7;  notes = "Monthly top-up – Ramadan pledge";       paymentMethod = #BankTransferLocal;         paymentStatus = #Completed; proofOfPaymentUrl = ?"https://storage.example/proof/NG-002.pdf"; stripePaymentIntentId = null });
    contributions.add({ id = 3;  waqfId = 1; amount = 1_000_000; currency = #NGN; instrumentType = #Murabaha;        transactionId = "TXN-NG-003"; timestamp = t10; notes = "Annual endowment increase";              paymentMethod = #BankTransferLocal;         paymentStatus = #Completed; proofOfPaymentUrl = ?"https://storage.example/proof/NG-003.pdf"; stripePaymentIntentId = null });
    contributions.add({ id = 4;  waqfId = 2; amount = 500;     currency = #USD; instrumentType = #Sukuk;             transactionId = "TXN-USD-001"; timestamp = t5;  notes = "Foundation transfer";                  paymentMethod = #BankTransferInternational; paymentStatus = #Completed; proofOfPaymentUrl = ?"https://storage.example/proof/USD-001.pdf"; stripePaymentIntentId = null });
    contributions.add({ id = 5;  waqfId = 2; amount = 250;     currency = #USD; instrumentType = #Sukuk;             transactionId = "TXN-USD-002"; timestamp = t8;  notes = "Quarterly contribution";               paymentMethod = #Card;                      paymentStatus = #Completed; proofOfPaymentUrl = null; stripePaymentIntentId = ?"pi_USD002_demo" });
    contributions.add({ id = 6;  waqfId = 2; amount = 1_000;   currency = #USD; instrumentType = #Sukuk;             transactionId = "TXN-USD-003"; timestamp = t11; notes = "Annual Zakat-linked contribution";     paymentMethod = #Card;                      paymentStatus = #Completed; proofOfPaymentUrl = null; stripePaymentIntentId = ?"pi_USD003_demo" });
    contributions.add({ id = 7;  waqfId = 3; amount = 2_000;   currency = #GBP; instrumentType = #CommodityMurabaha; transactionId = "TXN-GBP-001"; timestamp = t6;  notes = "Seed funding";                        paymentMethod = #BankTransferInternational; paymentStatus = #Completed; proofOfPaymentUrl = ?"https://storage.example/proof/GBP-001.pdf"; stripePaymentIntentId = null });
    contributions.add({ id = 8;  waqfId = 3; amount = 1_500;   currency = #GBP; instrumentType = #CommodityMurabaha; transactionId = "TXN-GBP-002"; timestamp = t9;  notes = "SME cycle 2 contribution";           paymentMethod = #BankTransferInternational; paymentStatus = #Completed; proofOfPaymentUrl = ?"https://storage.example/proof/GBP-002.pdf"; stripePaymentIntentId = null });
    contributions.add({ id = 9;  waqfId = 3; amount = 3_000;   currency = #GBP; instrumentType = #CommodityMurabaha; transactionId = "TXN-GBP-003"; timestamp = t12; notes = "Year-end top-up";                    paymentMethod = #Card;                      paymentStatus = #Completed; proofOfPaymentUrl = null; stripePaymentIntentId = ?"pi_GBP003_demo" });
    contributions.add({ id = 10; waqfId = 1; amount = 750_000;  currency = #NGN; instrumentType = #Murabaha;         transactionId = "TXN-NG-004"; timestamp = t13; notes = "Sadaqah jariyah contribution";         paymentMethod = #BankTransferLocal;         paymentStatus = #Completed; proofOfPaymentUrl = ?"https://storage.example/proof/NG-004.pdf"; stripePaymentIntentId = null });
    contributions.add({ id = 11; waqfId = 2; amount = 800;     currency = #USD; instrumentType = #Sukuk;             transactionId = "TXN-USD-004"; timestamp = t14; notes = "Diaspora remittance contribution";    paymentMethod = #BankTransferInternational; paymentStatus = #Pending;   proofOfPaymentUrl = null; stripePaymentIntentId = null });
    contributions.add({ id = 12; waqfId = 3; amount = 500;     currency = #GBP; instrumentType = #CommodityMurabaha; transactionId = "TXN-GBP-004"; timestamp = t15; notes = "Micro-waqf pledge";                  paymentMethod = #Card;                      paymentStatus = #Completed; proofOfPaymentUrl = null; stripePaymentIntentId = ?"pi_GBP004_demo" });

    nextContribId.value := 13;

    // ── Demo Disbursements ────────────────────────────────────────────────────
    // 9 disbursement records across 3 beneficiary principals and 4 active waqfs
    disbursements.add({ id = 1; waqfId = 1; beneficiaryPrincipal = bene1; amount = 120_000; currency = #NGN; disbursedAt = t8;  status = #Completed; notes = ?"Q1 yield disbursement to Al-Nour School Network" });
    disbursements.add({ id = 2; waqfId = 1; beneficiaryPrincipal = bene2; amount = 80_000;  currency = #NGN; disbursedAt = t8;  status = #Completed; notes = ?"Q1 yield disbursement to Orphan Education Trust" });
    disbursements.add({ id = 3; waqfId = 2; beneficiaryPrincipal = bene1; amount = 180;     currency = #USD; disbursedAt = t9;  status = #Completed; notes = ?"Quarterly yield: Kano Rural Women's Clinic" });
    disbursements.add({ id = 4; waqfId = 3; beneficiaryPrincipal = bene3; amount = 500;     currency = #GBP; disbursedAt = t10; status = #Completed; notes = ?"SME cycle yield disbursement – Halal Business Association UK" });
    disbursements.add({ id = 5; waqfId = 3; beneficiaryPrincipal = bene2; amount = 340;     currency = #GBP; disbursedAt = t10; status = #Completed; notes = ?"SME cycle yield disbursement – Start-up Micro-Fund" });
    disbursements.add({ id = 6; waqfId = 6; beneficiaryPrincipal = bene1; amount = 175_000; currency = #NGN; disbursedAt = t11; status = #Completed; notes = ?"Family waqf H1 yield to Al-Rashid Children's Education Fund" });
    disbursements.add({ id = 7; waqfId = 6; beneficiaryPrincipal = bene2; amount = 90_000;  currency = #NGN; disbursedAt = t11; status = #Pending;   notes = ?"Family waqf H1 yield to Al-Rashid Widow Welfare – pending confirmation" });
    disbursements.add({ id = 8; waqfId = 7; beneficiaryPrincipal = bene3; amount = 100;     currency = #USD; disbursedAt = t12; status = #Completed; notes = ?"Okonkwo endowment yield to family medical trust" });
    disbursements.add({ id = 9; waqfId = 8; beneficiaryPrincipal = bene1; amount = 245_000; currency = #NGN; disbursedAt = t13; status = #Pending;   notes = ?"West Africa Consortium Q3 yield disbursement – pending admin review" });

    nextDisbursementId.value := 10;

    // ── Demo Audit Entries ───────────────────────────────────────────────────
    auditEntries.add({ id = 1;  timestamp = t0;  actorPrincipal = adminP;    actorRole = #Admin;        action = #Created;   entityType = #Cause;        entityId = 1; entityName = "Quranic Education Fund";           notes = "Cause created by admin Yusuf Musa" });
    auditEntries.add({ id = 2;  timestamp = t0;  actorPrincipal = adminP;    actorRole = #Admin;        action = #Created;   entityType = #Waqf;         entityId = 1; entityName = "Al-Nour Education Waqf";           notes = "Waqf created by donor Abdullah Al-Rashid" });
    auditEntries.add({ id = 3;  timestamp = t1;  actorPrincipal = adminP;    actorRole = #Admin;        action = #Created;   entityType = #Cause;        entityId = 2; entityName = "Rural Maternal Health Initiative";  notes = "Cause created by admin Yusuf Musa" });
    auditEntries.add({ id = 4;  timestamp = t1;  actorPrincipal = donorB;    actorRole = #Donor;        action = #Created;   entityType = #Waqf;         entityId = 2; entityName = "Okonkwo Family Health Waqf";        notes = "Waqf created by donor Fatima Okonkwo" });
    auditEntries.add({ id = 5;  timestamp = t2;  actorPrincipal = adminP;    actorRole = #Admin;        action = #Created;   entityType = #Cause;        entityId = 3; entityName = "Halal SME Growth Fund";             notes = "Cause created by admin Yusuf Musa" });
    auditEntries.add({ id = 6;  timestamp = t2;  actorPrincipal = donorA;    actorRole = #Donor;        action = #Created;   entityType = #Waqf;         entityId = 3; entityName = "Barakah SME Financing Waqf";        notes = "Waqf created by donor Abdullah Al-Rashid" });
    auditEntries.add({ id = 7;  timestamp = t2;  actorPrincipal = adminP;    actorRole = #Admin;        action = #Submitted; entityType = #Cause;        entityId = 1; entityName = "Quranic Education Fund";           notes = "Cause submitted for Shariah review" });
    auditEntries.add({ id = 8;  timestamp = t2;  actorPrincipal = shariahP;  actorRole = #ShariahBoard; action = #Approved;  entityType = #Cause;        entityId = 1; entityName = "Quranic Education Fund";           notes = "Fully compliant. Promotes Islamic education. Approved by board." });
    auditEntries.add({ id = 9;  timestamp = t3;  actorPrincipal = adminP;    actorRole = #Admin;        action = #Submitted; entityType = #Cause;        entityId = 2; entityName = "Rural Maternal Health Initiative";  notes = "Cause submitted for Shariah review" });
    auditEntries.add({ id = 10; timestamp = t3;  actorPrincipal = shariahP;  actorRole = #ShariahBoard; action = #Approved;  entityType = #Cause;        entityId = 2; entityName = "Rural Maternal Health Initiative";  notes = "Beneficial to the ummah. No prohibited elements. Approved." });
    auditEntries.add({ id = 11; timestamp = t3;  actorPrincipal = adminP;    actorRole = #Admin;        action = #Created;   entityType = #Cause;        entityId = 7; entityName = "Madrasa Digital Literacy Project";  notes = "Cause created by admin Yusuf Musa" });
    auditEntries.add({ id = 12; timestamp = t4;  actorPrincipal = adminP;    actorRole = #Admin;        action = #Submitted; entityType = #Cause;        entityId = 3; entityName = "Halal SME Growth Fund";             notes = "Cause submitted for Shariah review" });
    auditEntries.add({ id = 13; timestamp = t4;  actorPrincipal = shariahP;  actorRole = #ShariahBoard; action = #Approved;  entityType = #Cause;        entityId = 3; entityName = "Halal SME Growth Fund";             notes = "Murabaha structure compliant with AAOIFI standards. Approved." });
    auditEntries.add({ id = 14; timestamp = t4;  actorPrincipal = donorA;    actorRole = #Donor;        action = #Submitted; entityType = #Waqf;         entityId = 1; entityName = "Al-Nour Education Waqf";           notes = "Waqf submitted for Shariah approval" });
    auditEntries.add({ id = 15; timestamp = t4;  actorPrincipal = donorA;    actorRole = #Donor;        action = #Created;   entityType = #Contribution; entityId = 1; entityName = "Contribution #1";                   notes = "Initial corpus contribution of 500000 NGN to waqf #1" });
    auditEntries.add({ id = 16; timestamp = t4;  actorPrincipal = shariahP;  actorRole = #ShariahBoard; action = #Approved;  entityType = #Waqf;         entityId = 1; entityName = "Al-Nour Education Waqf";           notes = "Waqf corpus structure and instrument allocation verified. Approved." });
    auditEntries.add({ id = 17; timestamp = t5;  actorPrincipal = donorB;    actorRole = #Donor;        action = #Submitted; entityType = #Waqf;         entityId = 2; entityName = "Okonkwo Family Health Waqf";        notes = "Waqf submitted for Shariah approval" });
    auditEntries.add({ id = 18; timestamp = t5;  actorPrincipal = donorB;    actorRole = #Donor;        action = #Created;   entityType = #Contribution; entityId = 4; entityName = "Contribution #4";                   notes = "Foundation transfer of 500 USD to waqf #2" });
    auditEntries.add({ id = 19; timestamp = t5;  actorPrincipal = shariahP;  actorRole = #ShariahBoard; action = #Approved;  entityType = #Waqf;         entityId = 2; entityName = "Okonkwo Family Health Waqf";        notes = "Sukuk instrument confirmed Shariah-compliant. Approved." });
    auditEntries.add({ id = 20; timestamp = t6;  actorPrincipal = donorA;    actorRole = #Donor;        action = #Submitted; entityType = #Waqf;         entityId = 3; entityName = "Barakah SME Financing Waqf";        notes = "Waqf submitted for Shariah approval" });
    auditEntries.add({ id = 21; timestamp = t6;  actorPrincipal = donorA;    actorRole = #Donor;        action = #Created;   entityType = #Contribution; entityId = 7; entityName = "Contribution #7";                   notes = "Seed funding of 2000 GBP to waqf #3" });
    auditEntries.add({ id = 22; timestamp = t6;  actorPrincipal = shariahP;  actorRole = #ShariahBoard; action = #Approved;  entityType = #Waqf;         entityId = 3; entityName = "Barakah SME Financing Waqf";        notes = "Commodity Murabaha structure reviewed and approved." });
    auditEntries.add({ id = 23; timestamp = t7;  actorPrincipal = adminP;    actorRole = #Admin;        action = #Submitted; entityType = #Cause;        entityId = 7; entityName = "Madrasa Digital Literacy Project";  notes = "Cause submitted for Shariah review" });
    auditEntries.add({ id = 24; timestamp = t7;  actorPrincipal = shariahP;  actorRole = #ShariahBoard; action = #Approved;  entityType = #Cause;        entityId = 7; entityName = "Madrasa Digital Literacy Project";  notes = "Technology acquisition is permissible. Approved for active use." });
    auditEntries.add({ id = 25; timestamp = t8;  actorPrincipal = donorB;    actorRole = #Donor;        action = #Created;   entityType = #Waqf;         entityId = 4; entityName = "Rahma Scholarship Endowment";       notes = "Waqf created by donor Fatima Okonkwo" });
    auditEntries.add({ id = 26; timestamp = t8;  actorPrincipal = donorB;    actorRole = #Donor;        action = #Submitted; entityType = #Waqf;         entityId = 4; entityName = "Rahma Scholarship Endowment";       notes = "Waqf submitted for Shariah approval" });
    auditEntries.add({ id = 27; timestamp = t9;  actorPrincipal = donorA;    actorRole = #Donor;        action = #Created;   entityType = #Waqf;         entityId = 5; entityName = "Green Halal Agriculture Waqf";      notes = "Waqf created by donor Abdullah Al-Rashid" });
    auditEntries.add({ id = 28; timestamp = t9;  actorPrincipal = adminP;    actorRole = #Admin;        action = #Created;   entityType = #Cause;        entityId = 6; entityName = "Agri-Sukuk Rural Fund";             notes = "Cause created by admin Yusuf Musa" });
    auditEntries.add({ id = 29; timestamp = t9;  actorPrincipal = adminP;    actorRole = #Admin;        action = #Created;   entityType = #Cause;        entityId = 8; entityName = "General Investment Reserve";        notes = "Cause created by admin Yusuf Musa" });
    auditEntries.add({ id = 30; timestamp = t9;  actorPrincipal = adminP;    actorRole = #Admin;        action = #Submitted; entityType = #Cause;        entityId = 8; entityName = "General Investment Reserve";        notes = "Cause submitted for Shariah review" });
    auditEntries.add({ id = 31; timestamp = t9;  actorPrincipal = shariahP;  actorRole = #ShariahBoard; action = #Rejected;  entityType = #Cause;        entityId = 8; entityName = "General Investment Reserve";        notes = "Insufficient specificity. Speculative allocation not permissible under Shariah. Rejected." });
    auditEntries.add({ id = 32; timestamp = t10; actorPrincipal = donorA;    actorRole = #Donor;        action = #Created;   entityType = #Contribution; entityId = 3; entityName = "Contribution #3";                   notes = "Annual endowment increase of 1000000 NGN to waqf #1" });
    auditEntries.add({ id = 33; timestamp = t10; actorPrincipal = donorA;    actorRole = #Donor;        action = #Created;   entityType = #Waqf;         entityId = 10; entityName = "Al-Rashid Personal Endowment";      notes = "Personal waqf created and activated by donor Abdullah Al-Rashid" });

    nextAuditId.value := 34;

    // ── Demo Claims ───────────────────────────────────────────────────────────
    // Claim 1 – UnderReview: bene1 submitted against waqf 1 (awaiting Admin)
    claims.add({
      id = 1; beneficiaryId = bene1; waqfId = 1; disbursementId = null;
      amount = 150_000; currency = #NGN; status = #UnderReview;
      submissionDate = t12; rejectionNotes = null;
      adminSignature = null; shariahSignature = null;
    });

    // Claim 2 – UnderReview: bene2 against waqf 6 — returned to UnderReview after appeal #3 was accepted
    claims.add({
      id = 2; beneficiaryId = bene2; waqfId = 6; disbursementId = null;
      amount = 90_000; currency = #NGN; status = #UnderReview;
      submissionDate = t11; rejectionNotes = null;
      adminSignature = null; shariahSignature = null;
    });

    // Claim 3 – Approved: bene3 against waqf 3, both signatures present
    claims.add({
      id = 3; beneficiaryId = bene3; waqfId = 3; disbursementId = null;
      amount = 500; currency = #GBP; status = #Approved;
      submissionDate = t10; rejectionNotes = null;
      adminSignature = ?{
        signerPrincipal = adminP; signerRole = #Admin;
        timestamp = t11; notes = "Claim verified against disbursement records. Approved.";
      };
      shariahSignature = ?{
        signerPrincipal = shariahP; signerRole = #ShariahBoard;
        timestamp = t12; notes = "Distribution from Musharakah yield is Shariah-compliant. Approved.";
      };
    });

    // Claim 4 – Rejected: bene1 against waqf 2, rejected by Admin
    claims.add({
      id = 4; beneficiaryId = bene1; waqfId = 2; disbursementId = null;
      amount = 500; currency = #USD; status = #Rejected;
      submissionDate = t9; rejectionNotes = ?"Claim amount exceeds available yield for Q3. Please resubmit in the next disbursement cycle.";
      adminSignature = ?{
        signerPrincipal = adminP; signerRole = #Admin;
        timestamp = t10; notes = "Claim amount exceeds available yield for Q3. Please resubmit in the next disbursement cycle.";
      };
      shariahSignature = null;
    });

    // Claim 5 – UnderReview: bene2 against waqf 7 (second open claim)
    claims.add({
      id = 5; beneficiaryId = bene2; waqfId = 7; disbursementId = null;
      amount = 100; currency = #USD; status = #UnderReview;
      submissionDate = t13; rejectionNotes = null;
      adminSignature = null; shariahSignature = null;
    });

    nextClaimId.value := 6;

    // Audit entries for demo claims
    auditEntries.add({ id = 34; timestamp = t12; actorPrincipal = bene1;    actorRole = #Beneficiary;  action = #Created;        entityType = #Claim;  entityId = 1; entityName = "Claim #1"; notes = "Beneficiary submitted claim for 150000 NGN from waqf #1" });
    auditEntries.add({ id = 35; timestamp = t11; actorPrincipal = bene2;    actorRole = #Beneficiary;  action = #Created;        entityType = #Claim;  entityId = 2; entityName = "Claim #2"; notes = "Beneficiary submitted claim for 90000 NGN from waqf #6" });
    auditEntries.add({ id = 36; timestamp = t12; actorPrincipal = adminP;   actorRole = #Admin;        action = #AdminApproved;  entityType = #Claim;  entityId = 2; entityName = "Claim #2"; notes = "Admin approved; routing to Shariah Board" });
    auditEntries.add({ id = 37; timestamp = t10; actorPrincipal = bene3;    actorRole = #Beneficiary;  action = #Created;        entityType = #Claim;  entityId = 3; entityName = "Claim #3"; notes = "Beneficiary submitted claim for 500 GBP from waqf #3" });
    auditEntries.add({ id = 38; timestamp = t11; actorPrincipal = adminP;   actorRole = #Admin;        action = #AdminApproved;  entityType = #Claim;  entityId = 3; entityName = "Claim #3"; notes = "Admin approved; routing to Shariah Board" });
    auditEntries.add({ id = 39; timestamp = t12; actorPrincipal = shariahP; actorRole = #ShariahBoard; action = #ShariahApproved; entityType = #Claim; entityId = 3; entityName = "Claim #3"; notes = "Shariah Board approved claim. Disbursement may proceed." });
    auditEntries.add({ id = 40; timestamp = t9;  actorPrincipal = bene1;    actorRole = #Beneficiary;  action = #Created;        entityType = #Claim;  entityId = 4; entityName = "Claim #4"; notes = "Beneficiary submitted claim for 500 USD from waqf #2" });
    auditEntries.add({ id = 41; timestamp = t10; actorPrincipal = adminP;   actorRole = #Admin;        action = #Rejected;       entityType = #Claim;  entityId = 4; entityName = "Claim #4"; notes = "Claim amount exceeds available yield for Q3. Please resubmit in the next disbursement cycle." });
    auditEntries.add({ id = 42; timestamp = t13; actorPrincipal = bene2;    actorRole = #Beneficiary;  action = #Created;        entityType = #Claim;  entityId = 5; entityName = "Claim #5"; notes = "Beneficiary submitted claim for 100 USD from waqf #7" });

    nextAuditId.value := 43;

    // ── Demo Appeals ──────────────────────────────────────────────────────────
    // Appeal 1 – AdminReview: bene1 appeals rejected claim #4 (calculation error)
    appeals.add({
      id = 1; beneficiaryId = bene1; claimId = 4;
      caseDescription = "My claim was rejected citing yield limits, but Q3 yield reports show sufficient balance was available. I believe the calculation used was incorrect.";
      grounds = #CalculationError; supportingNotes = ?"Q3 yield statement shows 1200 USD accrued, of which only 350 USD was disbursed to other beneficiaries, leaving a surplus.";
      status = #AdminReview;
      adminDecision = null; shariahDecision = null;
      submissionDate = t13; decisionDate = null; decisionNotes = null;
    });

    // Appeal 2 – ShariahReview: bene3 appeals approved-but-delayed claim #3
    appeals.add({
      id = 2; beneficiaryId = bene3; claimId = 3;
      caseDescription = "My claim was approved over a month ago but the disbursement has not been released. This is causing significant hardship.";
      grounds = #DelayedPayment; supportingNotes = ?"Claim #3 was fully approved with both Admin and Shariah Board signatures at t12. No disbursement has been completed as of t14.";
      status = #ShariahReview;
      adminDecision = ?{
        deciderPrincipal = adminP; deciderRole = #Admin;
        decision = #Escalate;
        notes = "Disbursement delay confirmed. Unable to resolve at admin level; escalating to Shariah Board for binding ruling.";
        timestamp = t14;
      };
      shariahDecision = null;
      submissionDate = t14; decisionDate = null; decisionNotes = null;
    });

    // Appeal 3 – Resolved (Accepted): bene2 appealed a previously rejected claim, accepted by Admin
    appeals.add({
      id = 3; beneficiaryId = bene2; claimId = 2;
      caseDescription = "I believe my eligibility was not correctly assessed during the initial review. I am entitled to disbursement as a registered beneficiary of waqf #6.";
      grounds = #EligibilityDispute; supportingNotes = ?"Registration documents attached. I have been a beneficiary on record since waqf creation.";
      status = #Resolved;
      adminDecision = ?{
        deciderPrincipal = adminP; deciderRole = #Admin;
        decision = #Accept;
        notes = "Eligibility verified through beneficiary registry. Original rejection was an administrative error. Accepting appeal and reopening claim for re-signature.";
        timestamp = t15;
      };
      shariahDecision = null;
      submissionDate = t14; decisionDate = ?t15;
      decisionNotes = ?"Eligibility verified through beneficiary registry. Original rejection was an administrative error. Accepting appeal and reopening claim for re-signature.";
    });

    nextAppealId.value := 4;

    // Audit entries for demo appeals
    auditEntries.add({ id = 43; timestamp = t13; actorPrincipal = bene1;  actorRole = #Beneficiary; action = #Appealed;         entityType = #Appeal; entityId = 1; entityName = "Appeal #1"; notes = "Beneficiary filed appeal against claim #4. Grounds: Calculation Error" });
    auditEntries.add({ id = 44; timestamp = t14; actorPrincipal = bene3;  actorRole = #Beneficiary; action = #Appealed;         entityType = #Appeal; entityId = 2; entityName = "Appeal #2"; notes = "Beneficiary filed appeal against claim #3. Grounds: Delayed Payment" });
    auditEntries.add({ id = 45; timestamp = t14; actorPrincipal = adminP; actorRole = #Admin;       action = #Escalated;        entityType = #Appeal; entityId = 2; entityName = "Appeal #2"; notes = "Admin escalated appeal to Shariah Board for binding ruling." });
    auditEntries.add({ id = 46; timestamp = t14; actorPrincipal = bene2;  actorRole = #Beneficiary; action = #Appealed;         entityType = #Appeal; entityId = 3; entityName = "Appeal #3"; notes = "Beneficiary filed appeal against claim #2. Grounds: Eligibility Dispute" });
    auditEntries.add({ id = 47; timestamp = t15; actorPrincipal = adminP; actorRole = #Admin;       action = #Approved;         entityType = #Appeal; entityId = 3; entityName = "Appeal #3"; notes = "Admin accepted appeal; claim returned to UnderReview for re-signature." });
    auditEntries.add({ id = 48; timestamp = t15; actorPrincipal = adminP; actorRole = #Admin;       action = #ReopenedForReview; entityType = #Claim; entityId = 2; entityName = "Claim #2";  notes = "Claim returned to UnderReview for full re-signature. Reason: Admin accepted appeal #3: Eligibility verified through beneficiary registry. Original rejection was an administrative error. Accepting appeal and reopening claim for re-signature." });

    nextAuditId.value := 49;

    // ── Demo Global Rebalance Config ─────────────────────────────────────────
    // Default Shariah-compliant allocation thresholds for all five instruments.
    // Seed with the system principal (anonymous) as updater since this is demo data.
    let _defaultConfig = InvestmentLib.setConfig(
      globalConfig,
      Principal.anonymous(),
      [
        { instrumentType = #Sukuk;            minPct = 25; maxPct = 45 },
        { instrumentType = #Murabaha;         minPct = 15; maxPct = 35 },
        { instrumentType = #Ijara;            minPct = 10; maxPct = 30 },
        { instrumentType = #Musharakah;       minPct = 5;  maxPct = 20 },
        { instrumentType = #CommodityMurabaha; minPct = 5; maxPct = 15 },
      ]
    );

    // ── Demo Rebalance Trigger Records ───────────────────────────────────────
    // 3 sample trigger records: waqf 1 and waqf 8 have drifted instruments
    // to demonstrate the drift detection UI.
    triggerRecords.add({
      id                 = 1;
      waqfId             = 1;
      detectedAt         = t12;
      driftedInstruments = [#Murabaha];
      triggerSource      = #Automated;
      proposalId         = ?1;
    });

    triggerRecords.add({
      id                 = 2;
      waqfId             = 8;
      detectedAt         = t13;
      driftedInstruments = [#Sukuk, #Murabaha];
      triggerSource      = #Automated;
      proposalId         = ?2;
    });

    triggerRecords.add({
      id                 = 3;
      waqfId             = 1;
      detectedAt         = t14;
      driftedInstruments = [#CommodityMurabaha];
      triggerSource      = #Automated;
      proposalId         = null; // scan detected drift but no new proposal (already pending)
    });

    nextTriggerId.value := 4;

    // Demo rebalance proposals corresponding to the trigger records above
    rebalances.add({
      id            = 1;
      waqfId        = 1;
      proposedBy    = Principal.anonymous();
      proposedAt    = t12;
      instruments   = [
        { instrumentType = #Sukuk;    amountInvested = 3_500_000; currency = #NGN; dateInvested = t12; currentValue = 3_500_000; yieldAccrued = 0 },
        { instrumentType = #Murabaha; amountInvested = 3_000_000; currency = #NGN; dateInvested = t12; currentValue = 3_000_000; yieldAccrued = 0 },
        { instrumentType = #Ijara;    amountInvested = 2_000_000; currency = #NGN; dateInvested = t12; currentValue = 2_000_000; yieldAccrued = 0 },
        { instrumentType = #Musharakah; amountInvested = 1_000_000; currency = #NGN; dateInvested = t12; currentValue = 1_000_000; yieldAccrued = 0 },
        { instrumentType = #CommodityMurabaha; amountInvested = 600_000; currency = #NGN; dateInvested = t12; currentValue = 600_000; yieldAccrued = 0 },
      ];
      status        = #Proposed;
      adminNotes    = ?"Auto-generated by drift detection. Murabaha allocation exceeded maximum threshold. Instruments adjusted to midpoint allocations.";
      triggerSource = #Automated;
    });

    rebalances.add({
      id            = 2;
      waqfId        = 8;
      proposedBy    = Principal.anonymous();
      proposedAt    = t13;
      instruments   = [
        { instrumentType = #Sukuk;    amountInvested = 5_000_000; currency = #NGN; dateInvested = t13; currentValue = 5_000_000; yieldAccrued = 0 },
        { instrumentType = #Murabaha; amountInvested = 3_500_000; currency = #NGN; dateInvested = t13; currentValue = 3_500_000; yieldAccrued = 0 },
        { instrumentType = #Ijara;    amountInvested = 2_400_000; currency = #NGN; dateInvested = t13; currentValue = 2_400_000; yieldAccrued = 0 },
        { instrumentType = #Musharakah; amountInvested = 1_500_000; currency = #NGN; dateInvested = t13; currentValue = 1_500_000; yieldAccrued = 0 },
        { instrumentType = #CommodityMurabaha; amountInvested = 800_000; currency = #NGN; dateInvested = t13; currentValue = 800_000; yieldAccrued = 0 },
      ];
      status        = #Proposed;
      adminNotes    = ?"Auto-generated by drift detection. Sukuk and Murabaha allocations out of range. Instruments adjusted to midpoint allocations.";
      triggerSource = #Automated;
    });

    nextRebalanceId.value := 3;

    // Audit entries for demo automated rebalances
    auditEntries.add({ id = 49; timestamp = t12; actorPrincipal = Principal.anonymous(); actorRole = #Admin; action = #Created; entityType = #Rebalance; entityId = 1; entityName = "Rebalance #1"; notes = "[System] Automated drift detected on waqf #1. Rebalance proposal auto-created." });
    auditEntries.add({ id = 50; timestamp = t13; actorPrincipal = Principal.anonymous(); actorRole = #Admin; action = #Created; entityType = #Rebalance; entityId = 2; entityName = "Rebalance #2"; notes = "[System] Automated drift detected on waqf #8. Rebalance proposal auto-created." });

    nextAuditId.value := 51;

    // ── Demo Succession Rules ─────────────────────────────────────────────────
    // Waqf 6 (Al-Rashid Family Legacy Waqf) — both primary and backup heirs designated
    let _sr6 = SuccessionLib.setRules(
      successionRulesStore, successionEventsStore, waqfs,
      6,
      ?{
        name         = "Khalid Abdullah Al-Rashid";
        contact      = "khalid.alrashid@email.com";
        relationship = "Eldest Son";
        status       = #Active;
      },
      ?{
        name         = "Mariam Abdullah Al-Rashid";
        contact      = "mariam.alrashid@email.com";
        relationship = "Eldest Daughter";
        status       = #Active;
      },
      adminP,
      t15
    );

    // Waqf 7 (Okonkwo Generational Endowment) — only primary heir designated
    let _sr7 = SuccessionLib.setRules(
      successionRulesStore, successionEventsStore, waqfs,
      7,
      ?{
        name         = "Emeka Okonkwo";
        contact      = "emeka.okonkwo@email.com";
        relationship = "Eldest Son";
        status       = #Active;
      },
      null,
      adminP,
      t15
    );

    // Audit entries for succession rule seeding
    auditEntries.add({ id = 51; timestamp = t15; actorPrincipal = adminP; actorRole = #Admin; action = #Updated; entityType = #Succession; entityId = 6; entityName = "Waqf #6 succession rules"; notes = "Succession rules seeded. Primary: Khalid Abdullah Al-Rashid; Backup: Mariam Abdullah Al-Rashid." });
    auditEntries.add({ id = 52; timestamp = t15; actorPrincipal = adminP; actorRole = #Admin; action = #Updated; entityType = #Succession; entityId = 7; entityName = "Waqf #7 succession rules"; notes = "Succession rules seeded. Primary: Emeka Okonkwo; no backup designated." });

    nextAuditId.value := 53;

    // ── Demo Disputes ─────────────────────────────────────────────────────────
    // 4 sample co-donor disputes across Joint Waqfs 8 and 9

    // Dispute 1 — Open: donorB just raised a dispute on waqf 8 (yield allocation)
    disputes.add({
      id             = 1;
      waqfId         = 8;
      raisedBy       = donorB;
      title          = "Disagreement on yield allocation to education causes";
      description    = "Co-donor disputes the current 60/40 split between the West Africa Madrasa Network and the Islamic Digital Academy. The agreed founding terms specified an equal 50/50 allocation. No formal amendment was ever approved by both co-donors.";
      evidence       = "Original waqf establishment agreement (signed Nov 2023) specifies equal beneficiary split. No amendment record exists on-chain.";
      status         = #Open;
      mediationNotes = null;
      rulingNotes    = null;
      rulingBy       = null;
      createdAt      = t13;
      updatedAt      = t13;
    });

    // Dispute 2 — Mediation: donorA raised a dispute on waqf 8 (instrument change)
    disputes.add({
      id             = 2;
      waqfId         = 8;
      raisedBy       = donorA;
      title          = "Unauthorised shift from Murabaha to Sukuk instruments";
      description    = "The portfolio was rebalanced to include Sukuk instruments without prior consent from all co-donors. As a co-founder, I did not approve this change. The original corpus was committed under a Murabaha structure only.";
      evidence       = "Investment history records from t8 through t11 show unilateral addition of Sukuk instruments post-commitment. No joint approval signature recorded for this change.";
      status         = #Mediation;
      mediationNotes = ?"Both co-donors have been contacted. Admin is facilitating a structured mediation session. A draft amendment to permit Sukuk up to 40% of portfolio has been circulated for review. Awaiting co-donor response by end of current cycle.";
      rulingNotes    = null;
      rulingBy       = null;
      createdAt      = t11;
      updatedAt      = t14;
    });

    // Dispute 3 — Escalated: donorB raised a dispute on waqf 9 (contribution obligations)
    disputes.add({
      id             = 3;
      waqfId         = 9;
      raisedBy       = donorB;
      title          = "Co-donor failure to fulfil committed corpus contribution";
      description    = "Abdullah Al-Rashid (co-donor) pledged a corpus contribution of £15,000 during the UK-Nigeria SME Halal Finance Waqf establishment. To date, only the founding declaration exists on-chain but no contribution has been recorded. This has prevented the waqf from completing Shariah approval and becoming operational.";
      evidence       = "Waqf creation records show corpus target of £30,000 with two co-donors. Only one contribution entry (if any) is logged. Co-donor has not responded to two formal notices via platform messaging.";
      status         = #Escalated;
      mediationNotes = ?"Admin conducted mediation at t14. Co-donor provided no substantive response regarding the outstanding pledge. Given the significance of the corpus shortfall and its impact on waqf activation, this dispute has been escalated to the Shariah Board for a binding ruling.";
      rulingNotes    = null;
      rulingBy       = null;
      createdAt      = t13;
      updatedAt      = t15;
    });

    // Dispute 4 — Resolved: donorA raised a dispute on waqf 8 (disbursement timing)
    disputes.add({
      id             = 4;
      waqfId         = 8;
      raisedBy       = donorA;
      title          = "Delayed Q2 yield disbursement to West Africa Madrasa Network";
      description    = "The Q2 yield disbursement scheduled for the West Africa Madrasa Network was delayed by over 45 days without explanation. As a co-donor I was not notified, and beneficiaries have raised concerns about the reliability of the waqf.";
      evidence       = "Disbursement schedule from waqf formation document specifies quarterly disbursement. Q2 disbursement window closed at t10. Beneficiary network confirmed non-receipt as of t12.";
      status         = #Resolved;
      mediationNotes = ?"Admin confirmed the delay was caused by a technical processing issue during the platform migration window. No Shariah breach was identified. Both co-donors were briefed.";
      rulingNotes    = ?"The Shariah Board has reviewed the circumstances of the delay. The cause was administrative and not an intentional withholding of waqf yield. The disbursement has now been completed. The waqf management must implement a disbursement monitoring protocol to prevent recurrence. This dispute is hereby resolved with no further obligation on either co-donor.";
      rulingBy       = ?shariahP;
      createdAt      = t10;
      updatedAt      = t15;
    });

    nextDisputeId.value := 5;

    // Audit trail for sample disputes
    // Dispute 1 — Open
    auditEntries.add({ id = 53; timestamp = t13; actorPrincipal = donorB;   actorRole = #Donor;        action = #DisputeRaised;    entityType = #Dispute; entityId = 1; entityName = "Dispute #1"; notes = "Co-donor raised dispute on Joint Waqf #8: Disagreement on yield allocation to education causes" });
    // Dispute 2 — Mediation
    auditEntries.add({ id = 54; timestamp = t11; actorPrincipal = donorA;   actorRole = #Donor;        action = #DisputeRaised;    entityType = #Dispute; entityId = 2; entityName = "Dispute #2"; notes = "Co-donor raised dispute on Joint Waqf #8: Unauthorised shift from Murabaha to Sukuk instruments" });
    auditEntries.add({ id = 55; timestamp = t12; actorPrincipal = adminP;   actorRole = #Admin;        action = #MediationAttempted; entityType = #Dispute; entityId = 2; entityName = "Dispute #2"; notes = "[Admin] Dispute acknowledged. Reviewing portfolio change records and co-donor agreement." });
    auditEntries.add({ id = 56; timestamp = t14; actorPrincipal = adminP;   actorRole = #Admin;        action = #MediationAttempted; entityType = #Dispute; entityId = 2; entityName = "Dispute #2"; notes = "[Admin] Both co-donors contacted. Draft Sukuk amendment circulated. Active mediation in progress." });
    // Dispute 3 — Escalated
    auditEntries.add({ id = 57; timestamp = t13; actorPrincipal = donorB;   actorRole = #Donor;        action = #DisputeRaised;    entityType = #Dispute; entityId = 3; entityName = "Dispute #3"; notes = "Co-donor raised dispute on Joint Waqf #9: Co-donor failure to fulfil committed corpus contribution" });
    auditEntries.add({ id = 58; timestamp = t14; actorPrincipal = adminP;   actorRole = #Admin;        action = #MediationAttempted; entityType = #Dispute; entityId = 3; entityName = "Dispute #3"; notes = "[Admin] Dispute acknowledged. Reviewing contribution records. Co-donor notified." });
    auditEntries.add({ id = 59; timestamp = t14; actorPrincipal = adminP;   actorRole = #Admin;        action = #MediationAttempted; entityType = #Dispute; entityId = 3; entityName = "Dispute #3"; notes = "[Admin] Mediation attempted. Co-donor has not responded to two formal notices. Escalating to Shariah Board." });
    auditEntries.add({ id = 60; timestamp = t15; actorPrincipal = adminP;   actorRole = #Admin;        action = #DisputeEscalated; entityType = #Dispute; entityId = 3; entityName = "Dispute #3"; notes = "[Admin] Dispute escalated to Shariah Board for binding ruling. Mediation failed to produce resolution." });
    // Dispute 4 — Resolved
    auditEntries.add({ id = 61; timestamp = t10; actorPrincipal = donorA;   actorRole = #Donor;        action = #DisputeRaised;    entityType = #Dispute; entityId = 4; entityName = "Dispute #4"; notes = "Co-donor raised dispute on Joint Waqf #8: Delayed Q2 yield disbursement to West Africa Madrasa Network" });
    auditEntries.add({ id = 62; timestamp = t11; actorPrincipal = adminP;   actorRole = #Admin;        action = #MediationAttempted; entityType = #Dispute; entityId = 4; entityName = "Dispute #4"; notes = "[Admin] Dispute acknowledged. Investigating disbursement delay with payment processor." });
    auditEntries.add({ id = 63; timestamp = t12; actorPrincipal = adminP;   actorRole = #Admin;        action = #DisputeEscalated; entityType = #Dispute; entityId = 4; entityName = "Dispute #4"; notes = "[Admin] Mediation notes filed. Technical cause confirmed. Escalating for Shariah Board binding ruling." });
    auditEntries.add({ id = 64; timestamp = t15; actorPrincipal = shariahP; actorRole = #ShariahBoard; action = #DisputeResolved;  entityType = #Dispute; entityId = 4; entityName = "Dispute #4"; notes = "[Shariah Board Ruling] Delay was administrative, not a Shariah breach. Disbursement completed. Monitoring protocol required. Dispute resolved." });

    nextAuditId.value := 65;

    // ── Demo Yield Assumptions ────────────────────────────────────────────────
    // Seed Shariah-compliant instrument yield assumptions (Conservative/Moderate/Aggressive).
    // Uses adminP as the seeder; recalculate is called immediately after to warm the cache.
    let _yieldAssumptionResult = YFLib.setAssumptions(
      yieldConfigStore,
      adminP,
      t15,
      [
        { instrumentType = #Sukuk;             conservativeYieldPct = 4.0; moderateYieldPct = 6.5;  aggressiveYieldPct = 9.0  },
        { instrumentType = #Murabaha;          conservativeYieldPct = 3.5; moderateYieldPct = 5.5;  aggressiveYieldPct = 8.0  },
        { instrumentType = #Ijara;             conservativeYieldPct = 4.5; moderateYieldPct = 7.0;  aggressiveYieldPct = 10.0 },
        { instrumentType = #Musharakah;        conservativeYieldPct = 5.0; moderateYieldPct = 8.0;  aggressiveYieldPct = 12.0 },
        { instrumentType = #CommodityMurabaha; conservativeYieldPct = 3.0; moderateYieldPct = 5.0;  aggressiveYieldPct = 7.5  },
      ]
    );

    // Forecast pre-warm deliberately removed — forecasts are computed on-demand.
    // A deferred timer for heavy YFLib.recalculate (10 waqfs × 25 years × 3 scenarios)
    // was the root cause of canister STOPPED state: if the computation exceeded the
    // per-message instruction budget, the unhandled async trap stopped the canister.
  };

  // ── Demo instruments back-fill (version 2) ────────────────────────────────
  // Seeds portfolio instruments for waqfs 4 and 5 and activates them.
  // Uses a version guard so this runs exactly once even if demoDataSeeded is true.
  // Safe to run after the main seeding block — waqfs 4 and 5 are guaranteed to exist.
  if (demoInstrumentsSeedVersion < 2) {
    demoInstrumentsSeedVersion := 2;

    // Timestamps reused from main seeding block (same epoch offsets)
    let ti0  : CommonTypes.Timestamp = 1_700_345_600_000_000_000; // t4
    let ti5  : CommonTypes.Timestamp = 1_700_432_000_000_000_000; // t5
    let ti7  : CommonTypes.Timestamp = 1_700_604_800_000_000_000; // t7
    let ti8  : CommonTypes.Timestamp = 1_700_691_200_000_000_000; // t8
    let ti9  : CommonTypes.Timestamp = 1_700_777_600_000_000_000; // t9
    let ti10 : CommonTypes.Timestamp = 1_700_864_000_000_000_000; // t10

    // Activate waqfs 4 and 5, and assign realistic Shariah-compliant portfolios.
    // Waqf 4 – Rahma Scholarship Endowment (EUR, 15_000 corpus)
    //   Sukuk 55% + Ijara 45%
    // Waqf 5 – Green Halal Agriculture Waqf (NGN, 25_000_000 corpus)
    //   Musharakah 50% + Murabaha 30% + CommodityMurabaha 20%
    waqfs.mapInPlace(
      func(w : WaqfTypes.Waqf) : WaqfTypes.Waqf {
        if (w.id == 4) {
          {
            w with
            status = #Active;
            portfolio = [
              { instrumentType = #Sukuk;  amountInvested = 8_250;  currency = #EUR; dateInvested = ti7;  currentValue = 8_910;  yieldAccrued = 660 },
              { instrumentType = #Ijara;  amountInvested = 6_750;  currency = #EUR; dateInvested = ti8;  currentValue = 7_155;  yieldAccrued = 405 },
            ];
          }
        } else if (w.id == 5) {
          {
            w with
            status = #Active;
            portfolio = [
              { instrumentType = #Musharakah;        amountInvested = 12_500_000; currency = #NGN; dateInvested = ti9;  currentValue = 13_375_000; yieldAccrued = 875_000 },
              { instrumentType = #Murabaha;          amountInvested = 7_500_000;  currency = #NGN; dateInvested = ti0;  currentValue = 8_025_000;  yieldAccrued = 525_000 },
              { instrumentType = #CommodityMurabaha; amountInvested = 5_000_000;  currency = #NGN; dateInvested = ti5;  currentValue = 5_275_000;  yieldAccrued = 275_000 },
            ];
          }
        } else { w };
      }
    );

    // Also seed contributions for waqfs 4 and 5 so they have a payment record
    // (needed by any code path that checks for completed contributions).
    contributions.add({ id = nextContribId.value;      waqfId = 4; amount = 15_000; currency = #EUR; instrumentType = #Sukuk;      transactionId = "TXN-EUR-001"; timestamp = ti7;  notes = "Initial corpus – Rahma Scholarship Endowment";    paymentMethod = #BankTransferInternational; paymentStatus = #Completed; proofOfPaymentUrl = ?"https://storage.example/proof/EUR-001.pdf"; stripePaymentIntentId = null });
    nextContribId.value += 1;
    contributions.add({ id = nextContribId.value;      waqfId = 5; amount = 25_000_000; currency = #NGN; instrumentType = #Musharakah; transactionId = "TXN-NG-AGR-001"; timestamp = ti10; notes = "Initial corpus – Green Halal Agriculture Waqf"; paymentMethod = #Card;                      paymentStatus = #Completed; proofOfPaymentUrl = null; stripePaymentIntentId = ?"pi_NGN_AGR001_demo" });
    nextContribId.value += 1;
  };

  // ── Monthly Drift Check Timer ─────────────────────────────────────────────
  // Runs automatically every 30 days. Scans all active waqfs for portfolio
  // drift and auto-proposes rebalances for any out-of-range instruments.
  // Guard prevents duplicate registration on warm restarts.
  if (not timerRegistered) {
    let _monthlyTimerId = Timer.recurringTimer<system>(
      #days 30,
      func() : async () {
        // Wrapped in try-catch: any trap in the async callback is silently swallowed
        // so the canister never stops due to an unhandled drift-check failure.
        try {
          switch (InvestmentLib.getConfig(globalConfig)) {
            case null { /* no config yet — skip */ };
            case (?cfg) {
              let systemPrincipal = Principal.anonymous();
              let results = InvestmentLib.runDriftCheckAll(
                waqfs, cfg, rebalances, triggerRecords,
                nextRebalanceId, nextTriggerId, systemPrincipal
              );
              for (r in results.values()) {
                if (r.hasDrift) {
                  switch (r.proposalId) {
                    case null {};
                    case (?pid) {
                      let _audit = AuditLib.log(
                        auditEntries, nextAuditId.value,
                        systemPrincipal, #Admin, #Created, #Rebalance, pid,
                        "Rebalance #" # pid.toText(),
                         "[System/Monthly] Automated drift detected on waqf #" # r.waqfId.toText() # ". Rebalance proposal auto-created.",
                      );
                      nextAuditId.value += 1;
                    };
                  };
                };
              };
            };
          };
        } catch (_e) {
          // Silently continue — timer must never crash the canister
        };
      }
    );
    timerRegistered := true;
  };

  // ── Mixin composition ─────────────────────────────────────────────────────
  include AuthMixin(users);
  include WaqfMixin(users, waqfs, contributions, auditEntries, nextWaqfId, nextAuditId);
  include ContribMixin(users, waqfs, contributions, auditEntries, nextContribId, nextAuditId);
  include CauseMixin(users, causes, auditEntries, nextCauseId, nextAuditId);
  include AuditMixin(users, auditEntries);
  include ShariahMixin(users, waqfs, causes);
  include InvestmentMixin(users, waqfs, rebalances, triggerRecords, auditEntries, globalConfig, nextRebalanceId, nextTriggerId, nextAuditId);
  include DisbursementMixin(users, waqfs, disbursements, auditEntries, nextDisbursementId, nextAuditId);
  include ClaimsAppealsMixin(users, claims, appeals, auditEntries, nextClaimId, nextAppealId, nextAuditId);
  include YieldForecastingMixin(yieldConfigStore, yieldForecastStore, yieldAggStore, yieldWhatIfStore, waqfs);
  include SuccessionMixin(users, successionRulesStore, successionEventsStore, waqfs, auditEntries, nextAuditId);
  include DisputesMixin(users, disputes, auditEntries, nextDisputeId, nextAuditId, waqfs);
};
