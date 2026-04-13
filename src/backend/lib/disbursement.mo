import DisbursementTypes "../types/disbursement";
import CommonTypes "../types/common";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";

module {
  /// Create a new disbursement record (Admin manual action only).
  public func create(
    disbursements : List.List<DisbursementTypes.Disbursement>,
    nextId : Nat,
    req : DisbursementTypes.CreateDisbursementRequest,
  ) : DisbursementTypes.Disbursement {
    let record : DisbursementTypes.Disbursement = {
      id                   = nextId;
      waqfId               = req.waqfId;
      beneficiaryPrincipal = req.beneficiaryPrincipal;
      amount               = req.amount;
      currency             = req.currency;
      disbursedAt          = Time.now();
      status               = #Pending;
      notes                = req.notes;
    };
    disbursements.add(record);
    record;
  };

  /// Mark an existing disbursement as Completed.
  public func complete(
    disbursements : List.List<DisbursementTypes.Disbursement>,
    id : CommonTypes.EntityId,
  ) : DisbursementTypes.Disbursement {
    switch (disbursements.findIndex(func(d : DisbursementTypes.Disbursement) : Bool { d.id == id })) {
      case null { Runtime.trap("Disbursement not found") };
      case (?idx) {
        let old = disbursements.at(idx);
        if (old.status != #Pending) {
          Runtime.trap("Disbursement is not in Pending status");
        };
        let updated : DisbursementTypes.Disbursement = { old with status = #Completed };
        disbursements.put(idx, updated);
        updated;
      };
    };
  };

  /// List all disbursements for a given waqf.
  public func listByWaqf(
    disbursements : List.List<DisbursementTypes.Disbursement>,
    waqfId : CommonTypes.EntityId,
  ) : [DisbursementTypes.Disbursement] {
    disbursements.filter(func(d : DisbursementTypes.Disbursement) : Bool { d.waqfId == waqfId }).toArray();
  };

  /// List all disbursements for a given beneficiary principal.
  public func listByBeneficiary(
    disbursements : List.List<DisbursementTypes.Disbursement>,
    beneficiaryPrincipal : Principal,
  ) : [DisbursementTypes.Disbursement] {
    disbursements.filter(func(d : DisbursementTypes.Disbursement) : Bool { d.beneficiaryPrincipal == beneficiaryPrincipal }).toArray();
  };

  /// Get a single disbursement by ID.
  public func getById(
    disbursements : List.List<DisbursementTypes.Disbursement>,
    id : CommonTypes.EntityId,
  ) : ?DisbursementTypes.Disbursement {
    disbursements.find(func(d : DisbursementTypes.Disbursement) : Bool { d.id == id });
  };
};
