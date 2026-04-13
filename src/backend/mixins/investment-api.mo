import CommonTypes "../types/common";
import InvestmentTypes "../types/investment";
import InvestmentLib "../lib/investment";
import AuthLib "../lib/auth";
import AuditLib "../lib/audit";
import AuditTypes "../types/audit";
import WaqfTypes "../types/waqf";
import List "mo:core/List";

mixin (
  users            : List.List<CommonTypes.UserProfile>,
  waqfs            : List.List<WaqfTypes.Waqf>,
  rebalances       : List.List<InvestmentTypes.RebalanceRecord>,
  triggerRecords   : List.List<InvestmentTypes.RebalanceTriggerRecord>,
  auditEntries     : List.List<AuditTypes.AuditEntry>,
  globalConfig     : { var config : ?InvestmentTypes.GlobalRebalanceConfig },
  nextRebalanceId  : { var value : Nat },
  nextTriggerId    : { var value : Nat },
  nextAuditId      : { var value : Nat },
) {
  /// Propose a portfolio rebalance for a waqf (Admin only).
  public shared ({ caller }) func proposeRebalance(req : InvestmentTypes.CreateRebalanceRequest) : async InvestmentTypes.RebalanceRecord {
    let profile = AuthLib.requireRole(users, caller, #Admin);
    let record = InvestmentLib.propose(rebalances, nextRebalanceId.value, caller, req, #Manual);
    nextRebalanceId.value += 1;
    let _audit = AuditLib.log(
      auditEntries, nextAuditId.value,
      caller, profile.role, #Created, #Rebalance, record.id,
      "Rebalance #" # record.id.toText(),
      "Portfolio rebalance proposed for waqf #" # req.waqfId.toText(),
    );
    nextAuditId.value += 1;
    record;
  };

  /// Approve a proposed rebalance (ShariahBoard only).
  public shared ({ caller }) func approveRebalance(id : CommonTypes.EntityId, notes : ?Text) : async InvestmentTypes.RebalanceRecord {
    let profile = AuthLib.requireRole(users, caller, #ShariahBoard);
    let record = InvestmentLib.approve(rebalances, id, notes);
    let _audit = AuditLib.log(
      auditEntries, nextAuditId.value,
      caller, profile.role, #Approved, #Rebalance, id,
      "Rebalance #" # id.toText(),
      "Rebalance approved by Shariah Board",
    );
    nextAuditId.value += 1;
    record;
  };

  /// Execute an approved rebalance, updating the waqf portfolio (Admin only).
  public shared ({ caller }) func executeRebalance(id : CommonTypes.EntityId) : async InvestmentTypes.RebalanceRecord {
    let profile = AuthLib.requireRole(users, caller, #Admin);
    let record = InvestmentLib.execute(rebalances, waqfs, id);
    let _audit = AuditLib.log(
      auditEntries, nextAuditId.value,
      caller, profile.role, #Updated, #Rebalance, id,
      "Rebalance #" # id.toText(),
      "Rebalance executed; waqf #" # record.waqfId.toText() # " portfolio updated",
    );
    nextAuditId.value += 1;
    record;
  };

  /// List all rebalance records for a waqf (public query).
  public shared query ({ caller = _ }) func listRebalancesByWaqf(waqfId : CommonTypes.EntityId) : async [InvestmentTypes.RebalanceRecord] {
    InvestmentLib.listByWaqf(rebalances, waqfId);
  };

  /// Get a rebalance record by ID (public query).
  public shared query ({ caller = _ }) func getRebalance(id : CommonTypes.EntityId) : async ?InvestmentTypes.RebalanceRecord {
    InvestmentLib.getById(rebalances, id);
  };

  // ── Global Rebalance Config ────────────────────────────────────────────────

  /// Set global instrument allocation thresholds (Admin only).
  public shared ({ caller }) func setGlobalRebalanceConfig(thresholds : [InvestmentTypes.InstrumentThreshold]) : async InvestmentTypes.GlobalRebalanceConfig {
    let _profile = AuthLib.requireRole(users, caller, #Admin);
    let cfg = InvestmentLib.setConfig(globalConfig, caller, thresholds);
    let _audit = AuditLib.log(
      auditEntries, nextAuditId.value,
      caller, #Admin, #Updated, #Rebalance, 0,
      "GlobalRebalanceConfig",
      "Admin updated global rebalance thresholds (" # thresholds.size().toText() # " instruments)",
    );
    nextAuditId.value += 1;
    cfg;
  };

  /// Get the current global rebalance configuration (public query).
  public shared query ({ caller = _ }) func getGlobalRebalanceConfig() : async ?InvestmentTypes.GlobalRebalanceConfig {
    InvestmentLib.getConfig(globalConfig);
  };

  // ── Manual Drift Check (Admin) ─────────────────────────────────────────────

  /// Manually trigger the drift detection scan across all active waqfs (Admin only).
  /// Useful for demo and testing without waiting for the monthly timer.
  public shared ({ caller }) func runDriftCheck() : async [InvestmentTypes.DriftCheckResult] {
    let _profile = AuthLib.requireRole(users, caller, #Admin);
    let cfg = switch (InvestmentLib.getConfig(globalConfig)) {
      case null { return [] };
      case (?c) { c };
    };
    let systemPrincipal = caller;
    let results = InvestmentLib.runDriftCheckAll(
      waqfs, cfg, rebalances, triggerRecords,
      nextRebalanceId, nextTriggerId, systemPrincipal
    );
    // Log audit entry for each triggered rebalance proposal
    for (r in results.values()) {
      if (r.hasDrift) {
        switch (r.proposalId) {
          case null {};
          case (?pid) {
            let _audit = AuditLib.log(
              auditEntries, nextAuditId.value,
              caller, #Admin, #Created, #Rebalance, pid,
              "Rebalance #" # pid.toText(),
              "[System] Automated drift detected on waqf #" # r.waqfId.toText() # ". Rebalance proposal auto-created.",
            );
            nextAuditId.value += 1;
          };
        };
      };
    };
    results;
  };

  // ── Trigger History ────────────────────────────────────────────────────────

  /// List all automated drift trigger records, optionally filtered by waqfId.
  public shared query ({ caller = _ }) func listTriggerHistory(waqfId : ?CommonTypes.EntityId) : async [InvestmentTypes.RebalanceTriggerRecord] {
    InvestmentLib.listTriggerHistory(triggerRecords, waqfId);
  };
};
