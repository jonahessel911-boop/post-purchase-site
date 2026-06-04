"use client";

import { Sparkles, Shield, BarChart3, Zap, Lock, Layout } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PageVisualType } from "@/lib/pages/types";

export function ProductPageVisual({
  type,
  title,
  className,
}: {
  type: PageVisualType;
  title: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c1520] shadow-[0_32px_64px_rgba(0,0,0,0.45)]",
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#5B47FB]/20 via-transparent to-transparent" />
      <div className="relative p-6 sm:p-8">
        <VisualContent type={type} title={title} />
      </div>
    </div>
  );
}

function VisualContent({ type, title }: { type: PageVisualType; title: string }) {
  if (type === "bidding") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold tracking-wider text-[#a89bff]">CAMPAIGN</span>
          <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400">ACTIVE</span>
        </div>
        <p className="text-[18px] font-bold text-white">{title}</p>
        <div className="grid grid-cols-2 gap-3">
          <MetricPill label="Max CPC" value="€2.40" />
          <MetricPill label="Daily budget" value="€500" />
        </div>
        <div className="rounded-lg bg-[#141e2e] p-4">
          <div className="mb-2 flex justify-between text-[11px] text-white/50">
            <span>Pacing today</span>
            <span>68%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[68%] rounded-full bg-[#5B47FB]" />
          </div>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-white/60">
          <BarChart3 className="h-3.5 w-3.5 text-[#a89bff]" />
          Bid × predicted conversion ranking
        </div>
      </div>
    );
  }

  if (type === "matching") {
    return (
      <div className="space-y-4">
        <span className="inline-flex items-center gap-1 rounded bg-emerald-900/40 px-2 py-0.5 text-[9px] font-bold tracking-wider text-emerald-400">
          <Sparkles className="h-2.5 w-2.5" /> MATCHED
        </span>
        <p className="text-[16px] font-semibold leading-snug text-white">
          Highest expected value offer selected in 3ms
        </p>
        <div className="rounded-lg border border-[#5B47FB]/40 bg-[#141e2e] p-3">
          <p className="text-[12px] text-white/80">bid × conversion = rank #1</p>
          <p className="mt-1 text-[11px] text-[#a89bff]">Green Energy Fixed · €2.10 EV</p>
        </div>
      </div>
    );
  }

  if (type === "tracking") {
    return (
      <div className="space-y-4">
        <p className="text-[11px] font-bold tracking-wider text-[#a89bff]">POSTBACK FLOW</p>
        <div className="space-y-2">
          {["Click (click_id)", "Landing page", "Conversion", "S2S postback"].map((step, i) => (
            <div key={step} className="flex items-center gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#5B47FB]/30 text-[10px] font-bold text-white">
                {i + 1}
              </span>
              <span className="text-[13px] text-white/85">{step}</span>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-emerald-400">✓ Closed-loop CPL / ROAS</p>
      </div>
    );
  }

  if (type === "privacy") {
    return (
      <div className="space-y-4">
        <Lock className="h-8 w-8 text-[#a89bff]" />
        <p className="text-[16px] font-semibold text-white">GDPR-first consent</p>
        <div className="rounded-lg bg-[#141e2e] p-3 text-[12px] leading-relaxed text-white/75">
          Explicit opt-in before any offer is shown. Data minimization by design.
        </div>
      </div>
    );
  }

  if (type === "safety") {
    return (
      <div className="space-y-4">
        <Shield className="h-8 w-8 text-[#a89bff]" />
        <p className="text-[16px] font-semibold text-white">Moderated inventory</p>
        <div className="flex flex-wrap gap-2">
          {["Reviewed", "Brand-safe", "Category controls"].map((tag) => (
            <span key={tag} className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] font-medium text-white/70">
              {tag}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (type === "creative") {
    return (
      <div className="space-y-3">
        <span className="text-[10px] font-bold tracking-wider text-[#a89bff]">AI CREATIVE</span>
        <div className="rounded-lg bg-white/10 p-3">
          <div className="h-16 rounded bg-gradient-to-r from-[#5B47FB]/40 to-[#4B39E8]/20" />
          <p className="mt-2 text-[12px] font-medium text-white">Native offer card</p>
          <p className="text-[10px] text-white/50">Auto-generated · on-brand</p>
        </div>
      </div>
    );
  }

  if (type === "placement") {
    return (
      <div className="space-y-3">
        <Layout className="h-7 w-7 text-[#a89bff]" />
        <p className="text-[15px] font-semibold text-white">Thank-you page placement</p>
        <div className="rounded-lg border border-dashed border-white/20 p-4 text-center text-[11px] text-white/40">
          [ Native offer card renders here ]
        </div>
      </div>
    );
  }

  if (type === "audience" || type === "solution") {
    return (
      <div className="space-y-4">
        <Zap className="h-8 w-8 text-[#a89bff]" />
        <p className="text-[16px] font-semibold leading-snug text-white">{title}</p>
        <p className="text-[13px] leading-relaxed text-white/60">
          Post-fill commerce · peak intent · performance pricing
        </p>
      </div>
    );
  }

  if (type === "conversion") {
    return (
      <div className="space-y-3">
        <p className="text-[11px] font-bold tracking-wider text-[#a89bff]">CONVERSION GOAL</p>
        <p className="text-[20px] font-bold text-white">{title}</p>
        <p className="text-[12px] text-white/60">Tracked via click_id postback</p>
      </div>
    );
  }

  // integrate default
  return (
    <div className="space-y-3">
      <p className="text-[14px] font-semibold text-white">Form submitted ✓</p>
      <div className="rounded-lg bg-[#141e2e] p-3 font-mono text-[10px] text-[#a89bff]">
        &lt;script src=&quot;relyo.js&quot;&gt;&lt;/script&gt;
      </div>
      <p className="text-[11px] text-white/50">One tag · live in a day</p>
    </div>
  );
}

function MetricPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-[#141e2e] px-3 py-2">
      <p className="text-[10px] text-white/45">{label}</p>
      <p className="text-[14px] font-bold text-white">{value}</p>
    </div>
  );
}

function ProductPageInPageNav({
  items,
  label,
}: {
  items: { id: string; title: string }[];
  label: string;
}) {
  return (
    <nav className="rounded-xl border border-[#e5e5e5] bg-[#fafafa] p-4 lg:sticky lg:top-24">
      <p className="mb-3 text-[10px] font-bold tracking-[0.12em] text-[#888]">{label}</p>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="block text-[13px] font-medium text-[#444] transition hover:text-[#5B47FB]"
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export { ProductPageInPageNav };
