import Common "common";

module {
  /// The status of an heir slot.
  public type HeirStatus = {
    #Active;
    #Deceased;
  };

  /// Which role the heir occupies in the succession chain.
  public type HeirRole = {
    #Primary;
    #Backup;
  };

  /// A single heir slot — primary or backup.
  public type HeirSlot = {
    name         : Text;
    contact      : Text;
    relationship : Text;
    status       : HeirStatus;
  };

  /// The structured succession rules for a Family Waqf.
  /// Stored per waqf — keyed by waqfId in actor state.
  public type SuccessionRules = {
    waqfId        : Common.EntityId;
    primaryHeir   : ?HeirSlot;
    backupHeir    : ?HeirSlot;
    lastUpdated   : Common.Timestamp;
    lastUpdatedBy : Principal;
  };

  /// The type of succession event that occurred.
  public type SuccessionEventType = {
    #HeirDesignated;
    #HeirDeceasedConfirmed;
    #BackupPromotedToPrimary;
    #NewBackupDesignated;
  };

  /// An immutable record of a succession lifecycle event.
  public type SuccessionEvent = {
    waqfId         : Common.EntityId;
    eventType      : SuccessionEventType;
    heirName       : Text;
    heirRole       : HeirRole;
    timestamp      : Common.Timestamp;
    adminPrincipal : Principal;
    notes          : ?Text;
  };
};
