module {
  public type Timestamp = Int;
  public type EntityId = Nat;

  public type Role = {
    #Donor;
    #Admin;
    #ShariahBoard;
    #Beneficiary;
  };

  public type Currency = {
    #NGN;
    #USD;
    #GBP;
    #EUR;
  };

  public type ActionType = {
    #Created;
    #Updated;
    #Submitted;
    #Approved;
    #Rejected;
    // Claim/Appeal-specific actions
    #AdminApproved;
    #ShariahApproved;
    #Escalated;
    #Appealed;
    #ReopenedForReview;
    // Dispute-specific actions
    #DisputeRaised;
    #MediationAttempted;
    #DisputeEscalated;
    #DisputeResolved;
    // Payment approval actions
    #PaymentApproved;
    #PaymentRejected;
  };

  public type EntityType = {
    #Waqf;
    #Cause;
    #Contribution;
    #Rebalance;
    #Disbursement;
    #Claim;
    #Appeal;
    #Succession;
    #Dispute;
  };

  public type UserProfile = {
    principal : Principal;
    role : Role;
    name : Text;
    registeredAt : Timestamp;
  };
};
