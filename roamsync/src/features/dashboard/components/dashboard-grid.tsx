
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface DashboardGridProps {
  spotlight: ReactNode;
  featuredPlan: ReactNode;
  smartPlanner: ReactNode;
  nearbyDestinations: ReactNode;
  calendar: ReactNode;
  locationMap: ReactNode;
  schedule: ReactNode;
  className?: string;
}

export function DashboardGrid({
  spotlight,
  featuredPlan,
  smartPlanner,
  nearbyDestinations,
  calendar,
  locationMap,
  schedule,
  className,
}: DashboardGridProps) {
  return (
    <section
      aria-label="Dashboard overview"
      className={cn(
        "grid min-w-0 grid-cols-1 gap-6",
        "md:grid-cols-12",
        "xl:grid-cols-18",
        "xl:grid-rows-[repeat(3,minmax(280px,auto))]",
        className
      )}
    >
      {/* Destination Spotlight */}
      <div
        className={cn(
          "min-h-80 min-w-0",
          "md:col-span-12",
          "xl:col-span-6 xl:col-start-1",
          "xl:row-span-3 xl:row-start-1"
        )}
      >
        {spotlight}
      </div>

      {/* Featured Plan */}
      <div
        className={cn(
          "min-h-70 min-w-0",
          "md:col-span-8",
          "xl:col-span-8 xl:col-start-7 xl:row-start-1"
        )}
      >
        {featuredPlan}
      </div>

      {/* Smart Trip Planner */}
      <div
        className={cn(
          "min-h-70 min-w-0",
          "md:col-span-4",
          "xl:col-span-4 xl:col-start-15 xl:row-start-1"
        )}
      >
        {smartPlanner}
      </div>

      {/* Nearby Destinations */}
      <div
        className={cn(
          "min-h-70 min-w-0",
          "md:col-span-7",
          "xl:col-span-7 xl:col-start-7 xl:row-start-2"
        )}
      >
        {nearbyDestinations}
      </div>

      {/* Trip Calendar */}
      <div
        className={cn(
          "min-h-70 min-w-0",
          "md:col-span-5",
          "xl:col-span-5 xl:col-start-14 xl:row-start-2"
        )}
      >
        {calendar}
      </div>

      {/* Location Map */}
      <div
        className={cn(
          "min-h-70 min-w-0",
          "md:col-span-5",
          "xl:col-span-5 xl:col-start-7 xl:row-start-3"
        )}
      >
        {locationMap}
      </div>

      {/* My Schedule */}
      <div
        className={cn(
          "min-h-70 min-w-0",
          "md:col-span-7",
          "xl:col-span-7 xl:col-start-12 xl:row-start-3"
        )}
      >
        {schedule}
      </div>
    </section>
  );
}
