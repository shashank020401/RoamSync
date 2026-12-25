import {
  ArrowRight,
  Compass,
  CalendarDays,
  Users,
  Wallet,
  CheckCircle2,
  AlertTriangle,
  CircleX,
  Info,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { ThemeSwitcher } from "@/components/shared/theme-switcher";

const features = [
  {
    title: "Discover Destinations",
    description: "Find inspiring places for your next adventure.",
    icon: Compass,
  },
  {
    title: "Plan Itineraries",
    description: "Organize activities into personalized daily plans.",
    icon: CalendarDays,
  },
  {
    title: "Travel Together",
    description: "Collaborate with friends and fellow travelers.",
    icon: Users,
  },
  {
    title: "Manage Budgets",
    description: "Keep track of your travel expenses effortlessly.",
    icon: Wallet,
  },
];

const colors = [
  {
    name: "Primary",
    value: "#4E54C8",
    className: "bg-brand-primary",
  },
  {
    name: "Secondary",
    value: "#8F94FB",
    className: "bg-brand-secondary",
  },
  {
    name: "Accent",
    value: "#F5B942",
    className: "bg-brand-accent",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container-page flex min-h-16 items-center justify-between gap-4">
          <span className="font-display text-2xl font-extrabold text-primary">
            RoamSync
          </span>

          <span className="typography-caption text-muted-foreground">
            Design System v1.0
          </span>
          <div className="fixed right-6 top-6 z-50">
            <ThemeSwitcher />
          </div>
        </div>
      </header>

      {/* Hero Typography */}
      <section className="container-page section-spacing">
        <div className="max-w-3xl space-y-6">
          <span className="inline-flex rounded-full bg-accent px-4 py-2 text-xs font-bold tracking-wider text-accent-foreground">
            SMART COLLABORATIVE TRIP PLANNER
          </span>

          <h1 className="typography-hero text-heading">
            Explore together.
            <span className="block text-primary">Plan smarter.</span>
          </h1>

          <p className="typography-body max-w-xl text-body">
            Discover beautiful destinations, create personalized itineraries,
            manage travel budgets, and plan unforgettable adventures with
            RoamSync.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button className="min-h-11 rounded-button px-6 font-bold">
              Create Trip
              <ArrowRight className="size-4" />
            </Button>

            <Button
              variant="outline"
              className="min-h-11 rounded-button px-6 font-bold"
            >
              <Compass className="size-4" />
              Explore Places
            </Button>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="container-page pb-16">
        <div className="mb-8 space-y-2">
          <h2 className="typography-h2 text-heading">
            Everything you need to travel
          </h2>

          <p className="typography-small text-muted-foreground">
            Reusable card and typography components.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="space-y-4 rounded-card border border-border bg-card p-6 shadow-card transition-shadow hover:shadow-elevated"
              >
                <div className="flex size-12 items-center justify-center rounded-lg bg-accent text-primary">
                  <Icon className="size-6" />
                </div>

                <h3 className="typography-h4 text-heading">{feature.title}</h3>

                <p className="typography-small text-muted-foreground">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Brand Colors */}
      <section className="container-page pb-16">
        <h2 className="typography-h2 mb-6 text-heading">Brand Colors</h2>

        <div
          className="mb-6 min-h-36 rounded-card bg-brand-gradient"
          role="img"
          aria-label="RoamSync brand gradient from indigo to lavender"
        />

        <div className="grid gap-4 sm:grid-cols-3">
          {colors.map((color) => (
            <article
              key={color.name}
              className="overflow-hidden rounded-card border border-border bg-card"
            >
              <div className={`h-28 ${color.className}`} />

              <div className="space-y-1 p-4">
                <p className="font-bold">{color.name}</p>

                <p className="typography-small text-muted-foreground">
                  {color.value}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Typography */}
      <section className="container-page pb-16">
        <h2 className="typography-h2 mb-6 text-heading">Typography</h2>

        <div className="space-y-6 rounded-card border border-border bg-card p-6 md:p-8">
          <p className="typography-hero">Hero Heading</p>

          <p className="typography-h1">Heading One</p>

          <p className="typography-h2">Heading Two</p>

          <p className="typography-h3">Heading Three</p>

          <p className="typography-h4">Heading Four</p>

          <p className="typography-body text-body">
            Body text — Mulish Variable
          </p>

          <p className="typography-small text-muted-foreground">
            Small text — Mulish Variable
          </p>

          <p className="typography-caption text-muted-foreground">
            Caption text — Mulish Variable
          </p>
        </div>
      </section>

      {/* Semantic Colors */}
      <section className="container-page pb-16">
        <h2 className="typography-h2 mb-6 text-heading">Semantic Colors</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-card bg-success-background p-4 text-success">
            <CheckCircle2 className="size-5 shrink-0" />
            <span className="font-semibold">Trip created successfully.</span>
          </div>

          <div className="flex items-center gap-3 rounded-card bg-warning-background p-4 text-warning">
            <AlertTriangle className="size-5 shrink-0" />
            <span className="font-semibold">
              You are approaching your budget limit.
            </span>
          </div>

          <div className="flex items-center gap-3 rounded-card bg-error-background p-4 text-destructive">
            <CircleX className="size-5 shrink-0" />
            <span className="font-semibold">
              Unable to save your itinerary.
            </span>
          </div>

          <div className="flex items-center gap-3 rounded-card bg-info-background p-4 text-info">
            <Info className="size-5 shrink-0" />
            <span className="font-semibold">
              Your trip information is up to date.
            </span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="container-page flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-display text-xl font-extrabold text-primary">
            RoamSync
          </span>

          <p className="typography-caption text-muted-foreground">
            Design System Preview — v1.0
          </p>
        </div>
      </footer>
    </main>
  );
}
