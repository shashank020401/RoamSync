
import type { Metadata } from "next";

import {
  CalendarDays,
  Compass,
  Map,
  MapPin,
  Sparkles,
  Luggage,
  CalendarClock,
} from "lucide-react";

import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";
import { DashboardGrid } from "@/features/dashboard/components/dashboard-grid";
import { DashboardPlaceholder } from "@/features/dashboard/components/dashboard-placeholder";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Manage your trips and discover your next adventure.",
};

export default function DashboardPage() {
  return (
    <div className="mx-auto w-full max-w-480 space-y-6">
      <DashboardHeader />

      <DashboardGrid
        spotlight={
          <DashboardPlaceholder
            title="Destination Spotlight"
            description="Discover extraordinary places and start your next adventure."
            icon={Compass}
            variant="spotlight"
          />
        }
        featuredPlan={
          <DashboardPlaceholder
            title="Featured Plan"
            description="Explore handpicked travel itineraries."
            icon={Luggage}
          />
        }
        smartPlanner={
          <DashboardPlaceholder
            title="Smart Trip Planner"
            description="Plan your perfect trip with intelligent recommendations."
            icon={Sparkles}
          />
        }
        nearbyDestinations={
          <DashboardPlaceholder
            title="Nearby Destinations"
            description="Discover exciting places around you."
            icon={MapPin}
          />
        }
        calendar={
          <DashboardPlaceholder
            title="Trip Calendar"
            description="Keep track of your upcoming adventures."
            icon={CalendarDays}
          />
        }
        locationMap={
          <DashboardPlaceholder
            title="Location Map"
            description="Explore destinations on an interactive map."
            icon={Map}
          />
        }
        schedule={
          <DashboardPlaceholder
            title="My Schedule"
            description="Manage your upcoming trips and activities."
            icon={CalendarClock}
          />
        }
      />
    </div>
  );
}
