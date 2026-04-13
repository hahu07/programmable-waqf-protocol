import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useActor } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import { AlertCircle, Shield, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { createActor } from "../backend";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { useAuth } from "../contexts/AuthContext";
import { Role } from "../types";

const ROLE_OPTIONS = [
  {
    role: Role.Donor,
    label: "Donor",
    description:
      "Create and manage your Waqf endowments, track contributions and impact.",
    icon: "🤲",
  },
  {
    role: Role.Admin,
    label: "Administrator",
    description:
      "Manage causes, govern the platform, and oversee all Waqf activity.",
    icon: "⚖️",
  },
  {
    role: Role.ShariahBoard,
    label: "Shariah Board",
    description:
      "Review and approve Waqf submissions ensuring full Shariah compliance.",
    icon: "🕌",
  },
  {
    role: Role.Beneficiary,
    label: "Beneficiary",
    description:
      "View your disbursements and track yield allocations from active Waqfs.",
    icon: "🌿",
  },
] as const;

type RegistrationStep = "login" | "selectRole" | "enterName" | "registering";

function getRoleDest(role: Role): string {
  if (role === Role.Admin) return "/admin";
  if (role === Role.ShariahBoard) return "/shariah";
  if (role === Role.Beneficiary) return "/beneficiary";
  return "/donor";
}

export default function LoginPage() {
  const {
    isAuthenticated,
    profile,
    setProfile,
    login,
    isLoading,
    isLoginPending,
    isInitializing,
    loginError,
    clearLoginError,
  } = useAuth();
  const { actor, isFetching } = useActor(createActor);
  const navigate = useNavigate();
  const [step, setStep] = useState<RegistrationStep>("login");
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [name, setName] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [regError, setRegError] = useState<string | null>(null);

  // Track whether we've already kicked off a profile lookup to avoid re-entry.
  const profileLookupInProgress = useRef(false);

  // ── Auto-redirect: already authenticated + profile resolved ──────────────
  useEffect(() => {
    if (isAuthenticated && profile) {
      navigate({ to: getRoleDest(profile.role) });
    }
  }, [isAuthenticated, profile, navigate]);

  // ── Profile lookup after authentication ──────────────────────────────────
  // Runs as soon as we have an identity AND the actor is ready.
  // Only runs once per session (ref guard prevents duplicate calls).
  useEffect(() => {
    if (
      !isAuthenticated ||
      profile ||
      !actor ||
      isFetching ||
      profileLookupInProgress.current
    ) {
      return;
    }

    profileLookupInProgress.current = true;

    actor
      .getMyProfile()
      .then((p) => {
        if (p) {
          // Existing user — setProfile triggers the redirect effect above.
          setProfile(p);
        } else {
          // New user — move to role selection.
          setStep("selectRole");
        }
      })
      .catch((err: unknown) => {
        console.error("[LoginPage] getMyProfile error:", err);
        // On error, still send them to role selection so they can register.
        setStep("selectRole");
      })
      .finally(() => {
        profileLookupInProgress.current = false;
      });
  }, [isAuthenticated, profile, actor, isFetching, setProfile]);

  // Reset the lookup guard whenever authentication state is lost (e.g. logout).
  useEffect(() => {
    if (!isAuthenticated) {
      profileLookupInProgress.current = false;
    }
  }, [isAuthenticated]);

  // ── Registration ──────────────────────────────────────────────────────────
  async function handleRegister() {
    if (!selectedRole || !name.trim()) return;
    if (!actor) {
      setRegError(
        "Unable to connect to the backend. Please refresh the page and try again.",
      );
      return;
    }

    setIsRegistering(true);
    setRegError(null);

    try {
      const p = await actor.registerUser({
        name: name.trim(),
        role: selectedRole,
      });
      setProfile(p);
      toast.success("Welcome to the Programmable Waqf Protocol!");
      navigate({ to: getRoleDest(p.role) });
    } catch (err: unknown) {
      console.error("Registration error:", err);
      const message =
        err instanceof Error
          ? err.message
          : typeof err === "string"
            ? err
            : "Registration failed. Please try again.";
      const displayMessage =
        message.length > 200 ? `${message.slice(0, 200)}…` : message;
      setRegError(displayMessage);
      toast.error("Registration failed.");
    } finally {
      setIsRegistering(false);
    }
  }

  function handleLogin() {
    clearLoginError();
    login();
  }

  // ── Loading screen ────────────────────────────────────────────────────────
  // Show while:
  //   • auth is initialising (no identity yet)
  //   • we have an identity but haven't resolved the profile (avoids flash of login UI)
  const showLoader =
    isLoading ||
    (isAuthenticated && !profile && (step === "login" || isFetching));

  if (showLoader) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <LoadingSpinner
          size="lg"
          label={isLoading ? "Initialising..." : "Restoring session..."}
        />
      </div>
    );
  }

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left panel — Islamic motif hero */}
      <div
        className="relative flex-1 flex flex-col items-center justify-center overflow-hidden bg-sidebar p-8 lg:p-12"
        style={{
          backgroundImage:
            "url('/assets/generated/waqf-hero-pattern.dim_1200x600.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-sidebar/80" />
        <div className="relative z-10 max-w-sm text-center">
          <div className="flex justify-center mb-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sidebar-primary/20 border-2 border-sidebar-primary/40 backdrop-blur-sm">
              <Shield className="h-9 w-9 text-sidebar-primary" />
            </div>
          </div>
          <h1 className="font-display text-3xl font-bold text-sidebar-foreground leading-tight mb-3">
            Programmable Waqf Protocol
          </h1>
          <p className="text-sidebar-accent-foreground/80 leading-relaxed mb-8 text-sm">
            A Shariah-compliant digital endowment platform built on the Internet
            Computer. Transparent, immutable, and governed by principle.
          </p>
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { stat: "₦500M+", label: "Assets Under\nManagement" },
              { stat: "12", label: "Active\nWaqfs" },
              { stat: "100%", label: "Shariah\nCompliant" },
            ].map(({ stat, label }) => (
              <div
                key={stat}
                className="rounded-lg bg-sidebar-primary/10 border border-sidebar-primary/20 p-3"
              >
                <p className="font-display text-lg font-bold text-sidebar-primary">
                  {stat}
                </p>
                <p className="text-xs text-sidebar-accent-foreground/60 whitespace-pre-line leading-tight mt-0.5">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — auth flow */}
      <div className="flex flex-1 flex-col items-center justify-center bg-background px-6 py-12 lg:max-w-lg">
        <div className="w-full max-w-sm">
          {step === "login" && (
            <div className="animate-slide-in">
              <div className="mb-8 text-center">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-1.5 mb-4">
                  <Sparkles className="h-3.5 w-3.5 text-primary" />
                  <span className="text-xs font-semibold text-primary">
                    Secure Login
                  </span>
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                  Welcome Back
                </h2>
                <p className="text-sm text-muted-foreground">
                  Sign in with Internet Identity to access your Waqf dashboard.
                </p>
              </div>

              {loginError &&
                !loginError.toLowerCase().includes("already authenticated") && (
                  <div
                    className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 mb-4 text-sm text-destructive"
                    role="alert"
                    data-ocid="login-error"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span className="flex-1 min-w-0 break-words">
                      {loginError}
                    </span>
                    <button
                      type="button"
                      aria-label="Dismiss error"
                      onClick={clearLoginError}
                      className="shrink-0 hover:opacity-70 transition-opacity"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}

              <Button
                className="w-full h-12 text-base font-semibold"
                onClick={handleLogin}
                disabled={isLoginPending || isInitializing}
                data-ocid="login-btn"
                title={
                  isInitializing
                    ? "Authentication system is initialising, please wait…"
                    : undefined
                }
              >
                {isInitializing ? (
                  <>
                    <LoadingSpinner size="sm" className="mr-2" />
                    Initialising…
                  </>
                ) : isLoginPending ? (
                  <>
                    <LoadingSpinner size="sm" className="mr-2" />
                    Connecting...
                  </>
                ) : (
                  <>
                    <Shield className="mr-2 h-4 w-4" />
                    Sign in with Internet Identity
                  </>
                )}
              </Button>

              <p className="mt-4 text-center text-xs text-muted-foreground">
                Your identity is cryptographically secured on the Internet
                Computer. No passwords. No data leaks.
              </p>
            </div>
          )}

          {(step === "selectRole" || step === "enterName") && (
            <div className="animate-slide-in">
              <div className="mb-6 text-center">
                <h2 className="font-display text-2xl font-bold text-foreground mb-1">
                  {step === "selectRole"
                    ? "Select Your Role"
                    : "Complete Registration"}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {step === "selectRole"
                    ? "Choose the role that best describes how you'll use the platform."
                    : "Enter your display name to finish setting up your account."}
                </p>
              </div>

              {step === "selectRole" && (
                <div className="space-y-3">
                  {ROLE_OPTIONS.map(({ role, label, description, icon }) => (
                    <button
                      type="button"
                      key={role}
                      onClick={() => {
                        setSelectedRole(role);
                        setRegError(null);
                        setStep("enterName");
                      }}
                      className="w-full text-left rounded-xl border-2 p-4 transition-smooth hover:border-primary hover:bg-primary/5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none border-border"
                      data-ocid={`role-${role.toLowerCase()}`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{icon}</span>
                        <div className="min-w-0">
                          <p className="font-semibold text-foreground text-sm">
                            {label}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                            {description}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {step === "enterName" && (
                <Card className="border-border shadow-elevated">
                  <CardContent className="pt-5 pb-5 space-y-4">
                    {regError && (
                      <div
                        className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
                        role="alert"
                        data-ocid="reg-error"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                        <span className="break-words min-w-0 flex-1">
                          {regError}
                        </span>
                        <button
                          type="button"
                          aria-label="Dismiss error"
                          onClick={() => setRegError(null)}
                          className="shrink-0 hover:opacity-70 transition-opacity"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                    <div>
                      <label
                        className="block text-sm font-medium text-foreground mb-1.5"
                        htmlFor="display-name"
                      >
                        Your Display Name
                      </label>
                      <input
                        id="display-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (regError) setRegError(null);
                        }}
                        placeholder="e.g. Ustadh Abdullahi Suleiman"
                        className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                        data-ocid="name-input"
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && name.trim())
                            handleRegister();
                        }}
                      />
                    </div>
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => {
                          setStep("selectRole");
                          setSelectedRole(null);
                          setRegError(null);
                        }}
                      >
                        Back
                      </Button>
                      <Button
                        className="flex-1"
                        disabled={!name.trim() || isRegistering}
                        onClick={handleRegister}
                        data-ocid="register-btn"
                      >
                        {isRegistering ? (
                          <LoadingSpinner size="sm" className="mr-2" />
                        ) : null}
                        {isRegistering ? "Registering..." : "Complete Setup"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
