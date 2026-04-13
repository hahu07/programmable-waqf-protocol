import { Navigate } from "@tanstack/react-router";
import { useAuth } from "../contexts/AuthContext";
import type { Role } from "../types";
import { PageLoader } from "./LoadingSpinner";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: Role;
}

export function ProtectedRoute({
  children,
  requiredRole,
}: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, profile } = useAuth();

  if (isLoading) {
    return <PageLoader label="Authenticating..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (requiredRole && profile?.role !== requiredRole) {
    // User is authenticated but has wrong role — redirect to their own dashboard
    if (profile?.role) {
      const roleRoutes: Record<string, string> = {
        Donor: "/donor",
        Admin: "/admin",
        ShariahBoard: "/shariah",
        Beneficiary: "/beneficiary",
      };
      const dest = roleRoutes[profile.role] ?? "/login";
      return <Navigate to={dest} />;
    }
    return <Navigate to="/login" />;
  }

  return <>{children}</>;
}
