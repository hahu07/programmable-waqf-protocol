import Common "common";
import WaqfTypes "waqf";

module {
  public type InvestmentEntry = {
    instrumentType  : WaqfTypes.InstrumentType;
    amountInvested  : Nat;
    currency        : Common.Currency;
    dateInvested    : Common.Timestamp;
    currentValue    : Nat;
    yieldAccrued    : Nat;
  };

  public type RebalanceStatus = {
    #Proposed;
    #Approved;
    #Executed;
  };

  /// Source that initiated a rebalance proposal: manually by a user or
  /// automatically by the drift-detection heartbeat.
  public type TriggerSource = {
    #Manual;
    #Automated;
  };

  public type RebalanceRecord = {
    id            : Common.EntityId;
    waqfId        : Common.EntityId;
    proposedBy    : Principal;
    proposedAt    : Common.Timestamp;
    instruments   : [InvestmentEntry];
    status        : RebalanceStatus;
    adminNotes    : ?Text;
    triggerSource : TriggerSource;
  };

  public type CreateRebalanceRequest = {
    waqfId      : Common.EntityId;
    instruments : [InvestmentEntry];
    notes       : ?Text;
  };

  /// Per-instrument allocation thresholds (percentages 0-100).
  public type InstrumentThreshold = {
    instrumentType : WaqfTypes.InstrumentType;
    minPct         : Nat;   // minimum allowed allocation percentage
    maxPct         : Nat;   // maximum allowed allocation percentage
  };

  /// Global rebalance configuration shared across all waqfs.
  /// Stores one threshold record per Shariah-compliant instrument.
  public type GlobalRebalanceConfig = {
    thresholds  : [InstrumentThreshold];
    updatedAt   : Common.Timestamp;
    updatedBy   : Principal;
  };

  /// Records a single automated drift-detection scan event.
  public type RebalanceTriggerRecord = {
    id                  : Common.EntityId;
    waqfId              : Common.EntityId;
    detectedAt          : Common.Timestamp;
    driftedInstruments  : [WaqfTypes.InstrumentType]; // instruments outside thresholds
    triggerSource       : TriggerSource;
    proposalId          : ?Common.EntityId;           // created rebalance proposal, if any
  };

  /// Result of running drift detection on a single waqf.
  public type DriftCheckResult = {
    waqfId             : Common.EntityId;
    hasDrift           : Bool;
    driftedInstruments : [WaqfTypes.InstrumentType];
    proposalId         : ?Common.EntityId;
  };
};
