import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-16 px-6 text-center",
        className,
      )}
      data-ocid="empty-state"
    >
      {Icon && (
        <div className="mb-4 rounded-full bg-primary/10 p-5">
          <Icon className="h-8 w-8 text-primary" strokeWidth={1.5} />
        </div>
      )}
      <h3 className="text-heading text-lg font-semibold text-foreground mb-2">
        {title}
      </h3>
      {description && (
        <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
          {description}
        </p>
      )}
      {action && (
        <Button
          className="mt-6"
          onClick={action.onClick}
          data-ocid="empty-state-cta"
        >
          {action.label}
        </Button>
      )}
    </div>
  );
}
