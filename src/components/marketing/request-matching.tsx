"use client";

import { useEffect, useRef, useState } from "react";
import { Card, Button, MetricCard, StatusDot } from "@/components/ui";
import { cn } from "@/lib/utils";
import { CheckCircle2, Loader2 } from "lucide-react";

const matchProducts = [
  { name: "Green Energy Fixed", score: 98 },
  { name: "Solar Savings Plus", score: 96 },
  { name: "Dynamic Energy", score: 94 },
  { name: "EcoPower Basic", score: 91 },
  { name: "Smart Grid Pro", score: 89 },
];

const aiSteps = [
  { label: "AI analyzing request...", ms: 2 },
  { label: "Intent score calculated", ms: 3 },
  { label: "Searching products...", ms: 5 },
  { label: "Searching campaigns...", ms: 5 },
  { label: "Matching providers...", ms: 7 },
];

export function MatchingScrollAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const start = windowHeight * 0.8;
      const end = -rect.height * 0.5;
      const raw = (start - rect.top) / (start - end);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const phase =
    progress < 0.25 ? 1 : progress < 0.6 ? 2 : 3;

  const activeAiSteps = aiSteps.filter((_, i) => {
    const stepProgress = (progress - 0.25) / 0.35;
    return phase >= 2 && stepProgress >= i / aiSteps.length;
  });

  return (
    <div ref={containerRef} className="relative min-h-[200vh]">
      <div className="sticky top-24">
        <div className="mx-auto max-w-3xl">
          {/* Step 1: Form */}
          <div
            className={cn(
              "transition-all duration-500",
              phase === 1 ? "opacity-100" : "opacity-40 scale-[0.98]"
            )}
          >
            <Card className="p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-white">
                  1
                </span>
                <p className="text-sm font-semibold">User submits form</p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-muted">
                    Product
                  </label>
                  <div className="mt-1 rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm">
                    Energy
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-medium uppercase tracking-wider text-muted">
                      Annual usage
                    </label>
                    <div className="mt-1 rounded-xl border border-border bg-background px-3.5 py-2.5 font-mono text-sm">
                      3200 kWh
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-medium uppercase tracking-wider text-muted">
                      Postal code
                    </label>
                    <div className="mt-1 rounded-xl border border-border bg-background px-3.5 py-2.5 font-mono text-sm">
                      1234AB
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className={cn(
                    "w-full rounded-xl bg-accent py-2.5 text-sm font-medium text-white transition-all",
                    phase >= 2 && "bg-success"
                  )}
                >
                  {phase >= 2 ? "Request Submitted ✓" : "Submit Request"}
                </button>
              </div>
            </Card>
          </div>

          {/* Arrow */}
          <div className="flex justify-center py-6">
            <div className="flex flex-col items-center gap-1">
              <div className="h-8 w-px bg-accent/40" />
              <div className="h-2 w-2 rotate-45 border-b border-r border-accent/40" />
            </div>
          </div>

          {/* Step 2: AI Process */}
          <div
            className={cn(
              "transition-all duration-500",
              phase >= 2 ? "opacity-100" : "opacity-30"
            )}
          >
            <Card className="p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-white">
                  2
                </span>
                <p className="text-sm font-semibold">AI matching engine</p>
                {phase === 2 && (
                  <Loader2 className="ml-auto h-4 w-4 animate-spin text-accent" />
                )}
              </div>
              <div className="space-y-2">
                {aiSteps.map((step, i) => {
                  const isActive = activeAiSteps.includes(step);
                  const isDone = activeAiSteps.indexOf(step) < activeAiSteps.length - 1 ||
                    (phase === 3 && isActive);
                  return (
                    <div
                      key={step.label}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-2.5 transition-all duration-300",
                        isActive ? "bg-accent-light/60" : "bg-background"
                      )}
                      style={{ transitionDelay: `${i * 50}ms` }}
                    >
                      <div className="flex items-center gap-2">
                        {isDone ? (
                          <CheckCircle2 className="h-4 w-4 text-success" />
                        ) : isActive ? (
                          <Loader2 className="h-4 w-4 animate-spin text-accent" />
                        ) : (
                          <div className="h-4 w-4 rounded-full border border-border" />
                        )}
                        <span className="text-[13px]">{step.label}</span>
                      </div>
                      {isActive && (
                        <span className="font-mono text-[12px] text-muted">{step.ms}ms</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Arrow */}
          <div className="flex justify-center py-6">
            <div className="flex flex-col items-center gap-1">
              <div className="h-8 w-px bg-accent/40" />
              <div className="h-2 w-2 rotate-45 border-b border-r border-accent/40" />
            </div>
          </div>

          {/* Step 3: Results */}
          <div
            className={cn(
              "transition-all duration-500",
              phase >= 3 ? "opacity-100 translate-y-0" : "opacity-30 translate-y-4"
            )}
          >
            <Card className="p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-success text-[11px] font-bold text-white">
                  3
                </span>
                <p className="text-sm font-semibold">
                  <span className="font-mono">5</span> matching products found
                </p>
              </div>
              <div className="space-y-3">
                {matchProducts.map((product, i) => (
                  <div
                    key={product.name}
                    className={cn(
                      "flex flex-col gap-3 rounded-xl border border-border p-4 transition-all duration-500 sm:flex-row sm:items-center sm:justify-between",
                      phase >= 3 && "animate-fade-in-up"
                    )}
                    style={{ animationDelay: `${i * 100}ms`, opacity: phase >= 3 ? 1 : 0.3 }}
                  >
                    <div>
                      <p className="text-sm font-semibold">{product.name}</p>
                      <p className="mt-0.5 text-[12px] text-muted">
                        Match Score{" "}
                        <span className="font-mono font-semibold text-success">
                          {product.score}%
                        </span>
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="secondary" className="px-3 py-1.5 text-[12px]">
                        Learn More
                      </Button>
                      <Button className="px-3 py-1.5 text-[12px]">Apply Now</Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MatchingDashboard() {
  const feed = [
    { time: "2ms ago", event: "Request matched — Energy, 1234AB", status: "active" as const },
    { time: "5ms ago", event: "Intent score: 94.2 — Solar campaign", status: "active" as const },
    { time: "8ms ago", event: "Routing to Green Energy Fixed", status: "pending" as const },
    { time: "12ms ago", event: "Conversion tracked — €24.50 revenue", status: "active" as const },
  ];

  return (
    <Card className="p-4 sm:p-6">
      <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <MetricCard label="Requests" value="48,291" />
        <MetricCard label="Products" value="1,284" />
        <MetricCard label="Revenue" value="€182,940" accent />
        <MetricCard label="Match Rate" value="96.4%" />
      </div>

      <div className="rounded-2xl border border-border bg-background p-4">
        <div className="mb-3 flex items-center gap-2">
          <StatusDot status="active" />
          <p className="text-[12px] font-semibold">Live AI activity</p>
        </div>
        <div className="space-y-2">
          {feed.map((item) => (
            <div
              key={item.event}
              className="flex items-start justify-between gap-4 rounded-lg px-3 py-2 text-[12px] hover:bg-card"
            >
              <div className="flex items-start gap-2">
                <StatusDot status={item.status} />
                <span>{item.event}</span>
              </div>
              <span className="shrink-0 font-mono text-muted">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
