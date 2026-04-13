import Common "common";

module {
  public type WaqfStatus = {
    #Draft;
    #PendingApproval;
    #Active;
    #Closed;
  };

  public type WaqfType = {
    #Business;
    #Family;
    #Joint;
    #Personal;
  };

  public type InstrumentType = {
    #Murabaha;
    #Sukuk;
    #Ijara;
    #Musharakah;
    #CommodityMurabaha;
  };

  public type CauseAllocation = {
    causeId : Common.EntityId;
    percentage : Nat; // 0–100
  };

  /// Named individual beneficiary (e.g. a person or institution)
  public type NamedBeneficiary = {
    name : Text;
    relationship : Text;
    allocationPct : Nat; // 0–100
  };

  /// General beneficiary category (e.g. "Poor People", "Orphans")
  public type BeneficiaryCategory = {
    categoryName : Text;
    allocationPercent : Nat; // 0–100
    description : ?Text;
  };

  /// A beneficiary entry is either a named individual or a general category
  public type BeneficiaryEntry = {
    #Named : NamedBeneficiary;
    #Category : BeneficiaryCategory;
  };

  /// Legacy flat Beneficiary type — kept for backward compatibility with existing waqf records.
  /// New waqfs created via CreateWaqfRequest use BeneficiaryEntry.
  public type Beneficiary = {
    name : Text;
    relationship : Text;
    allocationPct : Nat; // 0–100
  };

  public type Waqf = {
    id : Common.EntityId;
    waqfType : WaqfType;
    name : Text;
    description : Text;
    corpusAmount : Nat;
    currency : Common.Currency;
    /// Waqf is perpetual by nature. This constant is always true.
    isPerpetual : Bool;
    instrumentType : InstrumentType;
    causeAllocations : [CauseAllocation];
    /// Legacy flat beneficiaries — used for demo/seed data backward compatibility
    beneficiaries : [Beneficiary];
    /// Structured beneficiary entries (named or category) for new waqfs
    beneficiaryEntries : [BeneficiaryEntry];
    status : WaqfStatus;
    donorPrincipal : Principal;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
    lastContributedAt : ?Common.Timestamp;
    // Family waqf: free-text succession notes (no structured heir validation)
    successionNotes : ?Text;
    // Joint waqf: co-founder principals as text identifiers (no quorum required)
    coFounders : [Text];
    // Investment portfolio entries
    portfolio : [InvestmentEntry];
  };

  // Inline to avoid circular import — mirrors types/investment.mo InvestmentEntry
  public type InvestmentEntry = {
    instrumentType : InstrumentType;
    amountInvested : Nat;
    currency : Common.Currency;
    dateInvested : Common.Timestamp;
    currentValue : Nat;
    yieldAccrued : Nat;
  };

  public type CreateWaqfRequest = {
    waqfType : WaqfType;
    name : Text;
    description : Text;
    corpusAmount : Nat;
    currency : Common.Currency;
    // durationMonths removed — waqf is perpetual by nature
    instrumentType : InstrumentType;
    causeAllocations : [CauseAllocation];
    /// Structured beneficiary entries (named individuals or general categories)
    beneficiaryEntries : [BeneficiaryEntry];
    // Family waqf only — free-text succession notes
    successionNotes : ?Text;
    // Joint waqf only — list of co-founder identifiers (no quorum at creation)
    coFounders : [Text];
  };
};
