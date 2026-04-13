import Types "../types/auth";
import CommonTypes "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";

module {
  public type UserProfile = Types.UserProfile;

  func matchPrincipal(p : Principal) : CommonTypes.UserProfile -> Bool {
    func(u : CommonTypes.UserProfile) : Bool { u.principal == p };
  };

  public func register(
    users : List.List<CommonTypes.UserProfile>,
    caller : Principal,
    req : Types.RegisterRequest,
  ) : CommonTypes.UserProfile {
    // Idempotent: return existing profile if already registered
    switch (users.find(matchPrincipal(caller))) {
      case (?existing) { existing };
      case null {
        let profile : CommonTypes.UserProfile = {
          principal = caller;
          role = req.role;
          name = req.name;
          registeredAt = Time.now();
        };
        users.add(profile);
        profile;
      };
    };
  };

  public func getProfile(
    users : List.List<CommonTypes.UserProfile>,
    caller : Principal,
  ) : ?CommonTypes.UserProfile {
    users.find(matchPrincipal(caller));
  };

  public func requireRole(
    users : List.List<CommonTypes.UserProfile>,
    caller : Principal,
    role : CommonTypes.Role,
  ) : CommonTypes.UserProfile {
    let profile = switch (users.find(matchPrincipal(caller))) {
      case (?p) { p };
      case null { Runtime.trap("Not registered") };
    };
    if (profile.role != role) {
      Runtime.trap("Unauthorized: incorrect role");
    };
    profile;
  };

  /// Accept any of the four roles; used for endpoints that serve multiple roles.
  public func requireAnyRole(
    users : List.List<CommonTypes.UserProfile>,
    caller : Principal,
  ) : CommonTypes.UserProfile {
    switch (users.find(matchPrincipal(caller))) {
      case (?p) { p };
      case null { Runtime.trap("Not registered") };
    };
  };

  public func isRegistered(
    users : List.List<CommonTypes.UserProfile>,
    caller : Principal,
  ) : Bool {
    switch (users.find(matchPrincipal(caller))) {
      case (?_) { true };
      case null { false };
    };
  };
};
