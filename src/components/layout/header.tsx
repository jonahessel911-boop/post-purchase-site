"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { BrandLogo } from "./brand-logo";
import { Button } from "@/components/ui";
import { FlowIllustration } from "@/components/visuals/flow-illustration";
import { cn } from "@/lib/utils";

const products = [
  {
    href: "/products/request-matching",
    title: "Request Matching",
    tagline: "AI-powered lead routing",
    description: "Match incoming requests against relevant products instantly.",
    examples: ["Energy", "Solar", "Insurance", "Telecom", "Financial products"],
  },
  {
    href: "/products/ad-platform",
    title: "Ad Platform",
    tagline: "Performance advertising",
    description: "Buy traffic on CPC. High-intent audiences. Post-purchase placements.",
    examples: ["CPC-only", "Intent targeting", "Real-time bidding"],
  },
  {
    href: "/products/traffic partner-platform",
    title: "Traffic partner Platform",
    tagline: "Monetize thank-you pages",
    description: "Show relevant offers. Earn revenue after every conversion.",
    examples: ["Thank-you pages", "Confirmation flows", "Zero friction"],
  },
];

export function Header() {
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur-lg">
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <BrandLogo size={36} />

        <nav className="hidden items-center gap-0.5 lg:flex">
          <Link
            href="/"
            className="rounded-lg px-4 py-2 text-[14px] font-medium text-foreground transition-colors hover:text-accent"
          >
            Home
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[14px] font-medium transition-colors",
                productsOpen ? "text-accent" : "text-foreground hover:text-accent"
              )}
            >
              Products
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-200",
                  productsOpen && "rotate-180"
                )}
              />
            </button>

            {/* Megamenu backdrop */}
            <div
              className={cn(
                "fixed inset-x-0 top-[72px] z-40 transition-all duration-300",
                productsOpen
                  ? "pointer-events-auto opacity-100"
                  : "pointer-events-none opacity-0"
              )}
            >
              <div className="border-b border-border bg-background/80 backdrop-blur-sm">
                <div
                  className={cn(
                    "mx-auto max-w-[1400px] px-4 pb-8 pt-4 sm:px-6 lg:px-10 transition-all duration-300",
                    productsOpen ? "translate-y-0" : "-translate-y-2"
                  )}
                >
                  <div className="overflow-hidden rounded-[24px] border border-border bg-card shadow-[0_24px_80px_rgba(0,0,0,0.08)]">
                    <div className="grid lg:grid-cols-[1fr_380px]">
                      {/* Products grid */}
                      <div className="grid gap-0 sm:grid-cols-3">
                        {products.map((product) => (
                          <Link
                            key={product.href}
                            href={product.href}
                            className="group border-b border-r border-border p-6 transition-colors last:border-r-0 hover:bg-accent-light/20 sm:p-8"
                            onClick={() => setProductsOpen(false)}
                          >
                            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-accent">
                              {product.tagline}
                            </p>
                            <h3 className="mt-2 text-lg font-bold transition-colors group-hover:text-accent">
                              {product.title}
                            </h3>
                            <p className="mt-2 text-[13px] leading-relaxed text-muted">
                              {product.description}
                            </p>
                            <div className="mt-4 flex flex-wrap gap-1.5">
                              {product.examples.map((ex) => (
                                <span
                                  key={ex}
                                  className="rounded-md bg-background px-2 py-0.5 text-[11px] font-medium text-muted"
                                >
                                  {ex}
                                </span>
                              ))}
                            </div>
                            <span className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-accent opacity-0 transition-all group-hover:opacity-100">
                              Learn more <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                          </Link>
                        ))}
                      </div>

                      {/* Visual card */}
                      <div className="hidden border-l border-border bg-background/50 lg:block">
                        <div className="p-6">
                          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">
                            How it works
                          </p>
                          <FlowIllustration compact />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Link
            href="/pricing"
            className="rounded-lg px-4 py-2 text-[14px] font-medium text-foreground transition-colors hover:text-accent"
          >
            Pricing
          </Link>
          <Link
            href="/contact"
            className="rounded-lg px-4 py-2 text-[14px] font-medium text-foreground transition-colors hover:text-accent"
          >
            Contact
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="secondary" href="/contact" className="px-5">
            Book Demo
          </Button>
          <Button href="/contact" className="px-5">
            Get Started
          </Button>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-card px-4 py-6 lg:hidden">
          <nav className="space-y-1">
            <Link href="/" className="block rounded-xl px-3 py-3 text-[15px] font-medium" onClick={() => setMobileOpen(false)}>
              Home
            </Link>
            <p className="px-3 pt-4 pb-2 text-[11px] font-semibold uppercase tracking-wider text-muted">
              Products
            </p>
            {products.map((product) => (
              <Link
                key={product.href}
                href={product.href}
                className="block rounded-xl px-3 py-3"
                onClick={() => setMobileOpen(false)}
              >
                <p className="text-[15px] font-medium">{product.title}</p>
                <p className="text-[13px] text-muted">{product.tagline}</p>
              </Link>
            ))}
            <Link href="/pricing" className="block rounded-xl px-3 py-3 text-[15px] font-medium" onClick={() => setMobileOpen(false)}>
              Pricing
            </Link>
            <Link href="/contact" className="block rounded-xl px-3 py-3 text-[15px] font-medium" onClick={() => setMobileOpen(false)}>
              Contact
            </Link>
          </nav>
          <div className="mt-6 flex gap-3">
            <Button variant="secondary" href="/contact" className="flex-1">
              Book Demo
            </Button>
            <Button href="/contact" className="flex-1">
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
