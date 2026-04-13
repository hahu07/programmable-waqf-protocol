import Common "common";

module {
  public type CauseCategory = {
    #Education;
    #Healthcare;
    #SMEFinancing;
    #Other;
  };

  public type CauseStatus = {
    #Draft;
    #UnderReview;
    #Approved;
    #Rejected;
  };

  public type RiskProfile = {
    #Conservative;
    #Moderate;
    #Aggressive;
  };

  public type Cause = {
    id : Common.EntityId;
    name : Text;
    description : Text;
    category : CauseCategory;
    fundingTarget : ?Nat;
    currency : Common.Currency;
    riskProfile : RiskProfile;
    impactMetricsLabel : Text;
    status : CauseStatus;
    createdBy : Principal;
    reviewedBy : ?Principal;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
    reviewNotes : Text;
  };

  public type CreateCauseRequest = {
    name : Text;
    description : Text;
    category : CauseCategory;
    fundingTarget : ?Nat;
    currency : Common.Currency;
    riskProfile : RiskProfile;
    impactMetricsLabel : Text;
  };
};
