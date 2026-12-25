
import { DestinationSearch } from "@/components/shared/destination-search";
import { ThemeSwitcher } from "@/components/shared/theme-switcher";
import { UserMenu } from "@/components/shared/user-menu";

import { mockUser } from "@/features/dashboard/data/dashboard.mock";

export function DashboardHeader() {
  return (
    <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      {/* Greeting and account controls */}
      <div className="flex min-w-0 items-center justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <h1 className="font-sans text-xl font-extrabold tracking-tight text-heading sm:text-2xl xl:text-[28px]">
            Hi, {mockUser.name}
          </h1>

          <p className="text-sm text-muted-foreground">
            Welcome back and explore the world.
          </p>
        </div>

        {/* Mobile account controls */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <ThemeSwitcher />
          <UserMenu user={mockUser} />
        </div>
      </div>

      {/* Destination search */}
      <DestinationSearch className="lg:max-w-xs xl:max-w-sm" />

      {/* Desktop account controls */}
      <div className="hidden shrink-0 items-center gap-4 lg:flex">
        <ThemeSwitcher />
        <UserMenu user={mockUser} />
      </div>
    </header>
  );
}
