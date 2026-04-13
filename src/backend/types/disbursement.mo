import Common "common";

module {
  public type DisbursementStatus = {
    #Pending;
    #Completed;
  };

  public type Disbursement = {
    id                   : Common.EntityId;
    waqfId               : Common.EntityId;
    beneficiaryPrincipal : Principal;
    amount               : Nat;
    currency             : Common.Currency;
    disbursedAt          : Common.Timestamp;
    status               : DisbursementStatus;
    notes                : ?Text;
  };

  public type CreateDisbursementRequest = {
    waqfId               : Common.EntityId;
    beneficiaryPrincipal : Principal;
    amount               : Nat;
    currency             : Common.Currency;
    notes                : ?Text;
  };
};
