"use client";

import { useEffect, useState } from "react";
import { Card, Button, StatusDot } from "@/components/ui";
import { PoweredByLogo } from "@/components/layout/brand-logo";
import { cn } from "@/lib/utils";
import { CheckCircle2, Loader2, ArrowDown } from "lucide-react";

const offers = [
  { name: "Roadside Assistance", revenue: "€8.40" },
  { name: "Fuel Card", revenue: "€12.20" },
  { name: "Car Financing", revenue: "€24.50" },
];

export function PublisherDemo() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 1500),
      setTimeout(() => setPhase(2), 3000),
      setTimeout(() => setPhase(3), 4500),
      setTimeout(() => setPhase(4), 6000),
    ];
    const loop = setInterval(() => {
      setPhase(0);
      timers.forEach(clearTimeout);
      setTimeout(() => setPhase(1), 1500);
      setTimeout(() => setPhase(2), 3000);
      setTimeout(() => setPhase(3), 4500);
      setTimeout(() => setPhase(4), 6000);
    }, 8000);
    return () => {
      timers.forEach(clearTimeout);
      clearInterval(loop);
    };
  }, []);

  return (
    <div className="mx-auto max-w-lg">
      {/* Purchase */}
      <Card className={cn("p-5 transition-all duration-500", phase >= 1 && "border-success/30")}>
        <p className="text-[11px] font-medium uppercase tracking-wider text-muted">Customer buys</p>
        <p className="mt-1 text-lg font-bold">Car Insurance</p>
        {phase >= 1 && (
          <div className="mt-2 flex items-center gap-1.5 text-[12px] text-success">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Purchase confirmed
          </div>
        )}
      </Card>

      <div className="flex justify-center py-4">
        <ArrowDown className={cn("h-5 w-5 text-accent transition-all", phase >= 1 && "animate-bounce")} />
      </div>

      {/* Thank you page */}
      <Card className={cn("p-5 transition-all duration-500", phase >= 2 && "ring-2 ring-accent/20")}>
        <p className="text-[11px] font-medium uppercase tracking-wider text-muted">Thank You Page</p>
        <p className="mt-1 text-sm text-muted">Your car insurance policy is active.</p>
        {phase >= 2 && (
          <div className="mt-4 rounded-xl border border-border bg-background p-4">
            <PoweredByLogo />
            {phase >= 3 && (
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-2 text-[12px]">
                  {phase === 3 ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-accent" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                  )}
                  <span>{phase === 3 ? "Analyzing intent..." : "Intent analyzed"}</span>
                </div>
                {phase >= 3 && phase < 4 && (
                  <div className="flex items-center gap-2 text-[12px]">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-accent" />
                    <span>Finding offers...</span>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </Card>

      {phase >= 4 && (
        <>
          <div className="flex justify-center py-4">
            <ArrowDown className="h-5 w-5 animate-bounce text-accent" />
          </div>
          <Card className="animate-fade-in-up p-5">
            <div className="mb-3 flex items-center gap-2">
              <StatusDot status="active" />
              <p className="text-sm font-semibold">
                <span className="font-mono">3</span> matching offers found
              </p>
            </div>
            <div className="space-y-2">
              {offers.map((offer) => (
                <div
                  key={offer.name}
                  className="flex items-center justify-between rounded-xl border border-border px-4 py-3"
                >
                  <span className="text-sm font-medium">{offer.name}</span>
                  <span className="font-mono text-sm font-semibold text-accent">
                    {offer.revenue}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
