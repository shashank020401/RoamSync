
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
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
        "flex flex-col items-center justify-center px-6 py-16 text-center",
        className
      )}
    >
      <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-accent">
        <Icon
          className="size-8 text-primary"
          aria-hidden="true"
        />
      </div>

      <h2 className="text-xl font-bold text-heading">
        {title}
      </h2>

      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>

      {action && (
        <div className="mt-6">{action}</div>
      )}
    </div>
  );
}
