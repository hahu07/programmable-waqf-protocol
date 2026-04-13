import { InternetIdentityProvider } from "@caffeineai/core-infrastructure";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

BigInt.prototype.toJSON = function () {
  return this.toString();
};

declare global {
  interface BigInt {
    toJSON(): string;
  }
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class ErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(err: unknown): ErrorBoundaryState {
    const message =
      err instanceof Error ? err.message : "An unexpected error occurred.";
    return { hasError: true, message };
  }

  componentDidCatch(err: unknown, info: ErrorInfo) {
    console.error("[ErrorBoundary] Caught error:", err, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
            fontFamily: "sans-serif",
            textAlign: "center",
          }}
        >
          <h1 style={{ fontSize: "1.5rem", marginBottom: "0.75rem" }}>
            Unable to load the application
          </h1>
          <p style={{ color: "#666", marginBottom: "1.5rem", maxWidth: 480 }}>
            The authentication service failed to initialise. Please refresh the
            page. If the problem persists, contact support.
          </p>
          {this.state.message && (
            <pre
              style={{
                background: "#f5f5f5",
                padding: "0.75rem 1rem",
                borderRadius: 8,
                fontSize: "0.8rem",
                color: "#c00",
                maxWidth: 560,
                overflowX: "auto",
                marginBottom: "1.5rem",
              }}
            >
              {this.state.message}
            </pre>
          )}
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              padding: "0.6rem 1.4rem",
              borderRadius: 8,
              border: "none",
              background: "#16a34a",
              color: "#fff",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Refresh page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const queryClient = new QueryClient();

// Stable createOptions object — defined outside render to prevent the
// InternetIdentityProvider from re-initialising on every render cycle.
// Idle handling is disabled so the app never auto-reloads on expiry.
const iiCreateOptions = {
  idleOptions: {
    disableDefaultIdleCallback: true,
    disableIdle: true,
  },
};

ReactDOM.createRoot(document.getElementById("root")!).render(
  <ErrorBoundary>
    <InternetIdentityProvider createOptions={iiCreateOptions}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </InternetIdentityProvider>
  </ErrorBoundary>,
);
