"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  MousePointerClick,
  TrendingUp,
  Wallet,
} from "lucide-react";

function RequestMatchingVisual() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase((p) => (p + 1) % 5);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  const products = [
    { name: "Green Energy Fixed", score: 98 },
    { name: "Solar Savings Plus", score: 96 },
    { name: "Dynamic Energy", score: 94 },
  ];

  return (
    <div className="space-y-3 p-5">
      <div className="rounded-xl border border-border bg-background p-4">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
          Energy request submitted
        </p>
        <div className="mt-2 grid grid-cols-2 gap-2 text-[12px]">
          <div>
            <span className="text-muted">Usage</span>
            <p className="font-mono font-medium">3200 kWh</p>
          </div>
          <div>
            <span className="text-muted">Postal</span>
            <p className="font-mono font-medium">1234AB</p>
          </div>
        </div>
      </div>

      {phase >= 1 && phase < 4 && (
        <div className="space-y-1.5 animate-fade-in">
          {[
            "AI analyzing request...",
            "Searching products...",
            "Searching campaigns...",
          ]
            .slice(0, phase)
            .map((text) => (
              <div
                key={text}
                className="flex items-center gap-2 rounded-lg bg-accent-light/50 px-3 py-2 text-[12px]"
              >
                <Loader2 className="h-3 w-3 animate-spin text-accent" />
                {text}
              </div>
            ))}
        </div>
      )}

      {phase >= 4 && (
        <div className="animate-fade-in space-y-2">
          <p className="text-[12px] font-semibold text-success">
            <CheckCircle2 className="mr-1 inline h-3.5 w-3.5" />
            5 products found · Match complete in 3ms
          </p>
          {products.map((p) => (
            <div
              key={p.name}
              className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-[12px]"
            >
              <span className="font-medium">{p.name}</span>
              <span className="font-mono text-success">{p.score}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AdPlatformVisual() {
  const [clicks, setClicks] = useState(1240);

  useEffect(() => {
    const interval = setInterval(() => {
      setClicks((c) => c + Math.floor(Math.random() * 8 + 2));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-3 p-5">
      <div className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
            Campaign
          </p>
          <p className="text-sm font-semibold">Summer Energy Push</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-success">
          <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse-dot" />
          Live
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-border bg-background p-3">
          <p className="text-[10px] uppercase tracking-wider text-muted">Clicks</p>
          <p className="font-mono text-xl font-bold">{clicks.toLocaleString()}</p>
          <div className="mt-1 flex items-center gap-1 text-[11px] text-success">
            <TrendingUp className="h-3 w-3" />
            +12.4%
          </div>
        </div>
        <div className="rounded-xl border border-border bg-background p-3">
          <p className="text-[10px] uppercase tracking-wider text-muted">CPC</p>
          <p className="font-mono text-xl font-bold">€3.29</p>
          <div className="mt-1 flex items-center gap-1 text-[11px] text-success">
            <MousePointerClick className="h-3 w-3" />
            Optimizing
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-background p-3">
        <div className="flex items-center justify-between text-[12px]">
          <span className="text-muted">Conversions increasing</span>
          <span className="font-mono font-semibold text-accent">482</span>
        </div>
        <div className="mt-2 flex items-end gap-1 h-8">
          {[40, 55, 48, 62, 58, 72, 68, 84].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm bg-accent/20 transition-all duration-500"
              style={{ height: `${h}%`, opacity: 0.4 + i * 0.08 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function PublisherVisual() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase((p) => (p + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const offers = [
    { name: "Roadside Assistance", revenue: "€8.40" },
    { name: "Fuel Card", revenue: "€12.20" },
    { name: "Car Financing", revenue: "€24.50" },
  ];

  return (
    <div className="space-y-3 p-5">
      <div className="rounded-xl border border-border bg-background p-4 text-center">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
          Thank-you page
        </p>
        <p className="mt-1 text-sm font-semibold">Car Insurance confirmed ✓</p>
      </div>

      {phase >= 1 && (
        <div className="animate-fade-in rounded-xl border border-accent/20 bg-accent-light/30 p-3 text-center text-[12px] text-accent">
          {phase === 1 ? "Offer appearing..." : "Customer engaging..."}
        </div>
      )}

      {phase >= 2 && (
        <div className="animate-fade-in space-y-2">
          {offers.slice(0, phase >= 3 ? 3 : 1).map((offer) => (
            <div
              key={offer.name}
              className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2.5 text-[12px]"
            >
              <span className="font-medium">{offer.name}</span>
              <span className="flex items-center gap-1 font-mono font-semibold text-accent">
                <Wallet className="h-3 w-3" />
                {offer.revenue}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const products = [
  {
    href: "/products/request-matching",
    title: "Request Matching",
    tagline: "AI-powered lead routing",
    description:
      "Match incoming requests against the most relevant products across energy, solar, insurance, telecom, and financial services.",
    tags: ["Energy", "Solar", "Insurance", "Telecom", "Financial products"],
    Visual: RequestMatchingVisual,
  },
  {
    href: "/products/ad-platform",
    title: "Ad Platform",
    tagline: "Performance advertising",
    description:
      "Buy high-intent traffic on pure CPC. Reach customers after purchases and form submissions when conversion intent peaks.",
    tags: ["CPC-only", "High-intent", "Post-purchase"],
    Visual: AdPlatformVisual,
  },
  {
    href: "/products/traffic partner-platform",
    title: "Traffic partner Platform",
    tagline: "Monetize thank-you pages",
    description:
      "Turn every confirmation screen into revenue. Show relevant offers without impacting your conversion flow.",
    tags: ["Thank-you pages", "Zero friction", "AI matching"],
    Visual: PublisherVisual,
  },
];

export function ProductEcosystem() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="section-padding">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.2em] text-accent">
            Platform ecosystem
          </p>
          <h2 className="text-headline">
            Three products. One monetization network.
          </h2>
          <p className="text-subhead mt-6">
            PostPurchase connects advertisers, lead sellers, and traffic partners
            through a shared AI matching infrastructure.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {products.map((product, i) => (
            <Link
              key={product.href}
              href={product.href}
              className="group block"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div
                className={cn(
                  "flex h-full flex-col overflow-hidden rounded-[28px] border bg-card transition-all duration-500",
                  hovered === i
                    ? "border-accent/30 shadow-[0_20px_60px_rgba(91,71,251,0.12)] -translate-y-1"
                    : "border-border shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
                )}
              >
                <div className="border-b border-border bg-background/50">
                  <product.Visual />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-accent">
                    {product.tagline}
                  </p>
                  <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                    {product.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {product.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-background px-2.5 py-1 text-[11px] font-medium text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-accent transition-all group-hover:gap-3">
                    Explore platform
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EnterpriseCTA() {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-border bg-card px-8 py-16 sm:px-16 sm:py-20">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />

          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="text-headline">
              Ready to activate your revenue layer?
            </h2>
            <p className="text-subhead mt-6">
              Join the network powering post-purchase monetization for
              enterprises across Europe.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-accent px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                Book a Demo
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-8 py-3.5 text-sm font-semibold transition-colors hover:border-accent/30"
              >
                Talk to Sales
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
