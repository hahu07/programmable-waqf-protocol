import Common "common";

module {

  // ── Claim Status ────────────────────────────────────────────────────────────
  // Sequential multi-sig flow: Submitted → UnderReview → AdminApproved →
  // ShariahReview → Approved | Rejected (at any stage by the reviewing party)
  public type ClaimStatus = {
    #Submitted;      // Beneficiary submitted, awaiting Admin stage
    #UnderReview;    // Admin is reviewing (also re-entry point after appeal ruling)
    #AdminApproved;  // Admin signed; routing to Shariah Board
    #ShariahReview;  // Shariah Board is reviewing
    #Approved;       // Fully approved; disbursement released
    #Rejected;       // Rejected at Admin or Shariah Board stage
  };

  // Immutable signature stamp attached once a stage is completed
  public type Signature = {
    signerPrincipal : Principal;
    signerRole      : Common.Role;
    timestamp       : Common.Timestamp;
    notes           : Text;
  };

  // Core claim entity
  public type Claim = {
    id               : Common.EntityId;
    beneficiaryId    : Principal;
    waqfId           : Common.EntityId;
    disbursementId   : ?Common.EntityId;   // linked after Approved
    amount           : Nat;
    currency         : Common.Currency;
    status           : ClaimStatus;
    submissionDate   : Common.Timestamp;
    rejectionNotes   : ?Text;
    adminSignature   : ?Signature;
    shariahSignature : ?Signature;
  };

  // Request payload for creating a claim
  public type CreateClaimRequest = {
    waqfId   : Common.EntityId;
    amount   : Nat;
    currency : Common.Currency;
  };

  // Payload for Admin or Shariah Board to approve or reject a claim
  public type ReviewClaimRequest = {
    claimId  : Common.EntityId;
    decision : ClaimDecision;
    notes    : Text;           // required — no empty notes allowed in logic layer
  };

  public type ClaimDecision = {
    #Approve;
    #Reject;
  };

  // ── Appeal Status ───────────────────────────────────────────────────────────
  // Submitted → AdminReview → ShariahReview (optional escalation) → Resolved
  public type AppealStatus = {
    #Submitted;       // Beneficiary filed appeal; awaiting Admin
    #AdminReview;     // Admin is actively reviewing
    #ShariahReview;   // Escalated to Shariah Board
    #Resolved;        // Final decision reached (accept or reject)
  };

  public type AppealGrounds = {
    #CalculationError;
    #EligibilityDispute;
    #DelayedPayment;
    #Other;
  };

  public type AppealDecision = {
    #Accept;    // Reopen: return linked claim to UnderReview for full re-signature
    #Reject;    // Close appeal with notes
    #Escalate;  // Admin-only: escalate to Shariah Board
  };

  public type AppealDecisionRecord = {
    deciderPrincipal : Principal;
    deciderRole      : Common.Role;
    decision         : AppealDecision;
    notes            : Text;
    timestamp        : Common.Timestamp;
  };

  // Core appeal entity
  public type Appeal = {
    id               : Common.EntityId;
    beneficiaryId    : Principal;
    claimId          : Common.EntityId;
    caseDescription  : Text;
    grounds          : AppealGrounds;
    supportingNotes  : ?Text;
    status           : AppealStatus;
    adminDecision    : ?AppealDecisionRecord;
    shariahDecision  : ?AppealDecisionRecord;
    submissionDate   : Common.Timestamp;
    decisionDate     : ?Common.Timestamp;
    decisionNotes    : ?Text;
  };

  // Request payload for filing an appeal
  public type CreateAppealRequest = {
    claimId         : Common.EntityId;
    caseDescription : Text;
    grounds         : AppealGrounds;
    supportingNotes : ?Text;
  };

  // Payload for Admin or Shariah Board to act on an appeal
  public type ReviewAppealRequest = {
    appealId : Common.EntityId;
    decision : AppealDecision;
    notes    : Text;           // required
  };
};
