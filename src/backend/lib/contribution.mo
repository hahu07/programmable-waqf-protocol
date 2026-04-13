import ContribTypes "../types/contribution";
import WaqfTypes "../types/waqf";
import CommonTypes "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

module {
  public func add(
    contributions : List.List<ContribTypes.Contribution>,
    waqfs : List.List<WaqfTypes.Waqf>,
    nextId : Nat,
    _caller : Principal,
    req : ContribTypes.AddContributionRequest,
  ) : ContribTypes.Contribution {
    // Verify the target waqf exists
    switch (waqfs.find(func(w : WaqfTypes.Waqf) : Bool { w.id == req.waqfId })) {
      case null { Runtime.trap("Waqf not found: " # debug_show(req.waqfId)) };
      case (?_) {};
    };

    // Bank transfers MUST start as Pending — only Admins can approve them.
    // Card payments can be set to Completed immediately (auto-confirmed).
    let resolvedStatus : ContribTypes.PaymentStatus = switch (req.paymentMethod) {
      case (#BankTransferLocal or #BankTransferInternational) { #Pending };
      case (#Card) { switch (req.paymentStatus) { case (?s) s; case null #Pending } };
    };

    let newContrib : ContribTypes.Contribution = {
      id = nextId;
      waqfId = req.waqfId;
      amount = req.amount;
      currency = req.currency;
      instrumentType = req.instrumentType;
      transactionId = req.transactionId;
      timestamp = Time.now();
      notes = req.notes;
      paymentMethod = req.paymentMethod;
      paymentStatus = resolvedStatus;
      proofOfPaymentUrl = req.proofOfPaymentUrl;
      stripePaymentIntentId = null;
    };

    contributions.add(newContrib);
    newContrib;
  };

  public func updatePaymentStatus(
    contributions : List.List<ContribTypes.Contribution>,
    contributionId : CommonTypes.EntityId,
    status : ContribTypes.PaymentStatus,
    proofUrl : ?Text,
  ) : ContribTypes.Contribution {
    var updated : ?ContribTypes.Contribution = null;

    contributions.mapInPlace(
      func(c : ContribTypes.Contribution) : ContribTypes.Contribution {
        if (c.id == contributionId) {
          let u = {
            c with
            paymentStatus = status;
            proofOfPaymentUrl = switch (proofUrl) {
              case (?url) { ?url };
              case null { c.proofOfPaymentUrl };
            };
          };
          updated := ?u;
          u;
        } else { c };
      }
    );

    switch (updated) {
      case (?c) { c };
      case null { Runtime.trap("Contribution not found: " # debug_show(contributionId)) };
    };
  };

  public func listByWaqf(
    contributions : List.List<ContribTypes.Contribution>,
    waqfId : CommonTypes.EntityId,
  ) : [ContribTypes.Contribution] {
    contributions.filter(func(c : ContribTypes.Contribution) : Bool {
      c.waqfId == waqfId
    }).toArray();
  };

  public func listByDonor(
    contributions : List.List<ContribTypes.Contribution>,
    waqfs : List.List<WaqfTypes.Waqf>,
    donor : Principal,
  ) : [ContribTypes.Contribution] {
    // Collect waqf IDs owned by this donor
    let donorWaqfIds = waqfs
      .filter(func(w : WaqfTypes.Waqf) : Bool { w.donorPrincipal == donor })
      .map<WaqfTypes.Waqf, CommonTypes.EntityId>(func(w : WaqfTypes.Waqf) : CommonTypes.EntityId { w.id });

    contributions.filter(func(c : ContribTypes.Contribution) : Bool {
      donorWaqfIds.find(func(id : CommonTypes.EntityId) : Bool { id == c.waqfId }) != null
    }).toArray();
  };

  /// Returns true if the waqf has at least one Completed contribution
  public func hasCompletedPayment(
    contributions : List.List<ContribTypes.Contribution>,
    waqfId : CommonTypes.EntityId,
  ) : Bool {
    contributions.find(func(c : ContribTypes.Contribution) : Bool {
      c.waqfId == waqfId and c.paymentStatus == #Completed
    }) != null;
  };

  /// Returns all contributions awaiting Admin approval, enriched with donor identity.
  /// Filters by bank transfer method AND Pending status, then joins with waqfs and users.
  public func listPendingBankTransfers(
    contributions : List.List<ContribTypes.Contribution>,
    waqfs : List.List<WaqfTypes.Waqf>,
    users : List.List<CommonTypes.UserProfile>,
  ) : [ContribTypes.ContributionWithDonor] {
    let pending = contributions.filter(func(c : ContribTypes.Contribution) : Bool {
      let isBankTransfer = switch (c.paymentMethod) {
        case (#BankTransferLocal or #BankTransferInternational) { true };
        case (#Card) { false };
      };
      isBankTransfer and c.paymentStatus == #Pending
    });

    pending.map<ContribTypes.Contribution, ContribTypes.ContributionWithDonor>(
      func(c : ContribTypes.Contribution) : ContribTypes.ContributionWithDonor {
        let donorPrincipal = switch (waqfs.find(func(w : WaqfTypes.Waqf) : Bool { w.id == c.waqfId })) {
          case (?w) { w.donorPrincipal };
          case null { Principal.fromText("2vxsx-fae") }; // anonymous fallback
        };
        let donorName = switch (users.find(func(u : CommonTypes.UserProfile) : Bool { u.principal == donorPrincipal })) {
          case (?u) { u.name };
          case null { "Unknown" };
        };
        {
          c with
          donorPrincipal;
          donorName;
        };
      }
    ).toArray();
  };
};
