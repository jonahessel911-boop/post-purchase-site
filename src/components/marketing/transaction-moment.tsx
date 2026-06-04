"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  ShoppingBag,
  FileCheck,
  Sparkles,
  LayoutGrid,
  TrendingUp,
} from "lucide-react";

const flowSteps = [
  {
    icon: ShoppingBag,
    title: "Customer buys product",
    description: "A purchase or form submission creates a high-intent moment.",
  },
  {
    icon: FileCheck,
    title: "Confirmation page",
    description: "The customer reaches the thank-you or confirmation screen.",
  },
  {
    icon: Sparkles,
    title: "PostPurchase AI analyzes intent",
    description: "Intent signals are scored against thousands of products in milliseconds.",
  },
  {
    icon: LayoutGrid,
    title: "Relevant offers shown",
    description: "Only the highest-value, contextually relevant offers are displayed.",
  },
  {
    icon: TrendingUp,
    title: "Revenue generated",
    description: "Advertisers acquire customers. Traffic partners earn. Lead sellers maximize value.",
  },
];

export function TransactionMoment() {
  const [visible, setVisible] = useState<number[]>([]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          flowSteps.forEach((_, i) => {
            setTimeout(() => {
              setVisible((prev) => [...new Set([...prev, i])]);
            }, i * 400);
          });
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section-padding bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.2em] text-accent">
            The transaction moment
          </p>
          <h2 className="text-headline">
            Every conversion is an opportunity
          </h2>
          <p className="text-subhead mt-6">
            PostPurchase activates the revenue layer at the exact moment customer
            intent is highest — after the purchase, after the form, after the
            confirmation.
          </p>
        </div>

        <div ref={ref} className="relative mx-auto max-w-2xl">
          <div className="absolute left-1/2 top-8 bottom-8 hidden w-px -translate-x-1/2 bg-gradient-to-b from-border via-accent/30 to-border lg:block" />

          <div className="space-y-6">
            {flowSteps.map((step, i) => {
              const Icon = step.icon;
              const isVisible = visible.includes(i);

              return (
                <div
                  key={step.title}
                  className={cn(
                    "relative flex flex-col items-center gap-4 transition-all duration-700 lg:flex-row",
                    i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse",
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-8 opacity-0"
                  )}
                >
                  <div className="hidden flex-1 lg:block" />

                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-border bg-card shadow-sm">
                    <Icon className="h-6 w-6 text-accent" strokeWidth={1.5} />
                  </div>

                  <div className="flex-1 text-center lg:text-left">
                    <div
                      className={cn(
                        "rounded-2xl border border-border bg-background p-6 transition-shadow duration-500",
                        isVisible && "shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
                      )}
                    >
                      <h3 className="text-lg font-bold">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
