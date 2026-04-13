import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Toaster } from "sonner";
import { PageLoader } from "./components/LoadingSpinner";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AuthProvider } from "./contexts/AuthContext";
import { Role } from "./types";

// Lazy-loaded pages
const LoginPage = lazy(() => import("./pages/LoginPage"));
const DonorDashboard = lazy(() => import("./pages/donor/DashboardPage"));
const DonorWaqfsPage = lazy(() => import("./pages/donor/WaqfsPage"));
const DonorContributionsPage = lazy(
  () => import("./pages/donor/ContributionsPage"),
);
const DonorCreateWaqfPage = lazy(() => import("./pages/donor/CreateWaqfPage"));
const DonorSuccessionPage = lazy(() => import("./pages/donor/SuccessionPage"));
const DonorYieldPage = lazy(() => import("./pages/donor/YieldPage"));
const DonorForecastPage = lazy(() => import("./pages/donor/ForecastPage"));
const AdminDashboard = lazy(() => import("./pages/admin/DashboardPage"));
const AdminCausesPage = lazy(() => import("./pages/admin/CausesPage"));
const AdminWaqfsPage = lazy(() => import("./pages/admin/WaqfsPage"));
const AdminGovernancePage = lazy(() => import("./pages/admin/GovernancePage"));
const AdminAuditPage = lazy(() => import("./pages/admin/AuditPage"));
const AdminInvestmentPage = lazy(() => import("./pages/admin/InvestmentPage"));
const AdminForecastPage = lazy(() => import("./pages/admin/ForecastAdminPage"));
const AdminClaimsReviewPage = lazy(
  () => import("./pages/admin/ClaimsReviewPage"),
);
const AdminAppealsReviewPage = lazy(
  () => import("./pages/admin/AppealsReviewPage"),
);
const AdminPaymentsPage = lazy(() => import("./pages/admin/PaymentsPage"));
const ShariahDashboard = lazy(() => import("./pages/shariah/DashboardPage"));
const ShariahPendingPage = lazy(() => import("./pages/shariah/PendingPage"));
const ShariahClaimsReviewPage = lazy(
  () => import("./pages/shariah/ClaimsReviewPage"),
);
const ShariahAppealsReviewPage = lazy(
  () => import("./pages/shariah/AppealsReviewPage"),
);
const ShariahAuditPage = lazy(() => import("./pages/shariah/AuditPage"));
const ShariahHistoryPage = lazy(() => import("./pages/shariah/HistoryPage"));
const BeneficiaryDashboard = lazy(
  () => import("./pages/beneficiary/DashboardPage"),
);
const BeneficiaryDisbursementsPage = lazy(
  () => import("./pages/beneficiary/DisbursementsPage"),
);
const BeneficiaryAppealsPage = lazy(
  () => import("./pages/beneficiary/AppealsPage"),
);
const BeneficiaryClaimsPage = lazy(
  () => import("./pages/beneficiary/ClaimsPage"),
);

// Dispute pages (placeholders — full implementation in page tasks)
const DonorDisputesPage = lazy(() => import("./pages/donor/DisputesPage"));
const AdminDisputesReviewPage = lazy(
  () => import("./pages/admin/DisputesReviewPage"),
);
const ShariahDisputesReviewPage = lazy(
  () => import("./pages/shariah/DisputesReviewPage"),
);

// Root route renders the app shell
const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster richColors position="top-right" />
    </>
  ),
});

// Login / index
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <LoginPage />
    </Suspense>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <LoginPage />
    </Suspense>
  ),
});

// Donor routes
const donorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/donor",
  component: () => (
    <ProtectedRoute requiredRole={Role.Donor}>
      <Suspense fallback={<PageLoader />}>
        <DonorDashboard />
      </Suspense>
    </ProtectedRoute>
  ),
});

const donorWaqfsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/donor/waqfs",
  component: () => (
    <ProtectedRoute requiredRole={Role.Donor}>
      <Suspense fallback={<PageLoader />}>
        <DonorWaqfsPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const donorContributionsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/donor/contributions",
  component: () => (
    <ProtectedRoute requiredRole={Role.Donor}>
      <Suspense fallback={<PageLoader />}>
        <DonorContributionsPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const donorCreateWaqfRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/donor/waqfs/create",
  component: () => (
    <ProtectedRoute requiredRole={Role.Donor}>
      <Suspense fallback={<PageLoader />}>
        <DonorCreateWaqfPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const donorSuccessionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/donor/waqfs/$waqfId/succession",
  component: () => (
    <ProtectedRoute requiredRole={Role.Donor}>
      <Suspense fallback={<PageLoader />}>
        <DonorSuccessionPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const donorYieldRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/donor/yield",
  component: () => (
    <ProtectedRoute requiredRole={Role.Donor}>
      <Suspense fallback={<PageLoader />}>
        <DonorYieldPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const donorForecastRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/donor/forecast",
  component: () => (
    <ProtectedRoute requiredRole={Role.Donor}>
      <Suspense fallback={<PageLoader />}>
        <DonorForecastPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

// Admin routes
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => (
    <ProtectedRoute requiredRole={Role.Admin}>
      <Suspense fallback={<PageLoader />}>
        <AdminDashboard />
      </Suspense>
    </ProtectedRoute>
  ),
});

const adminCausesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/causes",
  component: () => (
    <ProtectedRoute requiredRole={Role.Admin}>
      <Suspense fallback={<PageLoader />}>
        <AdminCausesPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const adminWaqfsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/waqfs",
  component: () => (
    <ProtectedRoute requiredRole={Role.Admin}>
      <Suspense fallback={<PageLoader />}>
        <AdminWaqfsPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const adminGovernanceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/governance",
  component: () => (
    <ProtectedRoute requiredRole={Role.Admin}>
      <Suspense fallback={<PageLoader />}>
        <AdminGovernancePage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const adminAuditRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/audit",
  component: () => (
    <ProtectedRoute requiredRole={Role.Admin}>
      <Suspense fallback={<PageLoader />}>
        <AdminAuditPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const adminInvestmentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/investment",
  component: () => (
    <ProtectedRoute requiredRole={Role.Admin}>
      <Suspense fallback={<PageLoader />}>
        <AdminInvestmentPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const adminForecastRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/forecast",
  component: () => (
    <ProtectedRoute requiredRole={Role.Admin}>
      <Suspense fallback={<PageLoader />}>
        <AdminForecastPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const adminClaimsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/claims",
  component: () => (
    <ProtectedRoute requiredRole={Role.Admin}>
      <Suspense fallback={<PageLoader />}>
        <AdminClaimsReviewPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const adminAppealsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/appeals",
  component: () => (
    <ProtectedRoute requiredRole={Role.Admin}>
      <Suspense fallback={<PageLoader />}>
        <AdminAppealsReviewPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const adminPaymentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/payments",
  component: () => (
    <ProtectedRoute requiredRole={Role.Admin}>
      <Suspense fallback={<PageLoader />}>
        <AdminPaymentsPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

// Shariah routes
const shariahRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shariah",
  component: () => (
    <ProtectedRoute requiredRole={Role.ShariahBoard}>
      <Suspense fallback={<PageLoader />}>
        <ShariahDashboard />
      </Suspense>
    </ProtectedRoute>
  ),
});

const shariahPendingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shariah/pending",
  component: () => (
    <ProtectedRoute requiredRole={Role.ShariahBoard}>
      <Suspense fallback={<PageLoader />}>
        <ShariahPendingPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const shariahClaimsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shariah/claims",
  component: () => (
    <ProtectedRoute requiredRole={Role.ShariahBoard}>
      <Suspense fallback={<PageLoader />}>
        <ShariahClaimsReviewPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const shariahAppealsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shariah/appeals",
  component: () => (
    <ProtectedRoute requiredRole={Role.ShariahBoard}>
      <Suspense fallback={<PageLoader />}>
        <ShariahAppealsReviewPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const shariahAuditRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shariah/audit",
  component: () => (
    <ProtectedRoute requiredRole={Role.ShariahBoard}>
      <Suspense fallback={<PageLoader />}>
        <ShariahAuditPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const shariahHistoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shariah/history",
  component: () => (
    <ProtectedRoute requiredRole={Role.ShariahBoard}>
      <Suspense fallback={<PageLoader />}>
        <ShariahHistoryPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

// Beneficiary routes
const beneficiaryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/beneficiary",
  component: () => (
    <ProtectedRoute requiredRole={Role.Beneficiary}>
      <Suspense fallback={<PageLoader />}>
        <BeneficiaryDashboard />
      </Suspense>
    </ProtectedRoute>
  ),
});

const beneficiaryDisbursementsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/beneficiary/disbursements",
  component: () => (
    <ProtectedRoute requiredRole={Role.Beneficiary}>
      <Suspense fallback={<PageLoader />}>
        <BeneficiaryDisbursementsPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const beneficiaryAppealsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/beneficiary/appeals",
  component: () => (
    <ProtectedRoute requiredRole={Role.Beneficiary}>
      <Suspense fallback={<PageLoader />}>
        <BeneficiaryAppealsPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const beneficiaryClaimsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/beneficiary/claims",
  component: () => (
    <ProtectedRoute requiredRole={Role.Beneficiary}>
      <Suspense fallback={<PageLoader />}>
        <BeneficiaryClaimsPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

// Dispute routes
const donorDisputesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/donor/disputes",
  component: () => (
    <ProtectedRoute requiredRole={Role.Donor}>
      <Suspense fallback={<PageLoader />}>
        <DonorDisputesPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const adminDisputesReviewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/disputes-review",
  component: () => (
    <ProtectedRoute requiredRole={Role.Admin}>
      <Suspense fallback={<PageLoader />}>
        <AdminDisputesReviewPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const shariahDisputesReviewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shariah/disputes-review",
  component: () => (
    <ProtectedRoute requiredRole={Role.ShariahBoard}>
      <Suspense fallback={<PageLoader />}>
        <ShariahDisputesReviewPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  donorRoute,
  donorWaqfsRoute,
  donorContributionsRoute,
  donorCreateWaqfRoute,
  donorSuccessionRoute,
  donorYieldRoute,
  donorForecastRoute,
  donorDisputesRoute,
  adminRoute,
  adminCausesRoute,
  adminWaqfsRoute,
  adminGovernanceRoute,
  adminAuditRoute,
  adminInvestmentRoute,
  adminForecastRoute,
  adminClaimsRoute,
  adminAppealsRoute,
  adminDisputesReviewRoute,
  adminPaymentsRoute,
  shariahRoute,
  shariahPendingRoute,
  shariahClaimsRoute,
  shariahAppealsRoute,
  shariahAuditRoute,
  shariahHistoryRoute,
  shariahDisputesReviewRoute,
  beneficiaryRoute,
  beneficiaryDisbursementsRoute,
  beneficiaryAppealsRoute,
  beneficiaryClaimsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
