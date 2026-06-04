import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandLogo({
  size = 32,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <Link href="/" className={cn("inline-flex shrink-0", className)}>
      <Image
        src="/logo.png"
        alt="PostPurchase"
        width={size}
        height={size}
        priority
        className="object-contain"
      />
    </Link>
  );
}

export function PoweredByLogo({ className }: { className?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <Image src="/logo.png" alt="" width={20} height={20} />
      <span className="text-[11px] font-medium text-muted">Powered by PostPurchase</span>
    </div>
  );
}
