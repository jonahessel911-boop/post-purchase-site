"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronRight, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/language-context";

function NotificationsVisual() {
  const { t } = useLanguage();
  const c = t.advantage.cards.exclusive;
  return (
    <div className="flex h-full flex-col bg-[#0a1628] p-5">
      <div className="rounded-full px-4 py-2.5 text-center text-[11px] font-semibold text-white" style={{ background: "linear-gradient(90deg, #5B47FB, #4B39E8)" }}>
        <span className="inline-flex items-center gap-1.5"><Shield className="h-3 w-3" />{c.notif}</span>
      </div>
      <div className="relative mx-auto mt-4 flex flex-1 flex-col items-center">
        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/10" />
        <div className="relative z-10 mt-2 w-full max-w-[200px] rounded-lg bg-[#1a2535] px-3 py-2.5">
          <p className="text-[10px] font-semibold text-white/90">{c.thankYou}</p>
          <p className="mt-0.5 text-[9px] text-white/40">{c.placement}</p>
        </div>
        <div className="relative z-10 mt-3 w-full max-w-[200px] rounded-lg bg-[#1a2535] px-3 py-2.5">
          <p className="text-[9px] font-bold tracking-wider text-[#a89bff]">OFFER</p>
          <p className="mt-1 text-[10px] leading-[1.4] text-white/75">{c.offer}</p>
        </div>
      </div>
    </div>
  );
}

function CustomerVisual() {
  return (
    <div className="relative flex h-full items-center justify-center bg-[#c8c4bc] p-8">
      <div className="absolute left-6 top-6 h-8 w-8 border-l-2 border-t-2 border-white/60" />
      <div className="absolute right-6 top-6 h-8 w-8 border-r-2 border-t-2 border-white/60" />
      <div className="absolute bottom-6 left-6 h-8 w-8 border-b-2 border-l-2 border-white/60" />
      <div className="absolute bottom-6 right-6 h-8 w-8 border-b-2 border-r-2 border-white/60" />
      <div className="relative h-[220px] w-[220px] overflow-hidden rounded-full sm:h-[260px] sm:w-[260px]">
        <Image src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=520&h=520&fit=crop" alt="" fill className="object-cover" />
      </div>
    </div>
  );
}

function ChartVisual() {
  const bars = [45, 72, 58, 88, 52];
  return (
    <div className="relative flex h-full items-end justify-center overflow-hidden px-8 pb-10 pt-8" style={{ background: "linear-gradient(135deg, #5B47FB 0%, #4B39E8 50%, #3d2ec4 100%)" }}>
      <div className="relative z-10 flex items-end gap-3 sm:gap-4">
        {bars.map((h, i) => (
          <div key={i} className="w-8 rounded-t-sm bg-white/25 sm:w-10" style={{ height: `${h * 2}px` }} />
        ))}
      </div>
    </div>
  );
}

export function AdvantageSection() {
  const { t } = useLanguage();
  const cards = [
    { ...t.advantage.cards.exclusive, visual: "notifications" as const },
    { ...t.advantage.cards.intent, visual: "customer" as const },
    { ...t.advantage.cards.performance, visual: "chart" as const },
  ];

  return (
    <section id="advantage" className="relative z-10 bg-[#020810] py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-2 text-[11px] font-bold tracking-[0.15em] text-white/50">
              <ChevronRight className="h-3.5 w-3.5" />
              {t.advantage.eyebrow}
            </div>
            <h2 className="whitespace-pre-line text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white">
              {t.advantage.title}
            </h2>
          </div>
          <button type="button" className="inline-flex shrink-0 items-center gap-2 self-start text-[11px] font-bold tracking-[0.1em] text-white/70 transition hover:text-white sm:self-auto">
            {t.advantage.cta}
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
        <div className="mt-12 grid items-start gap-5 sm:grid-cols-3 sm:gap-4">
          {cards.map((card) => (
            <div key={card.title} className={cn("group cursor-pointer overflow-hidden rounded-2xl bg-white", "transition-all duration-500 ease-out", "hover:z-10 hover:scale-[1.03] hover:shadow-[0_24px_60px_rgba(0,0,0,0.4)]")}>
              <div className="aspect-[4/5] overflow-hidden">
                {card.visual === "notifications" && <NotificationsVisual />}
                {card.visual === "customer" && <CustomerVisual />}
                {card.visual === "chart" && <ChartVisual />}
              </div>
              <div className="bg-white px-6 pb-6 pt-5 transition-all duration-500 ease-out group-hover:pb-8">
                <h3 className="text-[17px] font-bold leading-snug text-[#0a0a0a] sm:text-[18px]">{card.title}</h3>
                <div className={cn("grid transition-all duration-500 ease-out", "grid-rows-[0fr] opacity-0", "group-hover:grid-rows-[1fr] group-hover:opacity-100")}>
                  <div className="overflow-hidden">
                    <p className="pt-3 text-[14px] leading-[1.65] text-[#555]">{card.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
