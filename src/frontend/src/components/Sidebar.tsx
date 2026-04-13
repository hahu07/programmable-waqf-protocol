import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  AlertTriangle,
  BookOpen,
  Building2,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  CreditCard,
  FileText,
  LayoutDashboard,
  LineChart,
  LogOut,
  Scale,
  ScrollText,
  Shield,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { Role } from "../types";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

const DONOR_NAV: NavItem[] = [
  { label: "Dashboard", href: "/donor", icon: LayoutDashboard },
  { label: "My Waqfs", href: "/donor/waqfs", icon: Building2 },
  { label: "Contributions", href: "/donor/contributions", icon: FileText },
  { label: "Yield Tracking", href: "/donor/yield", icon: TrendingUp },
  { label: "Yield Forecast", href: "/donor/forecast", icon: LineChart },
  { label: "Disputes", href: "/donor/disputes", icon: Scale },
];

const ADMIN_NAV: NavItem[] = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Causes", href: "/admin/causes", icon: BookOpen },
  { label: "All Waqfs", href: "/admin/waqfs", icon: Building2 },
  { label: "Payment Approvals", href: "/admin/payments", icon: CreditCard },
  { label: "Governance", href: "/admin/governance", icon: Scale },
  { label: "Claims Review", href: "/admin/claims", icon: ClipboardList },
  { label: "Appeals Review", href: "/admin/appeals", icon: ClipboardCheck },
  {
    label: "Disputes Review",
    href: "/admin/disputes-review",
    icon: AlertTriangle,
  },
  { label: "Investment", href: "/admin/investment", icon: TrendingUp },
  { label: "Yield Forecasting", href: "/admin/forecast", icon: LineChart },
  { label: "Audit Log", href: "/admin/audit", icon: ScrollText },
];

const SHARIAH_NAV: NavItem[] = [
  { label: "Dashboard", href: "/shariah", icon: LayoutDashboard },
  { label: "Pending Reviews", href: "/shariah/pending", icon: ClipboardCheck },
  { label: "Claims Review", href: "/shariah/claims", icon: ClipboardList },
  { label: "Appeals Review", href: "/shariah/appeals", icon: ShieldCheck },
  {
    label: "Disputes Review",
    href: "/shariah/disputes-review",
    icon: AlertTriangle,
  },
  { label: "Approval History", href: "/shariah/history", icon: FileText },
  { label: "Audit Trail", href: "/shariah/audit", icon: ScrollText },
];

const BENEFICIARY_NAV: NavItem[] = [
  { label: "Dashboard", href: "/beneficiary", icon: LayoutDashboard },
  { label: "Disbursements", href: "/beneficiary/disbursements", icon: Wallet },
  { label: "My Claims", href: "/beneficiary/claims", icon: ShieldCheck },
  { label: "Appeals", href: "/beneficiary/appeals", icon: Scale },
];

// Root paths for exact match detection per role
const ROLE_ROOT_PATHS = ["/donor", "/admin", "/shariah", "/beneficiary"];

function getNavItems(role: Role | undefined): NavItem[] {
  switch (role) {
    case Role.Donor:
      return DONOR_NAV;
    case Role.Admin:
      return ADMIN_NAV;
    case Role.ShariahBoard:
      return SHARIAH_NAV;
    case Role.Beneficiary:
      return BENEFICIARY_NAV;
    default:
      return [];
  }
}

function getRoleLabel(role: Role): string {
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

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const { profile, logout } = useAuth();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const navItems = getNavItems(profile?.role);
  const roleLabel = profile ? getRoleLabel(profile.role) : "";

  return (
    <aside
      className={cn(
        "flex flex-col h-full bg-sidebar text-sidebar-foreground",
        className,
      )}
      data-ocid="sidebar"
    >
      {/* Brand header */}
      <div className="px-5 py-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3 mb-1">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-primary/20 border border-sidebar-primary/30">
            <Shield className="h-5 w-5 text-sidebar-primary" />
          </div>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-sidebar-foreground leading-tight truncate">
              Waqf Protocol
            </p>
            <p className="text-xs text-sidebar-accent-foreground/60 truncate">
              Shariah-Compliant
            </p>
          </div>
        </div>
      </div>

      {/* Role badge */}
      {profile && (
        <div className="px-5 py-4 border-b border-sidebar-border">
          <div className="rounded-lg bg-sidebar-accent px-3 py-2.5">
            <p className="text-xs text-sidebar-accent-foreground/60 mb-0.5 font-medium uppercase tracking-wider">
              Signed in as
            </p>
            <p className="text-sm font-semibold text-sidebar-foreground truncate">
              {profile.name}
            </p>
            <p className="text-xs text-sidebar-primary font-medium mt-0.5">
              {roleLabel}
            </p>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav
        className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto"
        data-ocid="sidebar-nav"
      >
        {navItems.map((item) => {
          const isExactRoot = ROLE_ROOT_PATHS.includes(item.href);
          const isActive = isExactRoot
            ? item.href === currentPath
            : currentPath === item.href ||
              currentPath.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth group",
                isActive
                  ? "bg-sidebar-primary/15 text-sidebar-primary border border-sidebar-primary/20"
                  : "text-sidebar-accent-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground",
              )}
              data-ocid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <Icon
                className={cn(
                  "h-4 w-4 flex-shrink-0 transition-colors",
                  isActive
                    ? "text-sidebar-primary"
                    : "text-sidebar-accent-foreground/60 group-hover:text-sidebar-foreground",
                )}
              />
              <span className="flex-1 min-w-0 truncate">{item.label}</span>
              {isActive && (
                <ChevronRight className="h-3 w-3 text-sidebar-primary/60 flex-shrink-0" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer / Logout */}
      <div className="px-3 pb-4 border-t border-sidebar-border pt-3">
        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-accent-foreground hover:bg-sidebar-accent hover:text-destructive transition-smooth"
          data-ocid="sidebar-logout"
        >
          <LogOut className="h-4 w-4 flex-shrink-0" />
          <span>Sign Out</span>
        </button>
        <p className="mt-3 text-center text-xs text-sidebar-accent-foreground/40">
          © {new Date().getFullYear()} Built with{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-sidebar-primary transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </aside>
  );
}
