"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Layers, CreditCard, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/products/ad-platform", label: "Products", icon: Layers },
  { href: "/pricing", label: "Pricing", icon: CreditCard },
  { href: "/contact", label: "Contact", icon: Mail },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-md md:hidden">
      <div className="flex items-center justify-around px-2 py-2">
        {items.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href.split("/products")[0] === "" ? item.href : item.href) ||
                (item.label === "Products" && pathname.startsWith("/products"));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 transition-colors",
                active ? "text-accent" : "text-muted"
              )}
            >
              <item.icon className="h-5 w-5" strokeWidth={active ? 2.25 : 1.75} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
