import AuditTypes "../types/audit";
import CommonTypes "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";
import Array "mo:core/Array";

module {
  public func log(
    entries : List.List<AuditTypes.AuditEntry>,
    nextId : Nat,
    actorPrincipal : Principal,
    actorRole : CommonTypes.Role,
    action : CommonTypes.ActionType,
    entityType : CommonTypes.EntityType,
    entityId : CommonTypes.EntityId,
    entityName : Text,
    notes : Text,
  ) : AuditTypes.AuditEntry {
    let entry : AuditTypes.AuditEntry = {
      id = nextId;
      timestamp = Time.now();
      actorPrincipal;
      actorRole;
      action;
      entityType;
      entityId;
      entityName;
      notes;
    };
    entries.add(entry);
    entry;
  };

  public func listAll(
    entries : List.List<AuditTypes.AuditEntry>,
  ) : [AuditTypes.AuditEntry] {
    // Return most recent first
    entries.reverse().toArray();
  };

  public func lastN(
    entries : List.List<AuditTypes.AuditEntry>,
    n : Nat,
  ) : [AuditTypes.AuditEntry] {
    let all = entries.reverse().toArray();
    if (n >= all.size()) { all } else {
      Array.tabulate<AuditTypes.AuditEntry>(n, func(i) { all[i] });
    };
  };
};
