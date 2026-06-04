"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowDown, Sparkles, TrendingUp, ShoppingBag } from "lucide-react";

const steps = [
  {
    icon: ShoppingBag,
    label: "Customer Purchase",
    detail: "Conversion completed",
    color: "bg-zinc-100 text-foreground",
  },
  {
    icon: Sparkles,
    label: "AI Analysis",
    detail: "Intent signals processed",
    color: "bg-accent-light text-accent",
  },
  {
    icon: Sparkles,
    label: "Offer Matching",
    detail: "5 products ranked",
    color: "bg-accent-light text-accent",
  },
  {
    icon: TrendingUp,
    label: "Revenue Generated",
    detail: "+€24.50 per conversion",
    color: "bg-emerald-50 text-success",
  },
];

export function FlowIllustration({ compact }: { compact?: boolean }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % steps.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={cn("relative", compact ? "p-4" : "p-6")}>
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 via-transparent to-accent/10" />
      <div className="relative space-y-0">
        {steps.map((step, i) => {
          const Icon = step.icon;
          const isActive = i === active;
          const isPast = i < active;

          return (
            <div key={step.label}>
              <div
                className={cn(
                  "flex items-center gap-4 rounded-2xl border px-4 py-3.5 transition-all duration-500",
                  isActive
                    ? "border-accent/30 bg-card shadow-[0_4px_24px_rgba(91,71,251,0.12)]"
                    : isPast
                      ? "border-border/60 bg-card/80"
                      : "border-transparent bg-transparent opacity-50"
                )}
              >
                <div
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-500",
                    isActive || isPast ? step.color : "bg-zinc-100 text-muted"
                  )}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">{step.label}</p>
                  <p
                    className={cn(
                      "text-[12px] transition-all duration-300",
                      isActive ? "text-muted" : "text-transparent"
                    )}
                  >
                    {step.detail}
                  </p>
                </div>
                {isActive && (
                  <div className="flex gap-1">
                    {[0, 1, 2].map((d) => (
                      <span
                        key={d}
                        className="h-1.5 w-1.5 rounded-full bg-accent animate-flow-pulse"
                        style={{ animationDelay: `${d * 200}ms` }}
                      />
                    ))}
                  </div>
                )}
              </div>
              {i < steps.length - 1 && (
                <div className="flex justify-center py-1">
                  <ArrowDown
                    className={cn(
                      "h-4 w-4 transition-colors duration-500",
                      isPast || isActive ? "text-accent/40" : "text-border"
                    )}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function EcosystemVisualization() {
  return (
    <div className="relative">
      <div className="absolute -inset-8 rounded-[40px] bg-gradient-to-br from-accent/[0.07] via-transparent to-accent/[0.04] blur-2xl" />

      <div className="relative overflow-hidden rounded-[28px] border border-border bg-card shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
        <div className="border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-success animate-pulse-dot" />
              <span className="text-[12px] font-medium text-muted">
                Live transaction network
              </span>
            </div>
            <span className="font-mono text-[11px] text-muted">3ms avg</span>
          </div>
        </div>

        <FlowIllustration />

        <div className="border-t border-border bg-background/50 px-6 py-4">
          <div className="flex items-center justify-between text-[12px]">
            <span className="text-muted">Network throughput</span>
            <span className="font-mono font-semibold text-accent">847 req/s</span>
          </div>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-border">
            <div className="h-full w-3/4 rounded-full bg-accent animate-flow-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
