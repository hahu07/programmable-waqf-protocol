import CommonTypes "../types/common";
import AuditTypes "../types/audit";
import AuditLib "../lib/audit";
import AuthLib "../lib/auth";
import List "mo:core/List";

mixin (
  users : List.List<CommonTypes.UserProfile>,
  auditEntries : List.List<AuditTypes.AuditEntry>,
) {
  /// List all audit entries sorted by timestamp descending (Admin and Shariah Board only).
  public shared query ({ caller }) func getAuditLog() : async [AuditTypes.AuditEntry] {
    let profile = switch (AuthLib.getProfile(users, caller)) {
      case (?p) { p };
      case null { return [] };
    };
    switch (profile.role) {
      case (#Admin or #ShariahBoard) { AuditLib.listAll(auditEntries) };
      case (#Donor or #Beneficiary) { return [] };
    };
  };

  /// Get the last N audit entries (Admin and Shariah Board only).
  public shared query ({ caller }) func listAuditEntries(limit : Nat) : async [AuditTypes.AuditEntry] {
    let profile = switch (AuthLib.getProfile(users, caller)) {
      case (?p) { p };
      case null { return [] };
    };
    switch (profile.role) {
      case (#Admin or #ShariahBoard) { AuditLib.lastN(auditEntries, limit) };
      case (#Donor or #Beneficiary) { return [] };
    };
  };
};
