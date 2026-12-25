
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import {
  mainNavigation,
  secondaryNavigation,
} from "@/constants/navigation";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

import { cn } from "@/lib/utils";

const mobileNavigation = mainNavigation.slice(0, 4);

const moreNavigation = [
  ...mainNavigation.slice(4),
  ...secondaryNavigation,
];

export function MobileNavigation() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href ||
    pathname.startsWith(`${href}/`);

  return (
    <nav
      aria-label="Mobile navigation"
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 md:hidden",
        "border-t border-sidebar-border bg-sidebar",
        "pb-[env(safe-area-inset-bottom)]"
      )}
    >
      <div className="grid grid-cols-5 items-center px-1 py-2">
        {mobileNavigation.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-h-12 flex-col items-center justify-center gap-1",
                "rounded-lg transition-colors",
                active
                  ? "text-primary"
                  : "text-muted-foreground"
              )}
            >
              <Icon
                className="size-5"
                aria-hidden="true"
              />

              <span className="text-[10px] font-semibold">
                {item.title}
              </span>
            </Link>
          );
        })}

        <Sheet>
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label="More navigation options"
              className={cn(
                "flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg",
                moreNavigation.some((item) =>
                  isActive(item.href)
                )
                  ? "text-primary"
                  : "text-muted-foreground"
              )}
            >
              <Menu className="size-5" aria-hidden="true" />
              <span className="text-[10px] font-semibold">
                More
              </span>
            </button>
          </SheetTrigger>

          <SheetContent side="bottom">
            <SheetHeader>
              <SheetTitle>More Options</SheetTitle>
            </SheetHeader>

            <div className="space-y-2 px-4 pb-6">
              {moreNavigation.map((item) => {
                const Icon = item.icon;

                return (
                  <SheetClose key={item.href} asChild>
                    <Link
                      href={item.href}
                      aria-current={
                        isActive(item.href)
                          ? "page"
                          : undefined
                      }
                      className={cn(
                        "flex min-h-12 items-center gap-3 rounded-xl px-4",
                        isActive(item.href)
                          ? "bg-accent text-primary"
                          : "hover:bg-muted"
                      )}
                    >
                      <Icon
                        className="size-5"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold">
                        {item.title}
                      </span>
                    </Link>
                  </SheetClose>
                );
              })}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
