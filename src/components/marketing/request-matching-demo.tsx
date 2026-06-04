"use client";

import { useEffect, useRef, useState } from "react";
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
  "AI analyzing request...",
  "Intent score calculated",
  "Searching products...",
  "Searching campaigns...",
  "Matching providers...",
];

export function MatchingDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const start = windowHeight * 0.85;
      const end = -rect.height * 0.3;
      const raw = (start - rect.top) / (start - end);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const phase = progress < 0.2 ? 1 : progress < 0.55 ? 2 : 3;
  const aiProgress = Math.min(1, Math.max(0, (progress - 0.2) / 0.35));
  const activeSteps = Math.floor(aiProgress * aiSteps.length);

  return (
    <div ref={containerRef} className="relative min-h-[180vh]">
      <div className="sticky top-28">
        <div className="overflow-hidden rounded-[28px] border border-border bg-card shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
          <div className="border-b border-border px-6 py-4">
            <p className="text-[12px] font-medium text-muted">
              Interactive matching demo
            </p>
          </div>

          <div className="grid gap-0 lg:grid-cols-3">
            {/* Step 1: Form */}
            <div className="border-b border-r border-border p-6 lg:border-b-0">
              <div className="mb-4 flex items-center gap-2">
                <span className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold",
                  phase >= 1 ? "bg-accent text-white" : "bg-zinc-100 text-muted"
                )}>1</span>
                <p className="text-sm font-semibold">Request submitted</p>
              </div>
              <div className="space-y-3">
                <div className="rounded-xl bg-background p-3">
                  <p className="text-[10px] uppercase tracking-wider text-muted">Product</p>
                  <p className="font-medium">Energy</p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl bg-background p-3">
                    <p className="text-[10px] uppercase tracking-wider text-muted">Usage</p>
                    <p className="font-mono text-sm">3200 kWh</p>
                  </div>
                  <div className="rounded-xl bg-background p-3">
                    <p className="text-[10px] uppercase tracking-wider text-muted">Postal</p>
                    <p className="font-mono text-sm">1234AB</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: AI */}
            <div className="border-b border-r border-border p-6 lg:border-b-0">
              <div className="mb-4 flex items-center gap-2">
                <span className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold",
                  phase >= 2 ? "bg-accent text-white" : "bg-zinc-100 text-muted"
                )}>2</span>
                <p className="text-sm font-semibold">AI matching engine</p>
              </div>
              <div className="space-y-2">
                {aiSteps.map((step, i) => {
                  const active = i < activeSteps;
                  const current = i === activeSteps - 1 && phase === 2;
                  return (
                    <div
                      key={step}
                      className={cn(
                        "flex items-center gap-2 rounded-lg px-3 py-2 text-[12px] transition-all duration-300",
                        active ? "bg-accent-light/50" : "opacity-40"
                      )}
                    >
                      {active && !current ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                      ) : current ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-accent" />
                      ) : (
                        <div className="h-3.5 w-3.5 rounded-full border border-border" />
                      )}
                      {step}
                      {active && (
                        <span className="ml-auto font-mono text-muted">
                          {[2, 3, 5, 5, 7][i]}ms
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Results */}
            <div className="p-6">
              <div className="mb-4 flex items-center gap-2">
                <span className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold",
                  phase >= 3 ? "bg-success text-white" : "bg-zinc-100 text-muted"
                )}>3</span>
                <p className="text-sm font-semibold">
                  {phase >= 3 ? "5 products matched" : "Awaiting results"}
                </p>
              </div>
              <div className="space-y-2">
                {matchProducts.map((product, i) => (
                  <div
                    key={product.name}
                    className={cn(
                      "flex items-center justify-between rounded-lg border border-border px-3 py-2.5 text-[12px] transition-all duration-500",
                      phase >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                    )}
                    style={{ transitionDelay: `${i * 80}ms` }}
                  >
                    <span className="font-medium">{product.name}</span>
                    <span className="font-mono font-semibold text-success">{product.score}%</span>
                  </div>
                ))}
                {phase >= 3 && (
                  <p className="pt-2 text-center text-[12px] font-semibold text-success">
                    Match complete in 3ms
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MatchingFlowVisual() {
  return (
    <div className="overflow-hidden rounded-[28px] border border-border bg-card shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
      <div className="border-b border-border bg-accent-light/30 px-6 py-4">
        <p className="text-[12px] font-semibold text-accent">Request Matching Network</p>
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between rounded-xl border border-border bg-background p-4">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-muted">Incoming</p>
            <p className="font-mono text-2xl font-bold">847</p>
            <p className="text-[12px] text-muted">requests/sec</p>
          </div>
          <div className="flex flex-col items-center gap-1 px-4">
            <div className="h-px w-12 bg-accent/40" />
            <span className="text-[10px] font-semibold text-accent">AI</span>
            <div className="h-px w-12 bg-accent/40" />
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-wider text-muted">Matched</p>
            <p className="font-mono text-2xl font-bold text-success">96.4%</p>
            <p className="text-[12px] text-muted">match rate</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {["Energy", "Solar", "Insurance"].map((v) => (
            <div key={v} className="rounded-lg bg-background p-3 text-center text-[12px] font-medium">
              {v}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
