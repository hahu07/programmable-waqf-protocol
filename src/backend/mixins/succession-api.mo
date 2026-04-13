import Common "../types/common";
import SuccessionTypes "../types/succession";
import WaqfTypes "../types/waqf";
import AuditTypes "../types/audit";
import SuccessionLib "../lib/succession";
import AuditLib "../lib/audit";
import AuthLib "../lib/auth";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";

/// Public API surface for the Family Waqf succession domain.
/// State (users, rulesStore, eventsStore, waqfs, auditEntries, nextAuditId) is injected at composition time.
mixin (
  users        : List.List<Common.UserProfile>,
  rulesStore   : SuccessionLib.RulesStore,
  eventsStore  : SuccessionLib.EventsStore,
  waqfs        : List.List<WaqfTypes.Waqf>,
  auditEntries : List.List<AuditTypes.AuditEntry>,
  nextAuditId  : { var value : Nat }
) {

  /// Returns the current succession rules for a waqf.
  /// Accessible by any authenticated caller.
  public shared query func getSuccessionRules(
    waqfId : Common.EntityId
  ) : async ?SuccessionTypes.SuccessionRules {
    SuccessionLib.getRules(rulesStore, waqfId);
  };

  /// Sets or replaces succession rules for a Family Waqf.
  /// Caller must be the waqf's donorPrincipal (owner) and must have Donor role.
  public shared ({ caller }) func setSuccessionRules(
    waqfId      : Common.EntityId,
    primaryHeir : ?SuccessionTypes.HeirSlot,
    backupHeir  : ?SuccessionTypes.HeirSlot
  ) : async { #ok : SuccessionTypes.SuccessionRules; #err : Text } {
    // Require caller to be a registered Donor
    ignore AuthLib.requireRole(users, caller, #Donor);

    // Verify caller is the waqf donor
    switch (waqfs.find(func(w : WaqfTypes.Waqf) : Bool { w.id == waqfId })) {
      case null { return #err("Waqf #" # waqfId.toText() # " not found.") };
      case (?w) {
        if (w.donorPrincipal != caller) {
          return #err("Only the waqf donor can set succession rules.");
        };
      };
    };

    let now = Time.now();
    let result = SuccessionLib.setRules(
      rulesStore, eventsStore, waqfs,
      waqfId, primaryHeir, backupHeir, caller, now
    );

    switch (result) {
      case (#ok(_)) {
        let heirSummary = switch (primaryHeir, backupHeir) {
          case (?p, ?b)   { "Primary: " # p.name # "; Backup: " # b.name };
          case (?p, null) { "Primary: " # p.name # "; no backup" };
          case (null, ?b) { "No primary; Backup: " # b.name };
          case (null, null) { "No heirs designated" };
        };
        ignore AuditLib.log(
          auditEntries, nextAuditId.value,
          caller, #Donor, #Updated, #Succession, waqfId,
          "Waqf #" # waqfId.toText() # " succession rules",
          "Succession rules updated. " # heirSummary # ".",
        );
        nextAuditId.value += 1;
      };
      case (#err(_)) {};
    };

    result;
  };

  /// Admin-only: confirms an heir has passed away and triggers auto-promotion if needed.
  public shared ({ caller }) func confirmHeirDeceased(
    waqfId   : Common.EntityId,
    heirRole : SuccessionTypes.HeirRole,
    notes    : ?Text
  ) : async { #ok : SuccessionTypes.SuccessionRules; #err : Text } {
    // Enforce Admin-only access
    ignore AuthLib.requireRole(users, caller, #Admin);

    let now = Time.now();
    let result = SuccessionLib.confirmDeceased(
      rulesStore, eventsStore, waqfId, heirRole, caller, now, notes
    );

    switch (result) {
      case (#ok(_)) {
        let roleText = switch (heirRole) { case (#Primary) "primary"; case (#Backup) "backup" };
        let notesText = switch (notes) { case (?n) " Notes: " # n; case null "" };
        ignore AuditLib.log(
          auditEntries, nextAuditId.value,
          caller, #Admin, #Updated, #Succession, waqfId,
          "Waqf #" # waqfId.toText() # " succession",
          "Admin confirmed " # roleText # " heir deceased for waqf #" # waqfId.toText() # "." # notesText,
        );
        nextAuditId.value += 1;
      };
      case (#err(_)) {};
    };

    result;
  };

  /// Returns all succession events recorded for a waqf (append-only audit trail).
  public shared query func listSuccessionEvents(
    waqfId : Common.EntityId
  ) : async [SuccessionTypes.SuccessionEvent] {
    SuccessionLib.listEvents(eventsStore, waqfId);
  };
};
