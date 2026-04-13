import Common "common";

module {

  // ── Dispute Status ──────────────────────────────────────────────────────────
  // Flow: Open → UnderReview → Mediation → Escalated → Resolved | Closed
  public type DisputeStatus = {
    #Open;          // Raised by a co-donor; awaiting admin acknowledgement
    #UnderReview;   // Admin is reviewing
    #Mediation;     // Admin is actively mediating between co-donors
    #Escalated;     // Escalated to Shariah Board for binding ruling
    #Resolved;      // Final ruling issued; dispute closed with outcome
    #Closed;        // Closed without formal resolution (e.g. withdrawn)
  };

  // Core dispute entity
  public type Dispute = {
    id             : Common.EntityId;
    waqfId         : Common.EntityId;
    raisedBy       : Principal;                // co-donor who filed the dispute
    title          : Text;
    description    : Text;
    evidence       : Text;                     // supporting evidence text / references
    status         : DisputeStatus;
    mediationNotes : ?Text;                    // admin mediation notes
    rulingNotes    : ?Text;                    // Shariah Board binding ruling notes
    rulingBy       : ?Principal;               // Shariah Board principal who issued ruling
    createdAt      : Common.Timestamp;
    updatedAt      : Common.Timestamp;
  };

  // Request payload for a co-donor to raise a dispute
  public type CreateDisputeRequest = {
    waqfId      : Common.EntityId;
    title       : Text;
    description : Text;
    evidence    : Text;
  };

  // Request payload for admin or Shariah Board to review / act on a dispute
  public type ReviewDisputeRequest = {
    disputeId      : Common.EntityId;
    decision       : DisputeDecision;
    notes          : Text;              // required — no empty notes allowed in logic layer
  };

  public type DisputeDecision = {
    #Acknowledge;  // Admin: move Open → UnderReview
    #Mediate;      // Admin: move UnderReview → Mediation
    #Escalate;     // Admin: move Mediation → Escalated
    #Resolve;      // Shariah Board: move Escalated → Resolved with binding ruling
    #Close;        // Admin or Shariah Board: close without formal ruling
  };
};
