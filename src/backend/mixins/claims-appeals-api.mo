import Common      "../types/common";
import Types       "../types/claims-appeals";
import AuditTypes  "../types/audit";
import Lib         "../lib/claims-appeals";
import AuthLib     "../lib/auth";
import List        "mo:core/List";
import Time        "mo:core/Time";

// mixins/claims-appeals-api.mo
// Public API surface for multi-signature beneficiary claims and dispute resolution.
// State is injected at composition time in main.mo.
mixin (
  users        : List.List<Common.UserProfile>,
  claims       : List.List<Types.Claim>,
  appeals      : List.List<Types.Appeal>,
  auditEntries : List.List<AuditTypes.AuditEntry>,
  nextClaimId  : { var value : Nat },
  nextAppealId : { var value : Nat },
  nextAuditId  : { var value : Nat },
) {

  // ── Beneficiary: submit a new claim ────────────────────────────────────────

  /// Beneficiary submits a new claim for a disbursement from a waqf.
  /// Creates the claim in UnderReview state immediately (Submitted is internal).
  public shared ({ caller }) func createClaim(
    waqfId   : Common.EntityId,
    amount   : Nat,
    currency : Common.Currency,
  ) : async Types.Claim {
    ignore AuthLib.requireRole(users, caller, #Beneficiary);
    Lib.createClaim(claims, auditEntries, nextClaimId, nextAuditId, caller, waqfId, amount, currency, Time.now());
  };

  // ── Admin / Shariah Board: review a claim ──────────────────────────────────

  /// Admin reviews a claim in UnderReview state (Approve → ShariahReview; Reject → Rejected).
  /// Shariah Board reviews a claim in ShariahReview state (Approve → Approved; Reject → Rejected).
  /// Notes are required for all decisions.
  public shared ({ caller }) func reviewClaim(
    req : Types.ReviewClaimRequest,
  ) : async Types.Claim {
    let profile = AuthLib.requireAnyRole(users, caller);
    switch (profile.role) {
      case (#Admin) {
        Lib.adminReviewClaim(claims, auditEntries, nextAuditId, caller, req, Time.now());
      };
      case (#ShariahBoard) {
        Lib.shariahReviewClaim(claims, auditEntries, nextAuditId, caller, req, Time.now());
      };
      case (_) {
        assert false; // Only Admin and ShariahBoard may review claims
        loop {};
      };
    };
  };

  // ── Beneficiary: file an appeal ────────────────────────────────────────────

  /// Beneficiary files an appeal for a claim that is Rejected or Approved-but-delayed.
  public shared ({ caller }) func createAppeal(
    req : Types.CreateAppealRequest,
  ) : async Types.Appeal {
    ignore AuthLib.requireRole(users, caller, #Beneficiary);
    Lib.createAppeal(appeals, claims, auditEntries, nextAppealId, nextAuditId, caller, req, Time.now());
  };

  // ── Admin / Shariah Board: review an appeal ────────────────────────────────

  /// Admin reviews an appeal in AdminReview state: Accept (reopen claim) / Reject / Escalate.
  /// Shariah Board issues a binding ruling on an appeal in ShariahReview: Accept (return claim to UnderReview) / Reject.
  public shared ({ caller }) func reviewAppeal(
    req : Types.ReviewAppealRequest,
  ) : async Types.Appeal {
    let profile = AuthLib.requireAnyRole(users, caller);
    switch (profile.role) {
      case (#Admin) {
        Lib.adminReviewAppeal(appeals, claims, auditEntries, nextAuditId, caller, req, Time.now());
      };
      case (#ShariahBoard) {
        Lib.shariahReviewAppeal(appeals, claims, auditEntries, nextAuditId, caller, req, Time.now());
      };
      case (_) {
        assert false; // Only Admin and ShariahBoard may review appeals
        loop {};
      };
    };
  };

  // ── Query: list and fetch ───────────────────────────────────────────────────

  /// List claims with optional filters (beneficiary principal, waqf id, status).
  public query func listClaims(
    filterBene   : ?Principal,
    filterWaqf   : ?Common.EntityId,
    filterStatus : ?Types.ClaimStatus,
  ) : async [Types.Claim] {
    Lib.listClaims(claims, filterBene, filterWaqf, filterStatus);
  };

  /// Fetch a single claim by id.
  public query func getClaim(claimId : Common.EntityId) : async ?Types.Claim {
    Lib.getById(claims, claimId);
  };

  /// List appeals with optional filters (beneficiary principal, claim id, status).
  public query func listAppeals(
    filterBene   : ?Principal,
    filterClaim  : ?Common.EntityId,
    filterStatus : ?Types.AppealStatus,
  ) : async [Types.Appeal] {
    Lib.listAppeals(appeals, filterBene, filterClaim, filterStatus);
  };

  /// Fetch a single appeal by id.
  public query func getAppeal(appealId : Common.EntityId) : async ?Types.Appeal {
    Lib.getAppealById(appeals, appealId);
  };
};
