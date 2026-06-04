"use client";

import { useEffect, useState } from "react";
import { TrendingUp, MousePointerClick } from "lucide-react";

export function AdPlatformVisual() {
  const [clicks, setClicks] = useState(3847);
  const [conversions, setConversions] = useState(482);

  useEffect(() => {
    const interval = setInterval(() => {
      setClicks((c) => c + Math.floor(Math.random() * 5 + 1));
      if (Math.random() > 0.6) setConversions((c) => c + 1);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="overflow-hidden rounded-[28px] border border-border bg-card shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
      <div className="border-b border-border px-6 py-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">Summer Energy Push</p>
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse-dot" />
            Campaign live
          </span>
        </div>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-border bg-background p-5">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted">
              <MousePointerClick className="h-3.5 w-3.5" />
              Clicks arriving
            </div>
            <p className="mt-2 font-mono text-3xl font-bold">{clicks.toLocaleString()}</p>
            <div className="mt-2 flex items-center gap-1 text-[12px] text-success">
              <TrendingUp className="h-3.5 w-3.5" />
              Real-time
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-background p-5">
            <div className="text-[11px] uppercase tracking-wider text-muted">CPC</div>
            <p className="mt-2 font-mono text-3xl font-bold">€3.29</p>
            <p className="mt-2 text-[12px] text-muted">Pure performance</p>
          </div>
        </div>
        <div className="mt-4 rounded-2xl border border-border bg-background p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Conversions</span>
            <span className="font-mono text-xl font-bold text-accent">{conversions}</span>
          </div>
          <div className="mt-3 flex items-end gap-1 h-10">
            {[35, 48, 42, 58, 52, 68, 62, 78, 72, 84].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm bg-accent transition-all duration-700"
                style={{ height: `${h}%`, opacity: 0.15 + i * 0.085 }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
