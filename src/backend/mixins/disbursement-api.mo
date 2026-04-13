import CommonTypes "../types/common";
import DisbursementTypes "../types/disbursement";
import DisbursementLib "../lib/disbursement";
import AuthLib "../lib/auth";
import AuditLib "../lib/audit";
import AuditTypes "../types/audit";
import WaqfTypes "../types/waqf";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

mixin (
  users          : List.List<CommonTypes.UserProfile>,
  _waqfs         : List.List<WaqfTypes.Waqf>,
  disbursements  : List.List<DisbursementTypes.Disbursement>,
  auditEntries   : List.List<AuditTypes.AuditEntry>,
  nextDisbursementId : { var value : Nat },
  nextAuditId        : { var value : Nat },
) {
  /// Create a disbursement for a beneficiary (Admin manual action only).
  public shared ({ caller }) func createDisbursement(req : DisbursementTypes.CreateDisbursementRequest) : async DisbursementTypes.Disbursement {
    let profile = AuthLib.requireRole(users, caller, #Admin);
    let record = DisbursementLib.create(disbursements, nextDisbursementId.value, req);
    nextDisbursementId.value += 1;
    let _audit = AuditLib.log(
      auditEntries, nextAuditId.value,
      caller, profile.role, #Created, #Disbursement, record.id,
      "Disbursement #" # record.id.toText(),
      "Disbursement of " # record.amount.toText() # " created for waqf #" # req.waqfId.toText(),
    );
    nextAuditId.value += 1;
    record;
  };

  /// Mark a disbursement as completed (Admin only).
  public shared ({ caller }) func completeDisbursement(id : CommonTypes.EntityId) : async DisbursementTypes.Disbursement {
    let profile = AuthLib.requireRole(users, caller, #Admin);
    let record = DisbursementLib.complete(disbursements, id);
    let _audit = AuditLib.log(
      auditEntries, nextAuditId.value,
      caller, profile.role, #Updated, #Disbursement, id,
      "Disbursement #" # id.toText(),
      "Disbursement marked as completed",
    );
    nextAuditId.value += 1;
    record;
  };

  /// List disbursements for a specific waqf (Admin or ShariahBoard only).
  public shared query ({ caller }) func listDisbursementsByWaqf(waqfId : CommonTypes.EntityId) : async [DisbursementTypes.Disbursement] {
    let profile = switch (AuthLib.getProfile(users, caller)) {
      case (?p) { p };
      case null { Runtime.trap("Not registered") };
    };
    if (profile.role != #Admin and profile.role != #ShariahBoard) {
      Runtime.trap("Unauthorized: Admin or ShariahBoard role required");
    };
    DisbursementLib.listByWaqf(disbursements, waqfId);
  };

  /// List disbursements for the calling beneficiary (Beneficiary only — own records only).
  public shared query ({ caller }) func listMyDisbursements() : async [DisbursementTypes.Disbursement] {
    let _profile = AuthLib.requireRole(users, caller, #Beneficiary);
    DisbursementLib.listByBeneficiary(disbursements, caller);
  };

  /// Get a single disbursement by ID (public query).
  public shared query ({ caller = _ }) func getDisbursement(id : CommonTypes.EntityId) : async ?DisbursementTypes.Disbursement {
    DisbursementLib.getById(disbursements, id);
  };
};
