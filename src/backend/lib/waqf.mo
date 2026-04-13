import WaqfTypes "../types/waqf";
import ContribTypes "../types/contribution";
import CommonTypes "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";

module {
  public func create(
    waqfs : List.List<WaqfTypes.Waqf>,
    nextId : Nat,
    caller : Principal,
    req : WaqfTypes.CreateWaqfRequest,
  ) : WaqfTypes.Waqf {
    let now = Time.now();
    let waqf : WaqfTypes.Waqf = {
      id = nextId;
      waqfType = req.waqfType;
      name = req.name;
      description = req.description;
      corpusAmount = req.corpusAmount;
      currency = req.currency;
      isPerpetual = true;
      instrumentType = req.instrumentType;
      causeAllocations = req.causeAllocations;
      beneficiaries = [];
      beneficiaryEntries = req.beneficiaryEntries;
      status = #Draft;
      donorPrincipal = caller;
      createdAt = now;
      updatedAt = now;
      lastContributedAt = null;
      successionNotes = req.successionNotes;
      coFounders = req.coFounders;
      portfolio = [];
    };
    waqfs.add(waqf);
    waqf;
  };

  public func getById(
    waqfs : List.List<WaqfTypes.Waqf>,
    id : CommonTypes.EntityId,
  ) : ?WaqfTypes.Waqf {
    waqfs.find(func(w : WaqfTypes.Waqf) : Bool { w.id == id });
  };

  public func listByDonor(
    waqfs : List.List<WaqfTypes.Waqf>,
    donor : Principal,
  ) : [WaqfTypes.Waqf] {
    waqfs.filter(func(w : WaqfTypes.Waqf) : Bool { w.donorPrincipal == donor }).toArray();
  };

  public func listAll(
    waqfs : List.List<WaqfTypes.Waqf>,
  ) : [WaqfTypes.Waqf] {
    waqfs.toArray();
  };

  public func submitForApproval(
    waqfs : List.List<WaqfTypes.Waqf>,
    contributions : List.List<ContribTypes.Contribution>,
    id : CommonTypes.EntityId,
    caller : Principal,
  ) : WaqfTypes.Waqf {
    let waqf = switch (waqfs.find(func(w : WaqfTypes.Waqf) : Bool { w.id == id })) {
      case (?w) { w };
      case null { Runtime.trap("Waqf not found") };
    };
    if (waqf.donorPrincipal != caller) {
      Runtime.trap("Unauthorized: caller is not the donor");
    };
    let hasPayment = contributions.any(
      func(c : ContribTypes.Contribution) : Bool {
        c.waqfId == id and c.paymentStatus == #Completed
      }
    );
    if (not hasPayment) {
      Runtime.trap("Cannot submit: no completed payment found for this waqf");
    };
    let now = Time.now();
    let updated = { waqf with status = #Active; updatedAt = now };
    waqfs.mapInPlace(func(w : WaqfTypes.Waqf) : WaqfTypes.Waqf {
      if (w.id == id) { updated } else { w }
    });
    updated;
  };

  public func approve(
    waqfs : List.List<WaqfTypes.Waqf>,
    id : CommonTypes.EntityId,
  ) : WaqfTypes.Waqf {
    let waqf = switch (waqfs.find(func(w : WaqfTypes.Waqf) : Bool { w.id == id })) {
      case (?w) { w };
      case null { Runtime.trap("Waqf not found") };
    };
    let now = Time.now();
    let updated = { waqf with status = #Active; updatedAt = now };
    waqfs.mapInPlace(func(w : WaqfTypes.Waqf) : WaqfTypes.Waqf {
      if (w.id == id) { updated } else { w }
    });
    updated;
  };

  public func reject(
    waqfs : List.List<WaqfTypes.Waqf>,
    id : CommonTypes.EntityId,
  ) : WaqfTypes.Waqf {
    let waqf = switch (waqfs.find(func(w : WaqfTypes.Waqf) : Bool { w.id == id })) {
      case (?w) { w };
      case null { Runtime.trap("Waqf not found") };
    };
    let now = Time.now();
    let updated = { waqf with status = #Draft; updatedAt = now };
    waqfs.mapInPlace(func(w : WaqfTypes.Waqf) : WaqfTypes.Waqf {
      if (w.id == id) { updated } else { w }
    });
    updated;
  };

  public func listPending(
    waqfs : List.List<WaqfTypes.Waqf>,
  ) : [WaqfTypes.Waqf] {
    waqfs.filter(func(w : WaqfTypes.Waqf) : Bool { w.status == #PendingApproval }).toArray();
  };

  public func updateLastContributed(
    waqfs : List.List<WaqfTypes.Waqf>,
    id : CommonTypes.EntityId,
    ts : CommonTypes.Timestamp,
  ) {
    waqfs.mapInPlace(func(w : WaqfTypes.Waqf) : WaqfTypes.Waqf {
      if (w.id == id) { { w with lastContributedAt = ?ts; updatedAt = ts } } else { w }
    });
  };

  /// Auto-activate a waqf immediately after a completed payment is recorded.
  /// Transitions #Draft → #Active regardless of board review (Shariah Board
  /// review was removed from waqf creation — all causes are pre-approved).
  /// No-op if the waqf is already #Active or #Closed.
  public func autoActivateOnPayment(
    waqfs : List.List<WaqfTypes.Waqf>,
    id : CommonTypes.EntityId,
  ) {
    let now = Time.now();
    waqfs.mapInPlace(func(w : WaqfTypes.Waqf) : WaqfTypes.Waqf {
      if (w.id == id) {
        switch (w.status) {
          case (#Draft or #PendingApproval) { { w with status = #Active; updatedAt = now } };
          case _ { w };
        };
      } else { w };
    });
  };
};
