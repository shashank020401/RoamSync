
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  showText?: boolean;
  href?: string;
}

export function BrandLogo({
  className,
  showText = true,
  href = "/",
}: BrandLogoProps) {
  return (
    <Link
      href={href}
      aria-label="RoamSync home"
      className={cn(
        "inline-flex items-center gap-2.5",
        className
      )}
    >
      <Image
        src="/icon.png"
        alt=""
        width={36}
        height={36}
        className="size-9 object-contain"
      />

      {showText && (
        <span className="font-display text-2xl font-bold tracking-tight text-heading">
          RoamSync
        </span>
      )}
    </Link>
  );
}
