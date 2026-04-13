import CommonTypes "../types/common";
import WaqfTypes "../types/waqf";
import ContribTypes "../types/contribution";
import WaqfLib "../lib/waqf";
import AuthLib "../lib/auth";
import AuditLib "../lib/audit";
import AuditTypes "../types/audit";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

mixin (
  users : List.List<CommonTypes.UserProfile>,
  waqfs : List.List<WaqfTypes.Waqf>,
  contributions : List.List<ContribTypes.Contribution>,
  auditEntries : List.List<AuditTypes.AuditEntry>,
  nextWaqfId : { var value : Nat },
  nextAuditId : { var value : Nat },
) {
  /// Create a new Waqf (Donor only).
  public shared ({ caller }) func createWaqf(req : WaqfTypes.CreateWaqfRequest) : async WaqfTypes.Waqf {
    let profile = AuthLib.requireRole(users, caller, #Donor);
    let waqf = WaqfLib.create(waqfs, nextWaqfId.value, caller, req);
    nextWaqfId.value += 1;
    let _audit = AuditLib.log(
      auditEntries, nextAuditId.value,
      caller, profile.role, #Created, #Waqf, waqf.id,
      waqf.name,
      "Waqf created by donor " # profile.name,
    );
    nextAuditId.value += 1;
    waqf;
  };

  /// Activate a waqf directly after payment (Donor only, must own the waqf).
  /// Enforces that at least one contribution with PaymentStatus=Completed exists.
  /// Waqfs no longer go through Shariah Board review; they become Active immediately.
  public shared ({ caller }) func submitWaqfForApproval(id : CommonTypes.EntityId) : async WaqfTypes.Waqf {
    let profile = AuthLib.requireRole(users, caller, #Donor);
    let waqf = WaqfLib.submitForApproval(waqfs, contributions, id, caller);
    let _audit = AuditLib.log(
      auditEntries, nextAuditId.value,
      caller, profile.role, #Submitted, #Waqf, waqf.id,
      waqf.name,
      "Waqf activated after payment by " # profile.name,
    );
    nextAuditId.value += 1;
    waqf;
  };

  /// Approve a waqf (Shariah Board only).
  /// Kept for backward compatibility — waqfs no longer enter PendingApproval,
  /// so this will return an error unless the waqf is somehow in that status.
  public shared ({ caller }) func approveWaqf(id : CommonTypes.EntityId, notes : Text) : async WaqfTypes.Waqf {
    let profile = AuthLib.requireRole(users, caller, #ShariahBoard);
    let waqf = switch (WaqfLib.getById(waqfs, id)) {
      case (?w) { w };
      case null { Runtime.trap("Waqf not found") };
    };
    if (waqf.status != #PendingApproval) {
      Runtime.trap("Cannot approve: waqf is not in PendingApproval status");
    };
    let approved = WaqfLib.approve(waqfs, id);
    let _audit = AuditLib.log(
      auditEntries, nextAuditId.value,
      caller, profile.role, #Approved, #Waqf, approved.id,
      approved.name,
      if (notes == "") { "Waqf approved by Shariah Board" } else { notes },
    );
    nextAuditId.value += 1;
    approved;
  };

  /// Reject a waqf back to Draft (Shariah Board only).
  /// Kept for backward compatibility — waqfs no longer enter PendingApproval,
  /// so this will return an error unless the waqf is somehow in that status.
  public shared ({ caller }) func rejectWaqf(id : CommonTypes.EntityId, notes : Text) : async WaqfTypes.Waqf {
    let profile = AuthLib.requireRole(users, caller, #ShariahBoard);
    let waqf = switch (WaqfLib.getById(waqfs, id)) {
      case (?w) { w };
      case null { Runtime.trap("Waqf not found") };
    };
    if (waqf.status != #PendingApproval) {
      Runtime.trap("Cannot reject: waqf is not in PendingApproval status");
    };
    let rejected = WaqfLib.reject(waqfs, id);
    let _audit = AuditLib.log(
      auditEntries, nextAuditId.value,
      caller, profile.role, #Rejected, #Waqf, rejected.id,
      rejected.name,
      if (notes == "") { "Waqf rejected by Shariah Board" } else { notes },
    );
    nextAuditId.value += 1;
    rejected;
  };

  /// Get a waqf by ID.
  public shared query ({ caller }) func getWaqf(id : CommonTypes.EntityId) : async ?WaqfTypes.Waqf {
    WaqfLib.getById(waqfs, id);
  };

  /// List waqfs owned by the calling donor.
  public shared query ({ caller }) func listMyWaqfs() : async [WaqfTypes.Waqf] {
    WaqfLib.listByDonor(waqfs, caller);
  };

  /// List all waqfs (Admin and Shariah Board see all; Donors see their own).
  public shared query ({ caller }) func listAllWaqfs() : async [WaqfTypes.Waqf] {
    let profile = switch (AuthLib.getProfile(users, caller)) {
      case (?p) { p };
      case null { return [] };
    };
    switch (profile.role) {
      case (#Admin or #ShariahBoard) { WaqfLib.listAll(waqfs) };
      case (#Donor) { WaqfLib.listByDonor(waqfs, caller) };
      case (#Beneficiary) { [] };
    };
  };

  /// List waqfs pending Shariah approval.
  public shared query ({ caller }) func listPendingWaqfs() : async [WaqfTypes.Waqf] {
    let profile = switch (AuthLib.getProfile(users, caller)) {
      case (?p) { p };
      case null { return [] };
    };
    switch (profile.role) {
      case (#Admin or #ShariahBoard) { WaqfLib.listPending(waqfs) };
      case _ { [] };
    };
  };
};
