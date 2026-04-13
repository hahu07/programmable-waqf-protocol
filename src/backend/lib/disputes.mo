import Common  "../types/common";
import Types   "../types/disputes";
import AuditTypes "../types/audit";
import AuditLib "../lib/audit";
import List    "mo:core/List";
import Runtime "mo:core/Runtime";

// lib/disputes.mo
// Domain logic for Joint Waqf co-donor dispute resolution.
// All functions are pure over injected state — no actor references.
module {

  // ── Helpers ─────────────────────────────────────────────────────────────────

  public func getById(disputes : List.List<Types.Dispute>, id : Common.EntityId) : ?Types.Dispute {
    disputes.find(func(d : Types.Dispute) : Bool { d.id == id });
  };

  // ── Co-Donor Actions ────────────────────────────────────────────────────────

  /// Create a new dispute for a Joint Waqf.
  /// Caller must be a registered co-donor; waqf membership validation is done in the mixin.
  public func createDispute(
    disputes      : List.List<Types.Dispute>,
    auditEntries  : List.List<AuditTypes.AuditEntry>,
    nextDisputeId : { var value : Nat },
    nextAuditId   : { var value : Nat },
    caller        : Principal,
    req           : Types.CreateDisputeRequest,
    now           : Common.Timestamp,
  ) : Types.Dispute {
    let id = nextDisputeId.value;
    nextDisputeId.value += 1;

    let dispute : Types.Dispute = {
      id;
      waqfId         = req.waqfId;
      raisedBy       = caller;
      title          = req.title;
      description    = req.description;
      evidence       = req.evidence;
      status         = #Open;
      mediationNotes = null;
      rulingNotes    = null;
      rulingBy       = null;
      createdAt      = now;
      updatedAt      = now;
    };
    disputes.add(dispute);

    let _entry = AuditLib.log(
      auditEntries, nextAuditId.value,
      caller, #Donor, #DisputeRaised, #Dispute, id,
      "Dispute #" # id.toText(),
      "Co-donor raised dispute on Joint Waqf #" # req.waqfId.toText() # ": " # req.title,
    );
    nextAuditId.value += 1;

    dispute;
  };

  // ── Admin Actions ────────────────────────────────────────────────────────────

  /// Admin reviews a dispute: Acknowledge | Mediate | Escalate | Close.
  /// Returns updated dispute. Traps on invalid status transitions.
  public func adminReviewDispute(
    disputes     : List.List<Types.Dispute>,
    auditEntries : List.List<AuditTypes.AuditEntry>,
    nextAuditId  : { var value : Nat },
    caller       : Principal,
    req          : Types.ReviewDisputeRequest,
    now          : Common.Timestamp,
  ) : Types.Dispute {
    let dispute = switch (getById(disputes, req.disputeId)) {
      case (?d) d;
      case null { Runtime.trap("Dispute not found") };
    };

    // Validate transition and derive new status
    let newStatus : Types.DisputeStatus = switch (req.decision) {
      case (#Acknowledge) {
        if (dispute.status != #Open) {
          Runtime.trap("Acknowledge is only valid for Open disputes");
        };
        #UnderReview;
      };
      case (#Mediate) {
        if (dispute.status != #UnderReview) {
          Runtime.trap("Mediate is only valid for UnderReview disputes");
        };
        #Mediation;
      };
      case (#Escalate) {
        if (dispute.status != #Mediation) {
          Runtime.trap("Escalate is only valid for Mediation disputes");
        };
        #Escalated;
      };
      case (#Close) {
        if (dispute.status == #Resolved or dispute.status == #Closed) {
          Runtime.trap("Cannot close an already resolved or closed dispute");
        };
        #Closed;
      };
      case (#Resolve) {
        Runtime.trap("Admin cannot issue a binding Resolve ruling — only Shariah Board can");
      };
    };

    // Determine audit action
    let auditAction : Common.ActionType = switch (req.decision) {
      case (#Acknowledge) #MediationAttempted;
      case (#Mediate)     #MediationAttempted;
      case (#Escalate)    #DisputeEscalated;
      case (#Close)       #DisputeResolved;
      case (#Resolve)     #DisputeResolved; // unreachable but needed for exhaustiveness
    };

    // Build updated dispute
    let updatedMediation : ?Text = switch (req.decision) {
      case (#Mediate) ?req.notes;
      case _          dispute.mediationNotes;
    };

    let updated : Types.Dispute = {
      dispute with
      status         = newStatus;
      mediationNotes = updatedMediation;
      updatedAt      = now;
    };

    disputes.mapInPlace(func(d : Types.Dispute) : Types.Dispute {
      if (d.id == req.disputeId) { updated } else { d };
    });

    let _entry = AuditLib.log(
      auditEntries, nextAuditId.value,
      caller, #Admin, auditAction, #Dispute, dispute.id,
      "Dispute #" # dispute.id.toText(),
      "[Admin] " # req.notes,
    );
    nextAuditId.value += 1;

    updated;
  };

  // ── Shariah Board Actions ────────────────────────────────────────────────────

  /// Shariah Board issues a binding ruling: Resolve | Close.
  /// Only valid for Escalated disputes.
  public func shariahReviewDispute(
    disputes     : List.List<Types.Dispute>,
    auditEntries : List.List<AuditTypes.AuditEntry>,
    nextAuditId  : { var value : Nat },
    caller       : Principal,
    req          : Types.ReviewDisputeRequest,
    now          : Common.Timestamp,
  ) : Types.Dispute {
    let dispute = switch (getById(disputes, req.disputeId)) {
      case (?d) d;
      case null { Runtime.trap("Dispute not found") };
    };

    if (dispute.status != #Escalated) {
      Runtime.trap("Shariah Board can only rule on Escalated disputes");
    };

    let newStatus : Types.DisputeStatus = switch (req.decision) {
      case (#Resolve) #Resolved;
      case (#Close)   #Closed;
      case _          { Runtime.trap("Shariah Board may only Resolve or Close an escalated dispute") };
    };

    let updated : Types.Dispute = {
      dispute with
      status      = newStatus;
      rulingNotes = ?req.notes;
      rulingBy    = ?caller;
      updatedAt   = now;
    };

    disputes.mapInPlace(func(d : Types.Dispute) : Types.Dispute {
      if (d.id == req.disputeId) { updated } else { d };
    });

    let _entry = AuditLib.log(
      auditEntries, nextAuditId.value,
      caller, #ShariahBoard, #DisputeResolved, #Dispute, dispute.id,
      "Dispute #" # dispute.id.toText(),
      "[Shariah Board Ruling] " # req.notes,
    );
    nextAuditId.value += 1;

    updated;
  };

  // ── Queries ─────────────────────────────────────────────────────────────────

  /// List disputes with optional filters (waqf id, raised-by principal, status).
  public func listDisputes(
    disputes       : List.List<Types.Dispute>,
    filterWaqf     : ?Common.EntityId,
    filterRaisedBy : ?Principal,
    filterStatus   : ?Types.DisputeStatus,
  ) : [Types.Dispute] {
    disputes.filter(func(d : Types.Dispute) : Bool {
      let waqfMatch = switch (filterWaqf) {
        case (?wid) d.waqfId == wid;
        case null   true;
      };
      let raisedByMatch = switch (filterRaisedBy) {
        case (?p) d.raisedBy == p;
        case null true;
      };
      let statusMatch = switch (filterStatus) {
        case (?s) d.status == s;
        case null true;
      };
      waqfMatch and raisedByMatch and statusMatch;
    }).toArray();
  };
};
