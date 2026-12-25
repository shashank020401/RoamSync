
import type { Metadata } from "next";

import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Manage your trips and discover your next adventure.",
};

const dashboardSections = [
  "Destination Spotlight",
  "Featured Plan",
  "Smart Trip Planner",
  "Nearby Destinations",
  "Trip Calendar",
  "Location Map",
  "My Schedule",
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <DashboardHeader />

      <section
        aria-label="Dashboard overview"
        className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
      >
        {dashboardSections.map((title) => (
          <article
            key={title}
            className="min-h-48 rounded-card border border-border bg-card p-5"
          >
            <h2 className="font-sans text-lg font-bold text-heading">
              {title}
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Component coming soon.
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
