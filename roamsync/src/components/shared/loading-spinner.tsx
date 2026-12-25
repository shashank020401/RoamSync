
import { LoaderCircle } from "lucide-react";

import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}

const sizes = {
  sm: "size-4",
  md: "size-6",
  lg: "size-10",
};

export function LoadingSpinner({
  size = "md",
  label = "Loading...",
  className,
}: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      className={cn(
        "inline-flex items-center justify-center gap-2",
        className
      )}
    >
      <LoaderCircle
        aria-hidden="true"
        className={cn(
          "animate-spin text-primary motion-reduce:animate-none",
          sizes[size]
        )}
      />

      <span className="sr-only">{label}</span>
    </div>
  );
}
