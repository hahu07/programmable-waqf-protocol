import InvestmentTypes "../types/investment";
import CommonTypes "../types/common";
import WaqfTypes "../types/waqf";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";

module {
  public func propose(
    rebalances    : List.List<InvestmentTypes.RebalanceRecord>,
    nextId        : Nat,
    caller        : Principal,
    req           : InvestmentTypes.CreateRebalanceRequest,
    triggerSource : InvestmentTypes.TriggerSource,
  ) : InvestmentTypes.RebalanceRecord {
    let record : InvestmentTypes.RebalanceRecord = {
      id            = nextId;
      waqfId        = req.waqfId;
      proposedBy    = caller;
      proposedAt    = Time.now();
      instruments   = req.instruments;
      status        = #Proposed;
      adminNotes    = req.notes;
      triggerSource = triggerSource;
    };
    rebalances.add(record);
    record;
  };

  public func approve(
    rebalances : List.List<InvestmentTypes.RebalanceRecord>,
    id         : CommonTypes.EntityId,
    notes      : ?Text,
  ) : InvestmentTypes.RebalanceRecord {
    switch (rebalances.findIndex(func(r : InvestmentTypes.RebalanceRecord) : Bool { r.id == id })) {
      case null { Runtime.trap("Rebalance not found") };
      case (?idx) {
        let old = rebalances.at(idx);
        if (old.status != #Proposed) {
          Runtime.trap("Rebalance is not in Proposed status");
        };
        let updated : InvestmentTypes.RebalanceRecord = { old with status = #Approved; adminNotes = notes };
        rebalances.put(idx, updated);
        updated;
      };
    };
  };

  public func execute(
    rebalances : List.List<InvestmentTypes.RebalanceRecord>,
    waqfs      : List.List<WaqfTypes.Waqf>,
    id         : CommonTypes.EntityId,
  ) : InvestmentTypes.RebalanceRecord {
    switch (rebalances.findIndex(func(r : InvestmentTypes.RebalanceRecord) : Bool { r.id == id })) {
      case null { Runtime.trap("Rebalance not found") };
      case (?rIdx) {
        let old = rebalances.at(rIdx);
        if (old.status != #Approved) {
          Runtime.trap("Rebalance is not in Approved status");
        };
        // Update waqf portfolio with the rebalanced instruments
        switch (waqfs.findIndex(func(w : WaqfTypes.Waqf) : Bool { w.id == old.waqfId })) {
          case null { Runtime.trap("Waqf not found") };
          case (?wIdx) {
            let waqf = waqfs.at(wIdx);
            let newPortfolio : [WaqfTypes.InvestmentEntry] = old.instruments.map<InvestmentTypes.InvestmentEntry, WaqfTypes.InvestmentEntry>(
              func(e) {
                {
                  instrumentType = e.instrumentType;
                  amountInvested = e.amountInvested;
                  currency       = e.currency;
                  dateInvested   = e.dateInvested;
                  currentValue   = e.currentValue;
                  yieldAccrued   = e.yieldAccrued;
                }
              }
            );
            waqfs.put(wIdx, { waqf with portfolio = newPortfolio });
          };
        };
        let updated : InvestmentTypes.RebalanceRecord = { old with status = #Executed };
        rebalances.put(rIdx, updated);
        updated;
      };
    };
  };

  public func listByWaqf(
    rebalances : List.List<InvestmentTypes.RebalanceRecord>,
    waqfId     : CommonTypes.EntityId,
  ) : [InvestmentTypes.RebalanceRecord] {
    rebalances.filter(func(r : InvestmentTypes.RebalanceRecord) : Bool { r.waqfId == waqfId }).toArray();
  };

  public func getById(
    rebalances : List.List<InvestmentTypes.RebalanceRecord>,
    id         : CommonTypes.EntityId,
  ) : ?InvestmentTypes.RebalanceRecord {
    rebalances.find(func(r : InvestmentTypes.RebalanceRecord) : Bool { r.id == id });
  };

  // ── Global Config ──────────────────────────────────────────────────────────

  /// Set the global rebalance configuration. Returns the stored config.
  public func setConfig(
    configHolder : { var config : ?InvestmentTypes.GlobalRebalanceConfig },
    caller       : Principal,
    thresholds   : [InvestmentTypes.InstrumentThreshold],
  ) : InvestmentTypes.GlobalRebalanceConfig {
    let cfg : InvestmentTypes.GlobalRebalanceConfig = {
      thresholds;
      updatedAt = Time.now();
      updatedBy = caller;
    };
    configHolder.config := ?cfg;
    cfg;
  };

  /// Return the current global rebalance config, or null if not yet set.
  public func getConfig(
    configHolder : { var config : ?InvestmentTypes.GlobalRebalanceConfig },
  ) : ?InvestmentTypes.GlobalRebalanceConfig {
    configHolder.config;
  };

  // ── Drift Detection ────────────────────────────────────────────────────────

  /// Check a single waqf for portfolio drift against global thresholds.
  /// If drift is found, auto-creates a Proposed rebalance record and a trigger record.
  /// Returns a DriftCheckResult indicating whether drift was detected.
  public func checkWaqfDrift(
    waqf            : WaqfTypes.Waqf,
    config          : InvestmentTypes.GlobalRebalanceConfig,
    rebalances      : List.List<InvestmentTypes.RebalanceRecord>,
    triggerRecords  : List.List<InvestmentTypes.RebalanceTriggerRecord>,
    nextRebalanceId : { var value : Nat },
    nextTriggerId   : { var value : Nat },
    systemPrincipal : Principal,
  ) : InvestmentTypes.DriftCheckResult {
    let portfolio = waqf.portfolio;

    // Empty portfolio — nothing to check
    if (portfolio.size() == 0) {
      return {
        waqfId             = waqf.id;
        hasDrift           = false;
        driftedInstruments = [];
        proposalId         = null;
      };
    };

    // Compute total current portfolio value
    let totalValue = portfolio.foldLeft(
      0,
      func(acc, e) { acc + e.currentValue }
    );

    if (totalValue == 0) {
      return {
        waqfId             = waqf.id;
        hasDrift           = false;
        driftedInstruments = [];
        proposalId         = null;
      };
    };

    // Compute current allocation % for each instrument in the config
    let driftedList = List.empty<WaqfTypes.InstrumentType>();

    for (threshold in config.thresholds.values()) {
      // Sum currentValue for this instrument type across all portfolio entries
      let instrumentValue = portfolio.foldLeft(
        0,
        func(acc, e) {
          if (e.instrumentType == threshold.instrumentType) { acc + e.currentValue }
          else { acc }
        }
      );
      let pct = instrumentValue * 100 / totalValue;

      if (pct < threshold.minPct or pct > threshold.maxPct) {
        driftedList.add(threshold.instrumentType);
      };
    };

    let driftedInstruments = driftedList.toArray();
    let hasDrift = driftedInstruments.size() > 0;

    if (not hasDrift) {
      return {
        waqfId             = waqf.id;
        hasDrift           = false;
        driftedInstruments = [];
        proposalId         = null;
      };
    };

    // Build target instruments at midpoint allocation for each threshold
    // Total corpus value to rebalance is totalValue
    let targetInstruments = config.thresholds.map(
      func(th) {
        let midPct = (th.minPct + th.maxPct) / 2;
        let targetValue = totalValue * midPct / 100;
        {
          instrumentType = th.instrumentType;
          amountInvested = targetValue;
          currency       = waqf.currency;
          dateInvested   = Time.now();
          currentValue   = targetValue;
          yieldAccrued   = 0;
        }
      }
    );

    // Create automated rebalance proposal
    let proposalId = nextRebalanceId.value;
    let req : InvestmentTypes.CreateRebalanceRequest = {
      waqfId      = waqf.id;
      instruments = targetInstruments;
      notes       = ?"Auto-generated by drift detection. Instruments adjusted to midpoint allocations.";
    };
    let _proposal = propose(rebalances, proposalId, systemPrincipal, req, #Automated);
    nextRebalanceId.value += 1;

    // Record the trigger event
    let triggerId = nextTriggerId.value;
    let triggerRecord : InvestmentTypes.RebalanceTriggerRecord = {
      id                 = triggerId;
      waqfId             = waqf.id;
      detectedAt         = Time.now();
      driftedInstruments = driftedInstruments;
      triggerSource      = #Automated;
      proposalId         = ?proposalId;
    };
    triggerRecords.add(triggerRecord);
    nextTriggerId.value += 1;

    {
      waqfId             = waqf.id;
      hasDrift           = true;
      driftedInstruments = driftedInstruments;
      proposalId         = ?proposalId;
    };
  };

  /// Run drift detection across ALL active waqfs. Called by the heartbeat timer
  /// or manually via runDriftCheck. Returns one result per active waqf checked.
  public func runDriftCheckAll(
    waqfs           : List.List<WaqfTypes.Waqf>,
    config          : InvestmentTypes.GlobalRebalanceConfig,
    rebalances      : List.List<InvestmentTypes.RebalanceRecord>,
    triggerRecords  : List.List<InvestmentTypes.RebalanceTriggerRecord>,
    nextRebalanceId : { var value : Nat },
    nextTriggerId   : { var value : Nat },
    systemPrincipal : Principal,
  ) : [InvestmentTypes.DriftCheckResult] {
    let results = List.empty<InvestmentTypes.DriftCheckResult>();
    for (waqf in waqfs.values()) {
      if (waqf.status == #Active) {
        let result = checkWaqfDrift(
          waqf, config, rebalances, triggerRecords,
          nextRebalanceId, nextTriggerId, systemPrincipal
        );
        results.add(result);
      };
    };
    results.toArray();
  };

  // ── Trigger History ────────────────────────────────────────────────────────

  /// Return all trigger records, optionally filtered by waqfId.
  public func listTriggerHistory(
    triggerRecords : List.List<InvestmentTypes.RebalanceTriggerRecord>,
    waqfId         : ?CommonTypes.EntityId,
  ) : [InvestmentTypes.RebalanceTriggerRecord] {
    switch waqfId {
      case null { triggerRecords.toArray() };
      case (?id) {
        triggerRecords.filter(
          func(r : InvestmentTypes.RebalanceTriggerRecord) : Bool { r.waqfId == id }
        ).toArray();
      };
    };
  };
};
