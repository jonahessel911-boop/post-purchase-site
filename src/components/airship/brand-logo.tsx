import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { BRAND } from "@/lib/brand";

export function BrandLogo({
  className,
  iconSize = 28,
  showWordmark = true,
  variant = "dark",
}: {
  className?: string;
  iconSize?: number;
  showWordmark?: boolean;
  variant?: "dark" | "light";
}) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5", className)}
    >
      <Image
        src="/logo.png"
        alt={BRAND}
        width={iconSize}
        height={iconSize}
        priority
        className="object-contain"
      />
      {showWordmark && (
        <span
          className={cn(
            "text-[15px] font-bold tracking-[0.04em]",
            variant === "dark" ? "text-white" : "text-[#0a0a0a]"
          )}
        >
          {BRAND}
        </span>
      )}
    </Link>
  );
}

export function BrandMark({
  size = 28,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src="/logo.png"
      alt={BRAND}
      width={size}
      height={size}
      className={cn("object-contain", className)}
    />
  );
}
