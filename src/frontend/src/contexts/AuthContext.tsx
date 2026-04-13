import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import type { Identity } from "@icp-sdk/core/agent";
import type { Principal } from "@icp-sdk/core/principal";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import { Role, type UserProfile } from "../types";

interface AuthContextValue {
  identity: Identity | null;
  principal: Principal | null;
  profile: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isLoginPending: boolean;
  isInitializing: boolean;
  loginError: string | null;
  login: () => void;
  logout: () => void;
  setProfile: (profile: UserProfile | null) => void;
  clearLoginError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// How long to wait after iiLogin() before concluding the popup was blocked.
const POPUP_TIMEOUT_MS = 4000;

export function AuthProvider({ children }: { children: ReactNode }) {
  const {
    identity,
    login: iiLogin,
    clear,
    loginStatus,
    isLoginError,
    loginError: iiLoginError,
  } = useInternetIdentity();

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoginPending, setIsLoginPending] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Tracks whether we initiated a login attempt so we can detect silent failures.
  const loginAttemptedRef = useRef(false);
  // Timer ref for popup-blocked detection.
  const popupTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const principal = identity?.getPrincipal() ?? null;

  // isAuthenticated: true when the provider has a resolved identity, regardless
  // of whether this came from a fresh login ("success") or a restored session ("idle").
  const isAuthenticated =
    (loginStatus === "success" || loginStatus === "idle") && !!identity;

  const isInitializing = loginStatus === "initializing";

  // Helper to cancel any running popup-block timer.
  const cancelPopupTimeout = useCallback(() => {
    if (popupTimeoutRef.current !== null) {
      clearTimeout(popupTimeoutRef.current);
      popupTimeoutRef.current = null;
    }
  }, []);

  // Surface hook-level login errors — skip "already authenticated" (handled below).
  useEffect(() => {
    if (isLoginError && iiLoginError) {
      cancelPopupTimeout();
      const msg =
        typeof iiLoginError === "object" &&
        iiLoginError !== null &&
        "message" in iiLoginError
          ? String((iiLoginError as { message: unknown }).message)
          : "Sign-in failed. Please try again.";
      const lower = msg.toLowerCase();
      const isUserCancel =
        lower.includes("user closed") || lower.includes("cancelled");
      const isAlreadyAuthed = lower.includes("already authenticated");

      if (isAlreadyAuthed) {
        // Stored delegation is still valid — treat as a successful auth restore.
        console.info(
          "[AuthContext] Stored identity still valid — restoring session.",
        );
        setIsLoginPending(false);
        loginAttemptedRef.current = false;
        return;
      }

      if (!isUserCancel) {
        console.error(
          "[AuthContext] Internet Identity hook error:",
          iiLoginError,
        );
        setLoginError(msg);
      }
      setIsLoginPending(false);
      loginAttemptedRef.current = false;
    }
  }, [isLoginError, iiLoginError, cancelPopupTimeout]);

  // Clear pending state on terminal loginStatus transitions.
  useEffect(() => {
    if (loginStatus === "success") {
      cancelPopupTimeout();
      setIsLoginPending(false);
      loginAttemptedRef.current = false;
    }

    if (loginStatus === "idle") {
      // If we previously called iiLogin but status returned to idle without
      // success or loginError, the popup was likely blocked or closed silently.
      if (loginAttemptedRef.current && !identity) {
        cancelPopupTimeout();
        setLoginError(
          "Login window closed or could not be opened. Please allow popups for this site and try again.",
        );
        loginAttemptedRef.current = false;
      }
      setIsLoginPending(false);
    }

    if (loginStatus === "loginError") {
      cancelPopupTimeout();
      setIsLoginPending(false);
      loginAttemptedRef.current = false;
    }
  }, [loginStatus, identity, cancelPopupTimeout]);

  // Drive isLoading from loginStatus.
  // Loading finishes as soon as the provider settles to a non-initializing state.
  useEffect(() => {
    if (loginStatus !== "initializing") {
      setIsLoading(false);
    }
    if (!isAuthenticated) {
      setProfile(null);
    }
  }, [loginStatus, isAuthenticated]);

  // Cleanup popup timeout on unmount.
  useEffect(() => {
    return () => {
      cancelPopupTimeout();
    };
  }, [cancelPopupTimeout]);

  // login: if the user already has a valid stored identity, skip iiLogin() — just
  // return immediately; the isAuthenticated flag + LoginPage's getMyProfile effect
  // will handle the rest.
  // For a fresh login, call iiLogin() and arm a timeout to detect popup blocks.
  const login = useCallback(() => {
    setLoginError(null);

    if (isInitializing) {
      setLoginError(
        "Authentication system is still initialising. Please wait a moment and try again.",
      );
      return;
    }

    // Already have an identity — no popup needed.
    if (identity) {
      console.info("[AuthContext] Identity already present, skipping iiLogin.");
      // LoginPage watches isAuthenticated and will fetch the profile / navigate.
      return;
    }

    loginAttemptedRef.current = true;
    setIsLoginPending(true);

    // Arm a fallback timer: if after POPUP_TIMEOUT_MS the status hasn't moved
    // away from its current state and we have no identity, the popup was blocked.
    cancelPopupTimeout();
    popupTimeoutRef.current = setTimeout(() => {
      if (loginAttemptedRef.current && !identity) {
        console.warn(
          "[AuthContext] Popup timeout — likely blocked by browser.",
        );
        setLoginError(
          "Unable to open the login window. Please allow popups for this site and try again.",
        );
        setIsLoginPending(false);
        loginAttemptedRef.current = false;
      }
    }, POPUP_TIMEOUT_MS);

    console.info("[AuthContext] Calling iiLogin()…");
    iiLogin();
  }, [iiLogin, isInitializing, identity, cancelPopupTimeout]);

  const logout = useCallback(() => {
    cancelPopupTimeout();
    clear();
    setProfile(null);
    loginAttemptedRef.current = false;
  }, [clear, cancelPopupTimeout]);

  const clearLoginError = useCallback(() => setLoginError(null), []);

  return (
    <AuthContext.Provider
      value={{
        identity: identity ?? null,
        principal,
        profile,
        isAuthenticated,
        isLoading,
        isLoginPending,
        isInitializing,
        loginError,
        login,
        logout,
        setProfile,
        clearLoginError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function useRoleLabel(role: Role): string {
  switch (role) {
    case Role.Donor:
      return "Donor";
    case Role.Admin:
      return "Administrator";
    case Role.ShariahBoard:
      return "Shariah Board";
    case Role.Beneficiary:
      return "Beneficiary";
    default:
      return role;
  }
}
