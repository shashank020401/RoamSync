
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut } from "lucide-react";
import { toast } from "sonner";

import {
  mainNavigation,
  secondaryNavigation,
  type NavigationItem,
} from "@/constants/navigation";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { cn } from "@/lib/utils";

function SidebarItem({ item }: { item: NavigationItem }) {
  const pathname = usePathname();

  const isActive =
    pathname === item.href ||
    pathname.startsWith(`${item.href}/`);

  const Icon = item.icon;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          href={item.href}
          aria-label={item.title}
          aria-current={isActive ? "page" : undefined}
          className={cn(
            "flex size-11 items-center justify-center rounded-xl",
            "transition-colors duration-200",
            "focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-sidebar-ring focus-visible:ring-offset-2",
            "focus-visible:ring-offset-sidebar",
            isActive
              ? "bg-sidebar-primary text-sidebar-primary-foreground"
              : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          )}
        >
          <Icon
            className="size-5"
            strokeWidth={2}
            aria-hidden="true"
          />
        </Link>
      </TooltipTrigger>

      <TooltipContent side="right" sideOffset={12}>
        {item.title}
      </TooltipContent>
    </Tooltip>
  );
}

export function AppSidebar() {
  return (
    <TooltipProvider delayDuration={200}>
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40",
          "hidden w-20 flex-col items-center",
          "border-r border-sidebar-border bg-sidebar",
          "px-3 py-6 md:flex"
        )}
        aria-label="Application sidebar"
      >
        {/* Brand Logo */}
        <Link
          href="/dashboard"
          aria-label="RoamSync dashboard"
          className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-sidebar-accent"
        >
          <Image
            src="/icon.png"
            alt=""
            width={28}
            height={28}
            className="size-7 object-contain"
          />
        </Link>

        {/* Main Navigation */}
        <nav
          aria-label="Main navigation"
          className="mt-8 flex min-h-0 flex-1 flex-col items-center gap-4 overflow-y-auto px-1 py-1"
        >
          {mainNavigation.map((item) => (
            <SidebarItem key={item.href} item={item} />
          ))}

          {secondaryNavigation.map((item) => (
            <SidebarItem key={item.href} item={item} />
          ))}
        </nav>

        {/* Logout */}
        <div className="mt-auto shrink-0 pt-4">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                aria-label="Log out"
                onClick={() =>
                  toast.info(
                    "Logout will be available after authentication setup."
                  )
                }
                className={cn(
                  "flex size-11 items-center justify-center rounded-xl",
                  "text-muted-foreground transition-colors",
                  "hover:bg-error-background hover:text-destructive",
                  "focus-visible:outline-none focus-visible:ring-2",
                  "focus-visible:ring-sidebar-ring"
                )}
              >
                <LogOut
                  className="size-5"
                  aria-hidden="true"
                />
              </button>
            </TooltipTrigger>

            <TooltipContent side="right" sideOffset={12}>
              Log out
            </TooltipContent>
          </Tooltip>
        </div>
      </aside>
    </TooltipProvider>
  );
}
