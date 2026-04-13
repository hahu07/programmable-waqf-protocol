import CommonTypes "../types/common";
import WaqfTypes "../types/waqf";
import CauseTypes "../types/cause";
import CauseLib "../lib/cause";
import AuthLib "../lib/auth";
import List "mo:core/List";

mixin (
  users : List.List<CommonTypes.UserProfile>,
  waqfs : List.List<WaqfTypes.Waqf>,
  causes : List.List<CauseTypes.Cause>,
) {
  /// List all entities (waqfs and causes) pending Shariah review (Shariah Board only).
  /// Waqfs are no longer routed through Shariah Board review — only causes appear here.
  public shared query ({ caller }) func listPendingApprovals() : async {
    waqfs : [WaqfTypes.Waqf];
    causes : [CauseTypes.Cause];
  } {
    ignore AuthLib.requireRole(users, caller, #ShariahBoard);
    {
      waqfs = [];
      causes = CauseLib.listPending(causes);
    };
  };
};
