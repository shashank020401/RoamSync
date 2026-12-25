
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type Status =
  | "success"
  | "warning"
  | "error"
  | "info"
  | "neutral";

interface StatusBadgeProps {
  status?: Status;
  children: ReactNode;
  className?: string;
}

const variants: Record<Status, string> = {
  success: "bg-success-background text-success",
  warning: "bg-warning-background text-warning",
  error: "bg-error-background text-destructive",
  info: "bg-info-background text-info",
  neutral: "bg-muted text-muted-foreground",
};

export function StatusBadge({
  status = "neutral",
  children,
  className,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold",
        variants[status],
        className
      )}
    >
      <span
        aria-hidden="true"
        className="size-1.5 rounded-full bg-current"
      />

      {children}
    </span>
  );
}
