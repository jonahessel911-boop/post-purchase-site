"use client";

import { useEffect, useState } from "react";
import { PoweredByLogo } from "@/components/layout/brand-logo";
import { ArrowDown, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const offers = [
  { name: "Roadside Assistance", revenue: "€8.40" },
  { name: "Fuel Card", revenue: "€12.20" },
  { name: "Car Financing", revenue: "€24.50" },
];

export function PublisherFlowVisual() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 1200),
      setTimeout(() => setPhase(2), 2400),
      setTimeout(() => setPhase(3), 3600),
      setTimeout(() => setPhase(4), 4800),
    ];
    const loop = setInterval(() => {
      setPhase(0);
      timers.forEach(clearTimeout);
      setTimeout(() => setPhase(1), 1200);
      setTimeout(() => setPhase(2), 2400);
      setTimeout(() => setPhase(3), 3600);
      setTimeout(() => setPhase(4), 4800);
    }, 7000);
    return () => {
      timers.forEach(clearTimeout);
      clearInterval(loop);
    };
  }, []);

  return (
    <div className="mx-auto max-w-md">
      <div className={cn(
        "rounded-[24px] border bg-card p-6 transition-all duration-500",
        phase >= 1 ? "border-success/30" : "border-border"
      )}>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Purchase</p>
        <p className="mt-1 text-xl font-bold">Car Insurance</p>
        {phase >= 1 && (
          <p className="mt-2 flex items-center gap-1.5 text-[13px] text-success">
            <CheckCircle2 className="h-4 w-4" /> Confirmed
          </p>
        )}
      </div>

      <div className="flex justify-center py-3">
        <ArrowDown className={cn("h-5 w-5 text-accent/40", phase >= 2 && "animate-bounce text-accent")} />
      </div>

      <div className={cn(
        "rounded-[24px] border bg-card p-6 transition-all duration-500",
        phase >= 2 && "border-accent/20 shadow-[0_8px_30px_rgba(91,71,251,0.08)]"
      )}>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Thank-you page</p>
        <p className="mt-2 text-sm text-muted">Your policy is now active.</p>
        {phase >= 2 && (
          <div className="mt-4 rounded-xl border border-border bg-background p-4">
            <PoweredByLogo />
          </div>
        )}
      </div>

      {phase >= 3 && (
        <>
          <div className="flex justify-center py-3">
            <ArrowDown className="h-5 w-5 animate-bounce text-accent" />
          </div>
          <div className="animate-fade-in rounded-[24px] border border-border bg-card p-6">
            <p className="mb-4 text-sm font-semibold">
              {phase >= 4 ? "3 matching offers · Customer engaging" : "Finding offers..."}
            </p>
            <div className="space-y-2">
              {offers.slice(0, phase >= 4 ? 3 : 1).map((offer) => (
                <div
                  key={offer.name}
                  className="flex items-center justify-between rounded-xl border border-border px-4 py-3"
                >
                  <span className="text-sm font-medium">{offer.name}</span>
                  <span className="font-mono text-sm font-bold text-accent">{offer.revenue}</span>
                </div>
              ))}
            </div>
            {phase >= 4 && (
              <p className="mt-4 text-center text-[13px] font-semibold text-success">
                Traffic partner earns €45.10 per conversion
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
