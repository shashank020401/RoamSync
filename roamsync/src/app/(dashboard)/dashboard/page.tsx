
import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { ThemeSwitcher } from "@/components/shared/theme-switcher";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Manage your trips and discover your next adventure.",
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Hi, Atlas Monroe"
        description="Welcome back and explore the world."
        actions={<ThemeSwitcher />}
      />

      <section
        aria-label="Dashboard overview"
        className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
      >
        {[
          "Destination Spotlight",
          "Featured Plan",
          "Smart Trip Planner",
          "Nearby Destinations",
          "Trip Calendar",
          "Location Map",
          "My Schedule",
        ].map((title) => (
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
