import Common    "../types/common";
import Types     "../types/claims-appeals";
import AuditTypes "../types/audit";
import List      "mo:core/List";

// lib/claims-appeals.mo
// Domain logic for multi-signature beneficiary claims and dispute resolution appeals.
// All public functions are stateless — state is injected by the mixin layer.
module {

  // ─── Type aliases ──────────────────────────────────────────────────────────
  public type Claim         = Types.Claim;
  public type Appeal        = Types.Appeal;
  public type AuditEntry    = AuditTypes.AuditEntry;
  public type ClaimStatus   = Types.ClaimStatus;
  public type AppealStatus  = Types.AppealStatus;

  // ─── Audit helper ──────────────────────────────────────────────────────────

  /// Append an immutable audit entry for any claim/appeal state transition.
  public func appendAudit(
    audits      : List.List<AuditEntry>,
    nextAuditId : { var value : Nat },
    actorPrincipal : Principal,
    role        : Common.Role,
    action      : Common.ActionType,
    entityType  : Common.EntityType,
    entityId    : Common.EntityId,
    entityName  : Text,
    notes       : Text,
    now         : Common.Timestamp,
  ) : () {
    let entry : AuditEntry = {
      id            = nextAuditId.value;
      timestamp     = now;
      actorPrincipal = actorPrincipal;
      actorRole     = role;
      action        = action;
      entityType    = entityType;
      entityId      = entityId;
      entityName    = entityName;
      notes         = notes;
    };
    audits.add(entry);
    nextAuditId.value += 1;
  };

  // ─── Claim operations ──────────────────────────────────────────────────────

  /// Create a new claim: starts at Submitted and immediately transitions to UnderReview.
  public func createClaim(
    claims     : List.List<Claim>,
    audits     : List.List<AuditEntry>,
    nextId     : { var value : Nat },
    nextAuditId : { var value : Nat },
    caller     : Principal,
    waqfId     : Common.EntityId,
    amount     : Nat,
    currency   : Common.Currency,
    now        : Common.Timestamp,
  ) : Claim {
    let claimId = nextId.value;
    nextId.value += 1;
    let claim : Claim = {
      id               = claimId;
      beneficiaryId    = caller;
      waqfId           = waqfId;
      disbursementId   = null;
      amount           = amount;
      currency         = currency;
      status           = #UnderReview;
      submissionDate   = now;
      rejectionNotes   = null;
      adminSignature   = null;
      shariahSignature = null;
    };
    claims.add(claim);
    appendAudit(
      audits, nextAuditId, caller, #Beneficiary, #Created,
      #Claim, claimId, "Claim #" # claimId.toText(),
      "Beneficiary submitted claim for " # amount.toText() # " " # currencyText(currency) # " from waqf #" # waqfId.toText(),
      now,
    );
    claim;
  };

  /// Admin approves or rejects a claim in UnderReview state.
  /// Approve: transitions to AdminApproved and then immediately to ShariahReview.
  /// Reject: transitions to Rejected with required notes.
  public func adminReviewClaim(
    claims      : List.List<Claim>,
    audits      : List.List<AuditEntry>,
    nextAuditId : { var value : Nat },
    caller      : Principal,
    req         : Types.ReviewClaimRequest,
    now         : Common.Timestamp,
  ) : Claim {
    if (req.notes.size() == 0) {
      assert false; // notes are required
    };
    let claim = switch (claims.find(func(c : Claim) : Bool { c.id == req.claimId })) {
      case (?c) { c };
      case null { assert false; loop {} };
    };
    if (claim.status != #UnderReview) {
      assert false; // Admin can only act on UnderReview claims
    };
    let adminSig : Types.Signature = {
      signerPrincipal = caller;
      signerRole      = #Admin;
      timestamp       = now;
      notes           = req.notes;
    };
    let updated : Claim = switch (req.decision) {
      case (#Approve) {
        { claim with
          status         = #ShariahReview;
          adminSignature = ?adminSig;
        }
      };
      case (#Reject) {
        { claim with
          status         = #Rejected;
          adminSignature = ?adminSig;
          rejectionNotes = ?req.notes;
        }
      };
    };
    replaceClaimInList(claims, updated);
    let (action, auditLabel) = switch (req.decision) {
      case (#Approve) { (#AdminApproved, "Admin approved; routing to Shariah Board") };
      case (#Reject)  { (#Rejected,      "Admin rejected claim: " # req.notes) };
    };
    appendAudit(
      audits, nextAuditId, caller, #Admin, action,
      #Claim, claim.id, "Claim #" # claim.id.toText(), auditLabel, now,
    );
    updated;
  };

  /// Shariah Board approves or rejects a claim in ShariahReview state.
  /// Approve: transitions to Approved.
  /// Reject: transitions to Rejected with required notes.
  public func shariahReviewClaim(
    claims      : List.List<Claim>,
    audits      : List.List<AuditEntry>,
    nextAuditId : { var value : Nat },
    caller      : Principal,
    req         : Types.ReviewClaimRequest,
    now         : Common.Timestamp,
  ) : Claim {
    if (req.notes.size() == 0) {
      assert false; // notes are required
    };
    let claim = switch (claims.find(func(c : Claim) : Bool { c.id == req.claimId })) {
      case (?c) { c };
      case null { assert false; loop {} };
    };
    if (claim.status != #ShariahReview) {
      assert false; // Shariah Board can only act on ShariahReview claims
    };
    let shariahSig : Types.Signature = {
      signerPrincipal = caller;
      signerRole      = #ShariahBoard;
      timestamp       = now;
      notes           = req.notes;
    };
    let updated : Claim = switch (req.decision) {
      case (#Approve) {
        { claim with
          status           = #Approved;
          shariahSignature = ?shariahSig;
        }
      };
      case (#Reject) {
        { claim with
          status           = #Rejected;
          shariahSignature = ?shariahSig;
          rejectionNotes   = ?req.notes;
        }
      };
    };
    replaceClaimInList(claims, updated);
    let (action, auditLabel) = switch (req.decision) {
      case (#Approve) { (#ShariahApproved, "Shariah Board approved claim. Disbursement may proceed.") };
      case (#Reject)  { (#Rejected,        "Shariah Board rejected claim: " # req.notes) };
    };
    appendAudit(
      audits, nextAuditId, caller, #ShariahBoard, action,
      #Claim, claim.id, "Claim #" # claim.id.toText(), auditLabel, now,
    );
    updated;
  };

  /// Return a claim to UnderReview — called when an appeal is accepted.
  /// Clears both signatures so the full sequential flow restarts.
  public func returnClaimToUnderReview(
    claims      : List.List<Claim>,
    audits      : List.List<AuditEntry>,
    nextAuditId : { var value : Nat },
    claimId     : Common.EntityId,
    reason      : Text,
    actorPrincipal : Principal,
    role        : Common.Role,
    now         : Common.Timestamp,
  ) : Claim {
    let claim = switch (claims.find(func(c : Claim) : Bool { c.id == claimId })) {
      case (?c) { c };
      case null { assert false; loop {} };
    };
    let updated : Claim = {
      claim with
      status           = #UnderReview;
      adminSignature   = null;
      shariahSignature = null;
      rejectionNotes   = null;
    };
    replaceClaimInList(claims, updated);
    appendAudit(
      audits, nextAuditId, actorPrincipal, role, #ReopenedForReview,
      #Claim, claimId, "Claim #" # claimId.toText(),
      "Claim returned to UnderReview for full re-signature. Reason: " # reason,
      now,
    );
    updated;
  };

  /// Look up a claim by id.
  public func getById(
    claims  : List.List<Claim>,
    claimId : Common.EntityId,
  ) : ?Claim {
    claims.find(func(c : Claim) : Bool { c.id == claimId });
  };

  /// List claims, optionally filtered by beneficiary principal, waqf id, or status.
  public func listClaims(
    claims         : List.List<Claim>,
    filterBene     : ?Principal,
    filterWaqf     : ?Common.EntityId,
    filterStatus   : ?ClaimStatus,
  ) : [Claim] {
    claims.filter(func(c : Claim) : Bool {
      let beneOk = switch (filterBene) {
        case (?b) { c.beneficiaryId == b };
        case null { true };
      };
      let waqfOk = switch (filterWaqf) {
        case (?w) { c.waqfId == w };
        case null { true };
      };
      let statusOk = switch (filterStatus) {
        case (?s) { c.status == s };
        case null { true };
      };
      beneOk and waqfOk and statusOk;
    }).toArray();
  };

  // ─── Appeal operations ─────────────────────────────────────────────────────

  /// Beneficiary files an appeal against a rejected or approved-but-not-released claim.
  /// Eligible states: #Rejected or #Approved (delayed/never released).
  public func createAppeal(
    appeals     : List.List<Appeal>,
    claims      : List.List<Claim>,
    audits      : List.List<AuditEntry>,
    nextId      : { var value : Nat },
    nextAuditId : { var value : Nat },
    caller      : Principal,
    req         : Types.CreateAppealRequest,
    now         : Common.Timestamp,
  ) : Appeal {
    let claim = switch (claims.find(func(c : Claim) : Bool { c.id == req.claimId })) {
      case (?c) { c };
      case null { assert false; loop {} };
    };
    // Validate ownership
    if (claim.beneficiaryId != caller) {
      assert false; // Caller does not own this claim
    };
    // Validate eligibility: Rejected or Approved-but-delayed
    let eligible = switch (claim.status) {
      case (#Rejected) { true };
      case (#Approved) { true }; // approved but disbursement not yet completed
      case (_) { false };
    };
    if (not eligible) {
      assert false; // Claim is not eligible for appeal
    };
    let appealId = nextId.value;
    nextId.value += 1;
    let appeal : Appeal = {
      id               = appealId;
      beneficiaryId    = caller;
      claimId          = req.claimId;
      caseDescription  = req.caseDescription;
      grounds          = req.grounds;
      supportingNotes  = req.supportingNotes;
      status           = #AdminReview;
      adminDecision    = null;
      shariahDecision  = null;
      submissionDate   = now;
      decisionDate     = null;
      decisionNotes    = null;
    };
    appeals.add(appeal);
    appendAudit(
      audits, nextAuditId, caller, #Beneficiary, #Appealed,
      #Appeal, appealId, "Appeal #" # appealId.toText(),
      "Beneficiary filed appeal against claim #" # req.claimId.toText() # ". Grounds: " # groundsText(req.grounds),
      now,
    );
    appeal;
  };

  /// Admin acts on an appeal in AdminReview state.
  /// Accept: return linked claim to UnderReview for re-signature, resolve appeal.
  /// Reject: close appeal with notes.
  /// Escalate: route appeal to ShariahReview.
  public func adminReviewAppeal(
    appeals     : List.List<Appeal>,
    claims      : List.List<Claim>,
    audits      : List.List<AuditEntry>,
    nextAuditId : { var value : Nat },
    caller      : Principal,
    req         : Types.ReviewAppealRequest,
    now         : Common.Timestamp,
  ) : Appeal {
    if (req.notes.size() == 0) {
      assert false; // notes are required
    };
    let appeal = switch (appeals.find(func(a : Appeal) : Bool { a.id == req.appealId })) {
      case (?a) { a };
      case null { assert false; loop {} };
    };
    if (appeal.status != #AdminReview) {
      assert false; // Admin can only act on AdminReview appeals
    };
    // Only Accept and Reject are valid for Shariah Board; Escalate is Admin-only
    let decisionRecord : Types.AppealDecisionRecord = {
      deciderPrincipal = caller;
      deciderRole      = #Admin;
      decision         = req.decision;
      notes            = req.notes;
      timestamp        = now;
    };
    let updated : Appeal = switch (req.decision) {
      case (#Accept) {
        ignore returnClaimToUnderReview(claims, audits, nextAuditId, appeal.claimId,
          "Admin accepted appeal #" # appeal.id.toText() # ": " # req.notes, caller, #Admin, now);
        { appeal with
          status        = #Resolved;
          adminDecision = ?decisionRecord;
          decisionDate  = ?now;
          decisionNotes = ?req.notes;
        }
      };
      case (#Reject) {
        { appeal with
          status        = #Resolved;
          adminDecision = ?decisionRecord;
          decisionDate  = ?now;
          decisionNotes = ?req.notes;
        }
      };
      case (#Escalate) {
        { appeal with
          status        = #ShariahReview;
          adminDecision = ?decisionRecord;
        }
      };
    };
    replaceAppealInList(appeals, updated);
    let (action, auditLabel) = switch (req.decision) {
      case (#Accept)   { (#Approved,  "Admin accepted appeal; claim returned to UnderReview for re-signature.") };
      case (#Reject)   { (#Rejected,  "Admin rejected appeal: " # req.notes) };
      case (#Escalate) { (#Escalated, "Admin escalated appeal to Shariah Board for binding ruling.") };
    };
    appendAudit(
      audits, nextAuditId, caller, #Admin, action,
      #Appeal, appeal.id, "Appeal #" # appeal.id.toText(), auditLabel, now,
    );
    updated;
  };

  /// Shariah Board issues a binding ruling on an appeal in ShariahReview state.
  /// Accept: ALWAYS returns the linked claim to UnderReview for full re-signature.
  /// Reject: closes the appeal with binding decision notes.
  public func shariahReviewAppeal(
    appeals     : List.List<Appeal>,
    claims      : List.List<Claim>,
    audits      : List.List<AuditEntry>,
    nextAuditId : { var value : Nat },
    caller      : Principal,
    req         : Types.ReviewAppealRequest,
    now         : Common.Timestamp,
  ) : Appeal {
    if (req.notes.size() == 0) {
      assert false; // notes are required
    };
    let appeal = switch (appeals.find(func(a : Appeal) : Bool { a.id == req.appealId })) {
      case (?a) { a };
      case null { assert false; loop {} };
    };
    if (appeal.status != #ShariahReview) {
      assert false; // Shariah Board can only act on ShariahReview appeals
    };
    // Shariah Board cannot escalate — only Accept or Reject
    switch (req.decision) {
      case (#Escalate) { assert false }; // not valid for Shariah Board
      case (_) {};
    };
    let decisionRecord : Types.AppealDecisionRecord = {
      deciderPrincipal = caller;
      deciderRole      = #ShariahBoard;
      decision         = req.decision;
      notes            = req.notes;
      timestamp        = now;
    };
    let updated : Appeal = switch (req.decision) {
      case (#Accept) {
        // Binding ruling: ALWAYS return claim to UnderReview, never bypass
        ignore returnClaimToUnderReview(claims, audits, nextAuditId, appeal.claimId,
          "Shariah Board binding ruling accepted appeal #" # appeal.id.toText() # ": " # req.notes, caller, #ShariahBoard, now);
        { appeal with
          status          = #Resolved;
          shariahDecision = ?decisionRecord;
          decisionDate    = ?now;
          decisionNotes   = ?req.notes;
        }
      };
      case (#Reject) {
        { appeal with
          status          = #Resolved;
          shariahDecision = ?decisionRecord;
          decisionDate    = ?now;
          decisionNotes   = ?req.notes;
        }
      };
      case (#Escalate) { loop {} }; // unreachable — asserted above
    };
    replaceAppealInList(appeals, updated);
    let (action, auditLabel) = switch (req.decision) {
      case (#Accept)   { (#ShariahApproved, "Shariah Board binding ruling: appeal accepted. Claim returned to UnderReview for full re-signature.") };
      case (#Reject)   { (#Rejected,        "Shariah Board binding ruling: appeal rejected. " # req.notes) };
      case (#Escalate) { (#Escalated, "") }; // unreachable
    };
    appendAudit(
      audits, nextAuditId, caller, #ShariahBoard, action,
      #Appeal, appeal.id, "Appeal #" # appeal.id.toText(), auditLabel, now,
    );
    updated;
  };

  /// Look up an appeal by id.
  public func getAppealById(
    appeals  : List.List<Appeal>,
    appealId : Common.EntityId,
  ) : ?Appeal {
    appeals.find(func(a : Appeal) : Bool { a.id == appealId });
  };

  /// List appeals, optionally filtered by beneficiary, claim id, or status.
  public func listAppeals(
    appeals      : List.List<Appeal>,
    filterBene   : ?Principal,
    filterClaim  : ?Common.EntityId,
    filterStatus : ?AppealStatus,
  ) : [Appeal] {
    appeals.filter(func(a : Appeal) : Bool {
      let beneOk = switch (filterBene) {
        case (?b) { a.beneficiaryId == b };
        case null { true };
      };
      let claimOk = switch (filterClaim) {
        case (?c) { a.claimId == c };
        case null { true };
      };
      let statusOk = switch (filterStatus) {
        case (?s) { a.status == s };
        case null { true };
      };
      beneOk and claimOk and statusOk;
    }).toArray();
  };

  // ─── Private helpers ───────────────────────────────────────────────────────

  func replaceClaimInList(claims : List.List<Claim>, updated : Claim) {
    claims.mapInPlace(func(c : Claim) : Claim {
      if (c.id == updated.id) { updated } else { c }
    });
  };

  func replaceAppealInList(appeals : List.List<Appeal>, updated : Appeal) {
    appeals.mapInPlace(func(a : Appeal) : Appeal {
      if (a.id == updated.id) { updated } else { a }
    });
  };

  func currencyText(c : Common.Currency) : Text {
    switch (c) {
      case (#NGN) { "NGN" };
      case (#USD) { "USD" };
      case (#GBP) { "GBP" };
      case (#EUR) { "EUR" };
    };
  };

  func groundsText(g : Types.AppealGrounds) : Text {
    switch (g) {
      case (#CalculationError)   { "Calculation Error" };
      case (#EligibilityDispute) { "Eligibility Dispute" };
      case (#DelayedPayment)     { "Delayed Payment" };
      case (#Other)              { "Other" };
    };
  };
};
