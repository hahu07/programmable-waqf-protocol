import Common "common";

module {
  public type UserProfile = Common.UserProfile;
  public type Role = Common.Role;

  public type RegisterRequest = {
    name : Text;
    role : Role;
  };
};
