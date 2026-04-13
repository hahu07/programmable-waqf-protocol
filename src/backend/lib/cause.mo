import CauseTypes "../types/cause";
import CommonTypes "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";

module {
  public func create(
    causes : List.List<CauseTypes.Cause>,
    nextId : Nat,
    caller : Principal,
    req : CauseTypes.CreateCauseRequest,
  ) : CauseTypes.Cause {
    let now = Time.now();
    let cause : CauseTypes.Cause = {
      id = nextId;
      name = req.name;
      description = req.description;
      category = req.category;
      fundingTarget = req.fundingTarget;
      currency = req.currency;
      riskProfile = req.riskProfile;
      impactMetricsLabel = req.impactMetricsLabel;
      status = #Draft;
      createdBy = caller;
      reviewedBy = null;
      createdAt = now;
      updatedAt = now;
      reviewNotes = "";
    };
    causes.add(cause);
    cause;
  };

  public func getById(
    causes : List.List<CauseTypes.Cause>,
    id : CommonTypes.EntityId,
  ) : ?CauseTypes.Cause {
    causes.find(func(c : CauseTypes.Cause) : Bool = c.id == id);
  };

  public func listAll(
    causes : List.List<CauseTypes.Cause>,
  ) : [CauseTypes.Cause] {
    causes.toArray();
  };

  public func submitForReview(
    causes : List.List<CauseTypes.Cause>,
    id : CommonTypes.EntityId,
    _caller : Principal,
  ) : CauseTypes.Cause {
    let now = Time.now();
    var result : ?CauseTypes.Cause = null;
    causes.mapInPlace(func(c : CauseTypes.Cause) : CauseTypes.Cause {
      if (c.id == id) {
        if (c.status != #Draft) {
          Runtime.trap("Cause must be in Draft status to submit for review");
        };
        let updated = { c with status = #UnderReview; updatedAt = now };
        result := ?updated;
        updated;
      } else { c };
    });
    switch (result) {
      case (?c) { c };
      case null { Runtime.trap("Cause not found") };
    };
  };

  public func approve(
    causes : List.List<CauseTypes.Cause>,
    id : CommonTypes.EntityId,
    reviewer : Principal,
    notes : Text,
  ) : CauseTypes.Cause {
    let now = Time.now();
    var result : ?CauseTypes.Cause = null;
    causes.mapInPlace(func(c : CauseTypes.Cause) : CauseTypes.Cause {
      if (c.id == id) {
        let updated = { c with status = #Approved; reviewedBy = ?reviewer; reviewNotes = notes; updatedAt = now };
        result := ?updated;
        updated;
      } else { c };
    });
    switch (result) {
      case (?c) { c };
      case null { Runtime.trap("Cause not found") };
    };
  };

  public func reject(
    causes : List.List<CauseTypes.Cause>,
    id : CommonTypes.EntityId,
    reviewer : Principal,
    notes : Text,
  ) : CauseTypes.Cause {
    let now = Time.now();
    var result : ?CauseTypes.Cause = null;
    causes.mapInPlace(func(c : CauseTypes.Cause) : CauseTypes.Cause {
      if (c.id == id) {
        let updated = { c with status = #Rejected; reviewedBy = ?reviewer; reviewNotes = notes; updatedAt = now };
        result := ?updated;
        updated;
      } else { c };
    });
    switch (result) {
      case (?c) { c };
      case null { Runtime.trap("Cause not found") };
    };
  };

  public func listPending(
    causes : List.List<CauseTypes.Cause>,
  ) : [CauseTypes.Cause] {
    causes.filter(func(c : CauseTypes.Cause) : Bool = c.status == #UnderReview).toArray();
  };
};
