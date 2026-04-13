import CommonTypes "../types/common";
import AuthTypes "../types/auth";
import AuthLib "../lib/auth";
import List "mo:core/List";

mixin (
  users : List.List<CommonTypes.UserProfile>,
) {
  /// Register the caller with a role and display name.
  public shared ({ caller }) func registerUser(req : AuthTypes.RegisterRequest) : async CommonTypes.UserProfile {
    AuthLib.register(users, caller, req);
  };

  /// Get the caller's own profile.
  public shared query ({ caller }) func getMyProfile() : async ?CommonTypes.UserProfile {
    AuthLib.getProfile(users, caller);
  };

  /// List all registered users (Admin only).
  public shared query ({ caller }) func listUsers() : async [CommonTypes.UserProfile] {
    ignore AuthLib.requireRole(users, caller, #Admin);
    users.toArray();
  };
};
