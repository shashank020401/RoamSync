
import {
  LayoutDashboard,
  Compass,
  Luggage,
  Bookmark,
  CalendarDays,
  Wallet,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavigationItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

export const mainNavigation: NavigationItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Explore",
    href: "/explore",
    icon: Compass,
  },
  {
    title: "My Trips",
    href: "/trips",
    icon: Luggage,
  },
  {
    title: "Saved Places",
    href: "/saved",
    icon: Bookmark,
  },
  {
    title: "Schedule",
    href: "/schedule",
    icon: CalendarDays,
  },
  {
    title: "Budget",
    href: "/budget",
    icon: Wallet,
  },
];

export const secondaryNavigation: NavigationItem[] = [
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];
