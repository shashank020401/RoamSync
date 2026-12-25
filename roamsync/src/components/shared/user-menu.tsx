
"use client";

import Link from "next/link";
import {
  ChevronDown,
  LogOut,
  Settings,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface UserMenuProps {
  user: {
    name: string;
    email: string;
    avatar: string | null;
    initials: string;
  };
}

export function UserMenu({ user }: UserMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Open account menu"
          className="flex min-h-11 shrink-0 items-center gap-3 rounded-xl p-1 text-left outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Avatar className="size-10">
            {user.avatar && (
              <AvatarImage
                src={user.avatar}
                alt={user.name}
              />
            )}

            <AvatarFallback className="bg-accent font-bold text-primary">
              {user.initials}
            </AvatarFallback>
          </Avatar>

          <div className="hidden min-w-0 lg:block">
            <p className="text-sm font-bold text-heading">
              {user.name}
            </p>

            <p className="text-xs text-muted-foreground">
              {user.email}
            </p>
          </div>

          <ChevronDown
            className="hidden size-4 text-muted-foreground lg:block"
            aria-hidden="true"
          />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className="w-60"
      >
        <DropdownMenuLabel>
          <div className="flex flex-col gap-1">
            <span className="font-bold">{user.name}</span>

            <span className="text-xs font-normal text-muted-foreground">
              {user.email}
            </span>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuItem asChild>
          <Link href="/settings/profile">
            <UserRound className="size-4" />
            My Profile
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link href="/settings">
            <Settings className="size-4" />
            Settings
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          className="text-destructive focus:text-destructive"
          onSelect={() =>
            toast.info(
              "Logout will be available after authentication setup."
            )
          }
        >
          <LogOut className="size-4" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
