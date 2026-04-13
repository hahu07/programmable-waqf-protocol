import Common "common";
import WaqfTypes "waqf";

module {
  /// How the donor paid their contribution
  public type PaymentMethod = {
    #Card;
    #BankTransferLocal;
    #BankTransferInternational;
  };

  /// Current payment settlement status
  public type PaymentStatus = {
    #Pending;
    #Completed;
    #Failed;
  };

  public type Contribution = {
    id : Common.EntityId;
    waqfId : Common.EntityId;
    amount : Nat;
    currency : Common.Currency;
    instrumentType : WaqfTypes.InstrumentType;
    transactionId : Text;
    timestamp : Common.Timestamp;
    notes : Text;
    /// Payment channel used by the donor
    paymentMethod : PaymentMethod;
    /// Settlement status of the payment
    paymentStatus : PaymentStatus;
    /// Object-storage URL for bank transfer proof of payment (optional)
    proofOfPaymentUrl : ?Text;
    /// Stripe payment intent ID for card payments (optional)
    stripePaymentIntentId : ?Text;
  };

  public type AddContributionRequest = {
    waqfId : Common.EntityId;
    amount : Nat;
    currency : Common.Currency;
    instrumentType : WaqfTypes.InstrumentType;
    transactionId : Text;
    notes : Text;
    /// Payment channel used for this contribution
    paymentMethod : PaymentMethod;
    /// If provided, records the payment as this status; defaults to #Pending when null
    paymentStatus : ?PaymentStatus;
    /// Optional proof-of-payment URL (required for bank transfer methods)
    proofOfPaymentUrl : ?Text;
  };

  public type UpdatePaymentStatusRequest = {
    contributionId : Common.EntityId;
    status : PaymentStatus;
    proofUrl : ?Text;
  };

  /// A Contribution enriched with the donor's identity — used by the Admin payment panel.
  public type ContributionWithDonor = {
    id : Common.EntityId;
    waqfId : Common.EntityId;
    amount : Nat;
    currency : Common.Currency;
    instrumentType : WaqfTypes.InstrumentType;
    transactionId : Text;
    timestamp : Common.Timestamp;
    notes : Text;
    paymentMethod : PaymentMethod;
    paymentStatus : PaymentStatus;
    proofOfPaymentUrl : ?Text;
    stripePaymentIntentId : ?Text;
    donorPrincipal : Principal;
    donorName : Text;
  };
};
