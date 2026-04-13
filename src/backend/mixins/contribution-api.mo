import CommonTypes "../types/common";
import WaqfTypes "../types/waqf";
import ContribTypes "../types/contribution";
import ContribLib "../lib/contribution";
import WaqfLib "../lib/waqf";
import AuthLib "../lib/auth";
import AuditLib "../lib/audit";
import AuditTypes "../types/audit";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

mixin (
  users : List.List<CommonTypes.UserProfile>,
  waqfs : List.List<WaqfTypes.Waqf>,
  contributions : List.List<ContribTypes.Contribution>,
  auditEntries : List.List<AuditTypes.AuditEntry>,
  nextContribId : { var value : Nat },
  nextAuditId : { var value : Nat },
) {
  /// Add a contribution to an active waqf (Donor only).
  /// Bank transfer payments are always saved as Pending regardless of requested status.
  /// Card payments may be set to Completed immediately (auto-confirmed).
  public shared ({ caller }) func addContribution(req : ContribTypes.AddContributionRequest) : async ContribTypes.Contribution {
    if (caller.isAnonymous()) {
      Runtime.trap("Caller must be authenticated to add a contribution");
    };

    let contrib = ContribLib.add(
      contributions,
      waqfs,
      nextContribId.value,
      caller,
      req,
    );

    nextContribId.value += 1;

    // Auto-activate the waqf immediately when a completed payment is recorded.
    // Shariah Board review was removed from waqf creation — waqfs go straight to
    // #Active once the donor's card payment is confirmed (no separate submit call needed).
    if (contrib.paymentStatus == #Completed) {
      WaqfLib.autoActivateOnPayment(waqfs, contrib.waqfId);
    };

    ignore AuditLib.log(
      auditEntries,
      nextAuditId.value,
      caller,
      #Donor,
      #Created,
      #Contribution,
      contrib.id,
      "Contribution #" # debug_show(contrib.id),
      "Contribution of " # debug_show(contrib.amount) # " added to waqf #" # debug_show(contrib.waqfId),
    );
    nextAuditId.value += 1;

    contrib;
  };

  /// Update the payment status of a contribution (Admin or the owning Donor).
  /// Used to attach a proof URL. For approval/rejection use approveContributionPayment / rejectContributionPayment.
  public shared ({ caller }) func updateContributionPaymentStatus(
    contributionId : CommonTypes.EntityId,
    status : ContribTypes.PaymentStatus,
    proofUrl : ?Text,
  ) : async ContribTypes.Contribution {
    if (caller.isAnonymous()) {
      Runtime.trap("Caller must be authenticated");
    };

    let updated = ContribLib.updatePaymentStatus(
      contributions,
      contributionId,
      status,
      proofUrl,
    );

    ignore AuditLib.log(
      auditEntries,
      nextAuditId.value,
      caller,
      #Donor,
      #Updated,
      #Contribution,
      updated.id,
      "Contribution #" # debug_show(updated.id),
      "Payment status updated to " # debug_show(status),
    );
    nextAuditId.value += 1;

    updated;
  };

  /// Approve a bank transfer payment (Admin only).
  /// Sets the contribution's paymentStatus to Completed and logs to audit trail.
  /// Also auto-activates the associated waqf if it is still in Draft status.
  public shared ({ caller }) func approveContributionPayment(contributionId : CommonTypes.EntityId) : async ContribTypes.Contribution {
    let profile = AuthLib.requireRole(users, caller, #Admin);

    let updated = ContribLib.updatePaymentStatus(
      contributions,
      contributionId,
      #Completed,
      null,
    );

    // Auto-activate the waqf — bank transfers require admin approval before activation.
    WaqfLib.autoActivateOnPayment(waqfs, updated.waqfId);

    ignore AuditLib.log(
      auditEntries,
      nextAuditId.value,
      caller,
      profile.role,
      #PaymentApproved,
      #Contribution,
      updated.id,
      "Contribution #" # debug_show(updated.id),
      "Bank transfer payment approved by admin " # profile.name # ". Contribution #" # debug_show(contributionId) # " marked Completed.",
    );
    nextAuditId.value += 1;

    updated;
  };

  /// Reject a bank transfer payment (Admin only).
  /// Sets the contribution's paymentStatus to Failed and logs the rejection reason.
  public shared ({ caller }) func rejectContributionPayment(contributionId : CommonTypes.EntityId, reason : Text) : async ContribTypes.Contribution {
    let profile = AuthLib.requireRole(users, caller, #Admin);

    let updated = ContribLib.updatePaymentStatus(
      contributions,
      contributionId,
      #Failed,
      null,
    );

    ignore AuditLib.log(
      auditEntries,
      nextAuditId.value,
      caller,
      profile.role,
      #PaymentRejected,
      #Contribution,
      updated.id,
      "Contribution #" # debug_show(updated.id),
      "Bank transfer payment rejected by admin " # profile.name # ". Reason: " # reason,
    );
    nextAuditId.value += 1;

    updated;
  };

  /// List all pending bank transfer contributions awaiting Admin approval (Admin only).
  /// Returns contributions enriched with the donor's name and principal.
  public shared query ({ caller }) func listPendingBankTransfers() : async [ContribTypes.ContributionWithDonor] {
    ignore AuthLib.requireRole(users, caller, #Admin);
    ContribLib.listPendingBankTransfers(contributions, waqfs, users);
  };

  /// List all contributions for a given waqf.
  public shared query ({ caller }) func listContributions(waqfId : CommonTypes.EntityId) : async [ContribTypes.Contribution] {
    ContribLib.listByWaqf(contributions, waqfId);
  };

  /// List all contributions made by the calling donor (across all their waqfs).
  public shared query ({ caller }) func listMyContributions() : async [ContribTypes.Contribution] {
    ContribLib.listByDonor(contributions, waqfs, caller);
  };
};
