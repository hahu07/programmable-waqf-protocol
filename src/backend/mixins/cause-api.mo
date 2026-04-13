import CommonTypes "../types/common";
import CauseTypes "../types/cause";
import CauseLib "../lib/cause";
import AuthLib "../lib/auth";
import AuditLib "../lib/audit";
import AuditTypes "../types/audit";
import List "mo:core/List";

mixin (
  users : List.List<CommonTypes.UserProfile>,
  causes : List.List<CauseTypes.Cause>,
  auditEntries : List.List<AuditTypes.AuditEntry>,
  nextCauseId : { var value : Nat },
  nextAuditId : { var value : Nat },
) {
  /// Create a new cause (Admin only).
  public shared ({ caller }) func createCause(req : CauseTypes.CreateCauseRequest) : async CauseTypes.Cause {
    let profile = AuthLib.requireRole(users, caller, #Admin);
    let cause = CauseLib.create(causes, nextCauseId.value, caller, req);
    nextCauseId.value += 1;
    ignore AuditLib.log(
      auditEntries, nextAuditId.value, caller, profile.role,
      #Created, #Cause, cause.id, cause.name,
      "Cause created by admin " # profile.name,
    );
    nextAuditId.value += 1;
    cause;
  };

  /// Submit a cause for Shariah review (Admin only).
  public shared ({ caller }) func submitCauseForReview(id : CommonTypes.EntityId) : async CauseTypes.Cause {
    let profile = AuthLib.requireRole(users, caller, #Admin);
    let cause = CauseLib.submitForReview(causes, id, caller);
    ignore AuditLib.log(
      auditEntries, nextAuditId.value, caller, profile.role,
      #Submitted, #Cause, cause.id, cause.name,
      "Cause submitted for Shariah review",
    );
    nextAuditId.value += 1;
    cause;
  };

  /// Approve a cause (Shariah Board only).
  public shared ({ caller }) func approveCause(id : CommonTypes.EntityId, notes : Text) : async CauseTypes.Cause {
    let profile = AuthLib.requireRole(users, caller, #ShariahBoard);
    let cause = CauseLib.approve(causes, id, caller, notes);
    ignore AuditLib.log(
      auditEntries, nextAuditId.value, caller, profile.role,
      #Approved, #Cause, cause.id, cause.name, notes,
    );
    nextAuditId.value += 1;
    cause;
  };

  /// Reject a cause (Shariah Board only).
  public shared ({ caller }) func rejectCause(id : CommonTypes.EntityId, notes : Text) : async CauseTypes.Cause {
    let profile = AuthLib.requireRole(users, caller, #ShariahBoard);
    let cause = CauseLib.reject(causes, id, caller, notes);
    ignore AuditLib.log(
      auditEntries, nextAuditId.value, caller, profile.role,
      #Rejected, #Cause, cause.id, cause.name, notes,
    );
    nextAuditId.value += 1;
    cause;
  };

  /// Get a cause by ID.
  public shared query ({ caller }) func getCause(id : CommonTypes.EntityId) : async ?CauseTypes.Cause {
    CauseLib.getById(causes, id);
  };

  /// List all causes.
  public shared query ({ caller }) func listAllCauses() : async [CauseTypes.Cause] {
    CauseLib.listAll(causes);
  };

  /// List causes pending Shariah review.
  public shared query ({ caller }) func listPendingCauses() : async [CauseTypes.Cause] {
    ignore AuthLib.requireRole(users, caller, #ShariahBoard);
    CauseLib.listPending(causes);
  };
};
