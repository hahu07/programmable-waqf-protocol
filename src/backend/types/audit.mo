import Common "common";

module {
  public type AuditEntry = {
    id : Common.EntityId;
    timestamp : Common.Timestamp;
    actorPrincipal : Principal;
    actorRole : Common.Role;
    action : Common.ActionType;
    entityType : Common.EntityType;
    entityId : Common.EntityId;
    entityName : Text;
    notes : Text;
  };
};
