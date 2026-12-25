
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface DashboardPlaceholderProps {
  title: string;
  description: string;
  icon: LucideIcon;
  variant?: "default" | "spotlight";
  className?: string;
}

export function DashboardPlaceholder({
  title,
  description,
  icon: Icon,
  variant = "default",
  className,
}: DashboardPlaceholderProps) {
  const isSpotlight = variant === "spotlight";

  return (
    <article
      className={cn(
        "relative flex h-full min-w-0 flex-col",
        "items-center justify-center overflow-hidden",
        "rounded-card p-6 text-center",
        isSpotlight
          ? "bg-brand-gradient text-[#171A2E]"
          : "border border-border bg-card text-heading",
        className
      )}
    >
      <div
        className={cn(
          "mb-4 flex size-14 items-center justify-center",
          "rounded-2xl",
          isSpotlight
            ? "bg-[#171A2E] text-white"
            : "bg-accent text-primary"
        )}
      >
        <Icon
          className="size-7"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </div>

      <h2
        className={cn(
          "font-sans text-lg font-extrabold",
          isSpotlight
            ? "rounded-lg bg-[#171A2E] px-3 py-1 text-white"
            : "text-heading"
        )}
      >
        {title}
      </h2>

      <p
        className={cn(
          "mt-2 max-w-60 text-sm leading-relaxed",
          isSpotlight
            ? "rounded-lg bg-[#171A2E] px-3 py-2 text-white"
            : "text-muted-foreground"
        )}
      >
        {description}
      </p>

      <span
        className={cn(
          "mt-4 rounded-full px-3 py-1",
          "text-xs font-semibold",
          isSpotlight
            ? "bg-[#171A2E] text-white"
            : "bg-muted text-muted-foreground"
        )}
      >
        Coming soon
      </span>
    </article>
  );
}
