import { u as useAuth, a as useNavigate, r as reactExports, j as jsxRuntimeExports, L as LoadingSpinner, R as Role, b as ue, c as createActor } from "./index-NLdnOD_h.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { C as Card, a as CardContent } from "./card-qKIuzWMM.js";
import { u as useActor, S as Shield, X } from "./x-BokeXKHc.js";
import { S as Sparkles } from "./sparkles-Bbh1cPKa.js";
import { C as CircleAlert } from "./circle-alert-BcOVKzrg.js";
const ROLE_OPTIONS = [
  {
    role: Role.Donor,
    label: "Donor",
    description: "Create and manage your Waqf endowments, track contributions and impact.",
    icon: "🤲"
  },
  {
    role: Role.Admin,
    label: "Administrator",
    description: "Manage causes, govern the platform, and oversee all Waqf activity.",
    icon: "⚖️"
  },
  {
    role: Role.ShariahBoard,
    label: "Shariah Board",
    description: "Review and approve Waqf submissions ensuring full Shariah compliance.",
    icon: "🕌"
  },
  {
    role: Role.Beneficiary,
    label: "Beneficiary",
    description: "View your disbursements and track yield allocations from active Waqfs.",
    icon: "🌿"
  }
];
function getRoleDest(role) {
  if (role === Role.Admin) return "/admin";
  if (role === Role.ShariahBoard) return "/shariah";
  if (role === Role.Beneficiary) return "/beneficiary";
  return "/donor";
}
function LoginPage() {
  const {
    isAuthenticated,
    profile,
    setProfile,
    login,
    isLoading,
    isLoginPending,
    isInitializing,
    loginError,
    clearLoginError
  } = useAuth();
  const { actor, isFetching } = useActor(createActor);
  const navigate = useNavigate();
  const [step, setStep] = reactExports.useState("login");
  const [selectedRole, setSelectedRole] = reactExports.useState(null);
  const [name, setName] = reactExports.useState("");
  const [isRegistering, setIsRegistering] = reactExports.useState(false);
  const [regError, setRegError] = reactExports.useState(null);
  const profileLookupInProgress = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (isAuthenticated && profile) {
      navigate({ to: getRoleDest(profile.role) });
    }
  }, [isAuthenticated, profile, navigate]);
  reactExports.useEffect(() => {
    if (!isAuthenticated || profile || !actor || isFetching || profileLookupInProgress.current) {
      return;
    }
    profileLookupInProgress.current = true;
    actor.getMyProfile().then((p) => {
      if (p) {
        setProfile(p);
      } else {
        setStep("selectRole");
      }
    }).catch((err) => {
      console.error("[LoginPage] getMyProfile error:", err);
      setStep("selectRole");
    }).finally(() => {
      profileLookupInProgress.current = false;
    });
  }, [isAuthenticated, profile, actor, isFetching, setProfile]);
  reactExports.useEffect(() => {
    if (!isAuthenticated) {
      profileLookupInProgress.current = false;
    }
  }, [isAuthenticated]);
  async function handleRegister() {
    if (!selectedRole || !name.trim()) return;
    if (!actor) {
      setRegError(
        "Unable to connect to the backend. Please refresh the page and try again."
      );
      return;
    }
    setIsRegistering(true);
    setRegError(null);
    try {
      const p = await actor.registerUser({
        name: name.trim(),
        role: selectedRole
      });
      setProfile(p);
      ue.success("Welcome to the Programmable Waqf Protocol!");
      navigate({ to: getRoleDest(p.role) });
    } catch (err) {
      console.error("Registration error:", err);
      const message = err instanceof Error ? err.message : typeof err === "string" ? err : "Registration failed. Please try again.";
      const displayMessage = message.length > 200 ? `${message.slice(0, 200)}…` : message;
      setRegError(displayMessage);
      ue.error("Registration failed.");
    } finally {
      setIsRegistering(false);
    }
  }
  function handleLogin() {
    clearLoginError();
    login();
  }
  const showLoader = isLoading || isAuthenticated && !profile && (step === "login" || isFetching);
  if (showLoader) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      LoadingSpinner,
      {
        size: "lg",
        label: isLoading ? "Initialising..." : "Restoring session..."
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col lg:flex-row", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative flex-1 flex flex-col items-center justify-center overflow-hidden bg-sidebar p-8 lg:p-12",
        style: {
          backgroundImage: "url('/assets/generated/waqf-hero-pattern.dim_1200x600.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-sidebar/80" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-sm text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-16 w-16 items-center justify-center rounded-2xl bg-sidebar-primary/20 border-2 border-sidebar-primary/40 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-9 w-9 text-sidebar-primary" }) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-sidebar-foreground leading-tight mb-3", children: "Programmable Waqf Protocol" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sidebar-accent-foreground/80 leading-relaxed mb-8 text-sm", children: "A Shariah-compliant digital endowment platform built on the Internet Computer. Transparent, immutable, and governed by principle." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4 text-center", children: [
              { stat: "₦500M+", label: "Assets Under\nManagement" },
              { stat: "12", label: "Active\nWaqfs" },
              { stat: "100%", label: "Shariah\nCompliant" }
            ].map(({ stat, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "rounded-lg bg-sidebar-primary/10 border border-sidebar-primary/20 p-3",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg font-bold text-sidebar-primary", children: stat }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-sidebar-accent-foreground/60 whitespace-pre-line leading-tight mt-0.5", children: label })
                ]
              },
              stat
            )) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-1 flex-col items-center justify-center bg-background px-6 py-12 lg:max-w-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-sm", children: [
      step === "login" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animate-slide-in", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-1.5 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-3.5 w-3.5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-primary", children: "Secure Login" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "Welcome Back" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Sign in with Internet Identity to access your Waqf dashboard." })
        ] }),
        loginError && !loginError.toLowerCase().includes("already authenticated") && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 mb-4 text-sm text-destructive",
            role: "alert",
            "data-ocid": "login-error",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-4 w-4 shrink-0 mt-0.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 min-w-0 break-words", children: loginError }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "aria-label": "Dismiss error",
                  onClick: clearLoginError,
                  className: "shrink-0 hover:opacity-70 transition-opacity",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            className: "w-full h-12 text-base font-semibold",
            onClick: handleLogin,
            disabled: isLoginPending || isInitializing,
            "data-ocid": "login-btn",
            title: isInitializing ? "Authentication system is initialising, please wait…" : void 0,
            children: isInitializing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "sm", className: "mr-2" }),
              "Initialising…"
            ] }) : isLoginPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "sm", className: "mr-2" }),
              "Connecting..."
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "mr-2 h-4 w-4" }),
              "Sign in with Internet Identity"
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-center text-xs text-muted-foreground", children: "Your identity is cryptographically secured on the Internet Computer. No passwords. No data leaks." })
      ] }),
      (step === "selectRole" || step === "enterName") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animate-slide-in", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-1", children: step === "selectRole" ? "Select Your Role" : "Complete Registration" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: step === "selectRole" ? "Choose the role that best describes how you'll use the platform." : "Enter your display name to finish setting up your account." })
        ] }),
        step === "selectRole" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ROLE_OPTIONS.map(({ role, label, description, icon }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => {
              setSelectedRole(role);
              setRegError(null);
              setStep("enterName");
            },
            className: "w-full text-left rounded-xl border-2 p-4 transition-smooth hover:border-primary hover:bg-primary/5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none border-border",
            "data-ocid": `role-${role.toLowerCase()}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-relaxed", children: description })
              ] })
            ] })
          },
          role
        )) }),
        step === "enterName" && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-5 pb-5 space-y-4", children: [
          regError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive",
              role: "alert",
              "data-ocid": "reg-error",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-4 w-4 shrink-0 mt-0.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "break-words min-w-0 flex-1", children: regError }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": "Dismiss error",
                    onClick: () => setRegError(null),
                    className: "shrink-0 hover:opacity-70 transition-opacity",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                className: "block text-sm font-medium text-foreground mb-1.5",
                htmlFor: "display-name",
                children: "Your Display Name"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "display-name",
                type: "text",
                value: name,
                onChange: (e) => {
                  setName(e.target.value);
                  if (regError) setRegError(null);
                },
                placeholder: "e.g. Ustadh Abdullahi Suleiman",
                className: "w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
                "data-ocid": "name-input",
                onKeyDown: (e) => {
                  if (e.key === "Enter" && name.trim())
                    handleRegister();
                }
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                className: "flex-1",
                onClick: () => {
                  setStep("selectRole");
                  setSelectedRole(null);
                  setRegError(null);
                },
                children: "Back"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                className: "flex-1",
                disabled: !name.trim() || isRegistering,
                onClick: handleRegister,
                "data-ocid": "register-btn",
                children: [
                  isRegistering ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "sm", className: "mr-2" }) : null,
                  isRegistering ? "Registering..." : "Complete Setup"
                ]
              }
            )
          ] })
        ] }) })
      ] })
    ] }) })
  ] });
}
export {
  LoginPage as default
};
