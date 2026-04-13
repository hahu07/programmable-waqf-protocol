import { cn } from "@/lib/utils";
import { Bell, Menu, X } from "lucide-react";
import { useState } from "react";
import { Sidebar } from "./Sidebar";

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  className?: string;
}

export function Layout({
  children,
  title,
  subtitle,
  actions,
  className,
}: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleOverlayKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
      setSidebarOpen(false);
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          role="button"
          tabIndex={0}
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-foreground/40 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
          onKeyDown={handleOverlayKeyDown}
        />
      )}

      {/* Sidebar — desktop fixed, mobile drawer */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transform transition-smooth lg:static lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <Sidebar className="h-full w-full" />
      </div>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden min-w-0">
        {/* Top header */}
        <header className="flex h-16 items-center gap-4 border-b border-border bg-card px-4 lg:px-6 shadow-subtle flex-shrink-0">
          <button
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth lg:hidden"
            aria-label="Toggle sidebar"
            data-ocid="sidebar-toggle"
          >
            {sidebarOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

          <div className="flex-1 min-w-0">
            {title && (
              <h1 className="text-heading text-lg font-bold truncate">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-xs text-muted-foreground truncate">
                {subtitle}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            {actions}
            <button
              type="button"
              className="rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth relative"
              aria-label="Notifications"
              data-ocid="notifications-btn"
            >
              <Bell className="h-5 w-5" />
            </button>
          </div>
        </header>

        {/* Geometric accent bar */}
        <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary/40 flex-shrink-0" />

        {/* Page content */}
        <main
          className={cn("flex-1 overflow-y-auto bg-background", className)}
          data-ocid="main-content"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
