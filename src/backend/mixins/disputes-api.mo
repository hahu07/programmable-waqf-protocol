import Common      "../types/common";
import Types       "../types/disputes";
import AuditTypes  "../types/audit";
import Lib         "../lib/disputes";
import AuthLib     "../lib/auth";
import WaqfTypes   "../types/waqf";
import List        "mo:core/List";
import Runtime     "mo:core/Runtime";
import Time        "mo:core/Time";

// mixins/disputes-api.mo
// Public API surface for Joint Waqf co-donor dispute resolution.
// State is injected at composition time in main.mo.
mixin (
  users         : List.List<Common.UserProfile>,
  disputes      : List.List<Types.Dispute>,
  auditEntries  : List.List<AuditTypes.AuditEntry>,
  nextDisputeId : { var value : Nat },
  nextAuditId   : { var value : Nat },
  waqfs         : List.List<WaqfTypes.Waqf>,
) {

  // ── Co-Donor: raise a new dispute ─────────────────────────────────────────

  /// A co-donor on a Joint Waqf raises a formal dispute.
  /// Caller must be a registered Donor; target waqf must be a Joint waqf.
  public shared ({ caller }) func createDispute(
    req : Types.CreateDisputeRequest,
  ) : async Types.Dispute {
    let _profile = AuthLib.requireRole(users, caller, #Donor);

    // Verify the target waqf exists and is a Joint waqf
    let targetWaqf = switch (waqfs.find(func(w : WaqfTypes.Waqf) : Bool { w.id == req.waqfId })) {
      case (?w) w;
      case null { Runtime.trap("Waqf not found") };
    };
    if (targetWaqf.waqfType != #Joint) {
      Runtime.trap("Disputes may only be raised on Joint Waqfs");
    };

    Lib.createDispute(
      disputes, auditEntries,
      nextDisputeId, nextAuditId,
      caller, req, Time.now(),
    );
  };

  // ── Admin: review a dispute ───────────────────────────────────────────────

  /// Admin acknowledges, mediates, escalates, or closes a dispute.
  public shared ({ caller }) func reviewDisputeAdmin(
    req : Types.ReviewDisputeRequest,
  ) : async Types.Dispute {
    let _profile = AuthLib.requireRole(users, caller, #Admin);
    Lib.adminReviewDispute(
      disputes, auditEntries,
      nextAuditId,
      caller, req, Time.now(),
    );
  };

  // ── Shariah Board: issue a binding ruling ─────────────────────────────────

  /// Shariah Board resolves or closes an escalated dispute with a binding ruling.
  public shared ({ caller }) func reviewDisputeShariah(
    req : Types.ReviewDisputeRequest,
  ) : async Types.Dispute {
    let _profile = AuthLib.requireRole(users, caller, #ShariahBoard);
    Lib.shariahReviewDispute(
      disputes, auditEntries,
      nextAuditId,
      caller, req, Time.now(),
    );
  };

  // ── Queries ──────────────────────────────────────────────────────────────

  /// List disputes with optional filters (waqf id, raised-by principal, status).
  public query func listDisputes(
    filterWaqf     : ?Common.EntityId,
    filterRaisedBy : ?Principal,
    filterStatus   : ?Types.DisputeStatus,
  ) : async [Types.Dispute] {
    Lib.listDisputes(disputes, filterWaqf, filterRaisedBy, filterStatus);
  };

  /// Fetch a single dispute by id.
  public query func getDispute(disputeId : Common.EntityId) : async ?Types.Dispute {
    Lib.getById(disputes, disputeId);
  };
};
