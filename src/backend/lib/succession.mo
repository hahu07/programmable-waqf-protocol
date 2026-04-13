import Common "../types/common";
import Types "../types/succession";
import WaqfTypes "../types/waqf";
import AuditTypes "../types/audit";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  /// Alias for the rules store — keyed by waqfId (Nat).
  public type RulesStore  = Map.Map<Common.EntityId, Types.SuccessionRules>;
  /// Alias for the events store — keyed by waqfId (Nat), value is append-only list.
  public type EventsStore = Map.Map<Common.EntityId, List.List<Types.SuccessionEvent>>;

  // ── Private helpers ─────────────────────────────────────────────────────

  func appendEvent(eventsStore : EventsStore, event : Types.SuccessionEvent) {
    let waqfId = event.waqfId;
    switch (eventsStore.get(waqfId)) {
      case (?list) { list.add(event) };
      case null {
        let newList = List.empty<Types.SuccessionEvent>();
        newList.add(event);
        eventsStore.add(waqfId, newList);
      };
    };
  };

  func makeEvent(
    waqfId         : Common.EntityId,
    eventType      : Types.SuccessionEventType,
    heirName       : Text,
    heirRole       : Types.HeirRole,
    now            : Common.Timestamp,
    adminPrincipal : Principal,
    notes          : ?Text,
  ) : Types.SuccessionEvent {
    { waqfId; eventType; heirName; heirRole; timestamp = now; adminPrincipal; notes };
  };

  // ── Public API ──────────────────────────────────────────────────────────

  /// Returns the current succession rules for a given waqf, or null.
  public func getRules(
    store  : RulesStore,
    waqfId : Common.EntityId
  ) : ?Types.SuccessionRules {
    store.get(waqfId);
  };

  /// Sets or replaces the succession rules for a Family Waqf.
  /// Validates that the target waqf is of type #Family.
  /// Records HeirDesignated events for every non-null heir slot.
  /// Returns the updated SuccessionRules on success or an error message.
  public func setRules(
    rulesStore  : RulesStore,
    eventsStore : EventsStore,
    waqfs       : List.List<WaqfTypes.Waqf>,
    waqfId      : Common.EntityId,
    primaryHeir : ?Types.HeirSlot,
    backupHeir  : ?Types.HeirSlot,
    caller      : Principal,
    now         : Common.Timestamp
  ) : { #ok : Types.SuccessionRules; #err : Text } {
    // Validate waqf exists and is Family type
    switch (waqfs.find(func(w : WaqfTypes.Waqf) : Bool { w.id == waqfId })) {
      case null { return #err("Waqf #" # waqfId.toText() # " not found.") };
      case (?w) {
        if (w.waqfType != #Family) {
          return #err("Succession rules can only be set on Family Waqfs. This waqf is of type " # debug_show(w.waqfType) # ".");
        };
      };
    };

    let rules : Types.SuccessionRules = {
      waqfId;
      primaryHeir;
      backupHeir;
      lastUpdated   = now;
      lastUpdatedBy = caller;
    };

    rulesStore.add(waqfId, rules);

    // Record HeirDesignated events for each designated heir
    switch (primaryHeir) {
      case (?heir) {
        appendEvent(eventsStore, makeEvent(waqfId, #HeirDesignated, heir.name, #Primary, now, caller, null));
      };
      case null {};
    };

    switch (backupHeir) {
      case (?heir) {
        appendEvent(eventsStore, makeEvent(waqfId, #HeirDesignated, heir.name, #Backup, now, caller, null));
      };
      case null {};
    };

    #ok(rules);
  };

  /// Marks an heir as Deceased.
  /// If the deceased heir was Primary:
  ///   - auto-promotes the backup to primary
  ///   - clears the backup slot
  ///   - records BackupPromotedToPrimary event
  /// Records HeirDeceasedConfirmed event in all cases.
  /// Returns the updated SuccessionRules on success or an error message.
  public func confirmDeceased(
    rulesStore  : RulesStore,
    eventsStore : EventsStore,
    waqfId      : Common.EntityId,
    heirRole    : Types.HeirRole,
    caller      : Principal,
    now         : Common.Timestamp,
    notes       : ?Text
  ) : { #ok : Types.SuccessionRules; #err : Text } {
    let rules = switch (rulesStore.get(waqfId)) {
      case null { return #err("No succession rules found for waqf #" # waqfId.toText() # ".") };
      case (?r) { r };
    };

    switch (heirRole) {
      case (#Primary) {
        // Must have a primary heir to confirm deceased
        let primaryHeir = switch (rules.primaryHeir) {
          case null { return #err("No primary heir designated for waqf #" # waqfId.toText() # ".") };
          case (?h) { h };
        };

        let deceasedName = primaryHeir.name;

        // Record HeirDeceasedConfirmed for primary
        appendEvent(eventsStore, makeEvent(waqfId, #HeirDeceasedConfirmed, deceasedName, #Primary, now, caller, notes));

        // Auto-promote backup to primary (if backup exists)
        switch (rules.backupHeir) {
          case (?backup) {
            let promotedPrimary : Types.HeirSlot = { backup with status = #Active };
            let updatedRules : Types.SuccessionRules = {
              rules with
              primaryHeir = ?promotedPrimary;
              backupHeir  = null;
              lastUpdated   = now;
              lastUpdatedBy = caller;
            };
            rulesStore.add(waqfId, updatedRules);
            // Record BackupPromotedToPrimary event
            appendEvent(eventsStore, makeEvent(waqfId, #BackupPromotedToPrimary, backup.name, #Primary, now, caller, null));
            #ok(updatedRules);
          };
          case null {
            // No backup — primary cleared (slot marked deceased, no backup to promote)
            let deceasedPrimary : Types.HeirSlot = { primaryHeir with status = #Deceased };
            let updatedRules : Types.SuccessionRules = {
              rules with
              primaryHeir   = ?deceasedPrimary;
              lastUpdated   = now;
              lastUpdatedBy = caller;
            };
            rulesStore.add(waqfId, updatedRules);
            #ok(updatedRules);
          };
        };
      };

      case (#Backup) {
        let backupHeir = switch (rules.backupHeir) {
          case null { return #err("No backup heir designated for waqf #" # waqfId.toText() # ".") };
          case (?h) { h };
        };

        let deceasedName = backupHeir.name;

        // Record HeirDeceasedConfirmed for backup
        appendEvent(eventsStore, makeEvent(waqfId, #HeirDeceasedConfirmed, deceasedName, #Backup, now, caller, notes));

        // Clear backup slot
        let updatedRules : Types.SuccessionRules = {
          rules with
          backupHeir    = null;
          lastUpdated   = now;
          lastUpdatedBy = caller;
        };
        rulesStore.add(waqfId, updatedRules);
        #ok(updatedRules);
      };
    };
  };

  /// Returns all succession events for a given waqf (empty array if none).
  public func listEvents(
    store  : EventsStore,
    waqfId : Common.EntityId
  ) : [Types.SuccessionEvent] {
    switch (store.get(waqfId)) {
      case null { [] };
      case (?list) { list.toArray() };
    };
  };

  // ── Audit helper ─────────────────────────────────────────────────────────

  /// Builds a human-readable audit note for a succession event.
  public func auditNoteFor(event : Types.SuccessionEvent) : Text {
    let roleText = switch (event.heirRole) { case (#Primary) "primary"; case (#Backup) "backup" };
    switch (event.eventType) {
      case (#HeirDesignated) {
        "Succession: " # event.heirName # " designated as " # roleText # " heir for waqf #" # event.waqfId.toText() # ".";
      };
      case (#HeirDeceasedConfirmed) {
        "Succession: " # roleText # " heir " # event.heirName # " confirmed deceased for waqf #" # event.waqfId.toText() # ".";
      };
      case (#BackupPromotedToPrimary) {
        "Succession: backup heir " # event.heirName # " auto-promoted to primary for waqf #" # event.waqfId.toText() # ".";
      };
      case (#NewBackupDesignated) {
        "Succession: " # event.heirName # " designated as new backup heir for waqf #" # event.waqfId.toText() # ".";
      };
    };
  };
};
