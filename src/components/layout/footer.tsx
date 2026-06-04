import Link from "next/link";
import { BrandLogo } from "./brand-logo";

const productLinks = [
  { href: "/products/request-matching", label: "Request Matching" },
  { href: "/products/ad-platform", label: "Ad Platform" },
  { href: "/products/traffic partner-platform", label: "Traffic partner Platform" },
];

const companyLinks = [
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card pb-24 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <BrandLogo size={40} />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">
              The monetization infrastructure powering post-purchase advertising
              and AI request matching for enterprises across Europe.
            </p>
          </div>

          <div>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">
              Products
            </p>
            <div className="space-y-3">
              {productLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-[14px] text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">
              Company
            </p>
            <div className="space-y-3">
              {companyLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-[14px] text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-border pt-8">
          <p className="text-[13px] text-muted">
            © {new Date().getFullYear()} PostPurchase. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
