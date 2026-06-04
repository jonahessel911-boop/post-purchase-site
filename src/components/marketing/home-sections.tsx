"use client";

import { useEffect, useRef, useState } from "react";
import { Card, MetricCard } from "@/components/ui";

const metrics = [
  { label: "Matched Revenue", value: 48, prefix: "$", suffix: "M+" },
  { label: "Requests Processed", value: 15, prefix: "", suffix: "M+" },
  { label: "Average Match Time", value: 3, prefix: "", suffix: "ms", decimals: 0 },
  { label: "Active Campaigns", value: 2100, prefix: "", suffix: "+", format: true },
];

function AnimatedNumber({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  format = false,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  format?: boolean;
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const duration = 1500;
    const start = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [visible, value]);

  const formatted = format
    ? Math.round(display).toLocaleString()
    : display.toFixed(decimals);

  return (
    <span ref={ref} className="font-mono text-3xl font-bold tracking-tight sm:text-4xl">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function TrustedMetrics() {
  return (
    <section className="border-y border-border bg-card py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {metrics.map((metric) => (
            <div key={metric.label} className="text-center">
              <AnimatedNumber
                value={metric.value}
                prefix={metric.prefix}
                suffix={metric.suffix}
                decimals={metric.decimals}
                format={metric.format}
              />
              <p className="mt-2 text-[11px] font-medium uppercase tracking-wider text-muted">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Request enters platform",
      description: "A customer submits a form or completes a purchase, generating a high-intent signal.",
    },
    {
      step: "02",
      title: "AI matching engine analyzes intent",
      description: "Our engine scores intent, searches products and campaigns, and ranks matches in milliseconds.",
    },
    {
      step: "03",
      title: "Relevant offers shown instantly",
      description: "The highest-value products are displayed on thank-you pages or routed to lead sellers.",
    },
  ];

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-accent">
            How it works
          </p>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            From intent to revenue in milliseconds
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-0 right-0 top-1/2 hidden h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-accent/40 to-transparent lg:block" />

          <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
            {steps.map((item, i) => (
              <Card key={item.step} className="relative p-6 sm:p-8">
                {i < steps.length - 1 && (
                  <div className="absolute -right-4 top-1/2 hidden h-px w-8 bg-accent/30 lg:block" />
                )}
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-light font-mono text-sm font-bold text-accent">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProductOverview() {
  const products = [
    {
      href: "/products/request-matching",
      title: "Request Matching",
      description:
        "Match incoming requests against multiple products instantly. Built for lead sellers and marketplaces.",
      tags: ["Energy", "Solar", "Insurance", "Broadband"],
    },
    {
      href: "/products/ad-platform",
      title: "Ad Platform",
      description:
        "Acquire customers on a pure performance basis. CPC-only, no impressions, no wasted spend.",
      tags: ["Intent targeting", "Real-time bidding", "AI optimization"],
    },
    {
      href: "/products/traffic partner-platform",
      title: "Traffic partner Platform",
      description:
        "Monetize thank-you pages and confirmation screens with AI-matched relevant offers.",
      tags: ["Thank-you pages", "Checkout flows", "Lead gen"],
    },
  ];

  return (
    <section className="bg-card py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-accent">
            Products
          </p>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            One platform, three revenue engines
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {products.map((product) => (
            <a key={product.href} href={product.href} className="group block">
              <Card className="flex h-full flex-col p-6 sm:p-8">
                <h3 className="text-xl font-bold transition-colors group-hover:text-accent">
                  {product.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {product.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-background px-2.5 py-1 text-[11px] font-medium text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mt-6 text-[13px] font-semibold text-accent">
                  Learn more →
                </p>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Card className="relative overflow-hidden px-6 py-12 sm:px-12 sm:py-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Ready to unlock additional revenue?
            </h2>
            <p className="mt-4 text-muted">
              Join advertisers, lead sellers, and traffic partners using PostPurchase to monetize customer intent.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                Book Demo
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-6 py-3 text-sm font-medium transition-colors hover:border-accent/30"
              >
                Get Started
              </a>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
