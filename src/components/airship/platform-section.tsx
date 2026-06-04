"use client";

import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { useLanguage } from "@/contexts/language-context";

type Tab = "INTEGRATE" | "MATCH" | "MEASURE";

function TabLabel({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-8 w-[3px] bg-[#5B47FB]" />
      <span className="text-[12px] font-bold tracking-[0.15em] text-[#5B47FB]">{label}</span>
    </div>
  );
}

function StatBlock({
  metric,
  label,
  description,
  footnote,
}: {
  metric: string;
  label: string;
  description: string;
  footnote: string;
}) {
  return (
    <div className="mt-10 border-t border-[#e5e5e5] pt-8">
      <div className="grid gap-6 sm:grid-cols-[120px_1fr]">
        <div>
          <p className="text-[42px] font-bold leading-none tracking-tight">{metric}</p>
          <p className="mt-1 text-[14px] font-medium text-[#333]">{label}</p>
        </div>
        <p className="text-[14px] leading-[1.65] text-[#555]">{description}</p>
      </div>
      <p className="mt-3 text-[11px] italic text-[#888]">{footnote}</p>
    </div>
  );
}

export function PlatformSection({
  active,
  onTabChange,
}: {
  active: Tab;
  onTabChange: (tab: Tab) => void;
}) {
  const { t } = useLanguage();
  const p = t.platform;
  const tabs: Tab[] = ["INTEGRATE", "MATCH", "MEASURE"];
  const tabLabels = { INTEGRATE: p.tabs.integrate, MATCH: p.tabs.match, MEASURE: p.tabs.measure };

  const integrateVisual = (
    <div className="relative aspect-square w-full max-w-[560px] justify-self-center overflow-hidden rounded-sm bg-[#0a1628] lg:max-w-none">
      <div className="absolute left-0 right-0 top-1/2 z-0 border-t border-dashed border-white/15" />
      <div className="absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-[#5B47FB]/60 bg-[#141e2e] p-5 shadow-2xl sm:w-[320px]">
        <p className="text-[15px] font-semibold text-white">{p.integrate.formSubmitted}</p>
        <div className="mt-4 flex items-center gap-3">
          <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded bg-[#2a3545]">
            <Image src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=144&h=144&fit=crop" alt="" fill className="object-cover" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-medium text-white">{p.integrate.energyQuote}</p>
            <div className="mt-2 h-2 w-full rounded bg-[#2a3545]" />
            <div className="mt-1.5 h-2 w-2/3 rounded bg-[#2a3545]" />
          </div>
        </div>
        <p className="mt-4 text-[10px] text-[#a89bff]">&lt;script src=&quot;{BRAND.toLowerCase()}.js&quot;&gt;&lt;/script&gt;</p>
      </div>
    </div>
  );

  const matchVisual = (
    <div className="relative aspect-square w-full max-w-[560px] justify-self-center overflow-hidden rounded-sm bg-[#0a1628] lg:max-w-none">
      <div className="absolute bottom-8 left-8 z-10 h-[180px] w-[180px] overflow-hidden rounded-full border-4 border-[#0a1628] sm:h-[220px] sm:w-[220px]">
        <Image src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=440&h=440&fit=crop" alt="" fill className="object-cover" />
      </div>
      <div className="absolute right-[32%] top-[32%] z-10 h-3 w-3 rounded-full bg-[#5B47FB]" />
      <div className="absolute right-[8%] top-[22%] z-10 w-[240px] rounded-lg border border-[#5B47FB]/50 bg-[#141e2e] p-4 shadow-xl sm:w-[260px]">
        <span className="inline-block rounded bg-[#1e3a5f] px-2 py-0.5 text-[9px] font-bold tracking-wider text-[#a89bff]">{p.match.matchedBadge}</span>
        <p className="mt-2 text-[13px] leading-[1.5] text-white/90">{p.match.matchedOffer}</p>
      </div>
    </div>
  );

  const measureVisual = (
    <div className="relative aspect-square w-full max-w-[560px] justify-self-center overflow-hidden rounded-sm bg-[#0a1628] lg:max-w-none">
      <div className="absolute left-[8%] top-[12%] z-10 w-[260px] rounded-xl border border-white/10 bg-[#141e2e]/90 p-4 backdrop-blur-sm">
        <p className="text-[12px] font-semibold text-white">{p.measure.feature1Title}</p>
        <p className="mt-1 text-[11px] leading-[1.5] text-white/60">{p.measure.matchingCard}</p>
      </div>
      <div className="absolute bottom-[28%] right-[6%] z-10 w-[240px] rounded-xl border border-white/10 bg-[#141e2e]/90 p-4 backdrop-blur-sm">
        <p className="text-[12px] font-semibold text-white">{p.measure.feature2Title}</p>
        <p className="mt-1 text-[11px] leading-[1.45] text-white/60">{p.measure.creativeCard}</p>
      </div>
    </div>
  );

  const content = {
    INTEGRATE: (
      <>
        <TabLabel label={p.tabs.integrate} />
        <h3 className="mt-6 text-[clamp(1.75rem,3vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.02em]">{p.integrate.headline}</h3>
        <p className="mt-5 text-[15px] leading-[1.7] text-[#333]">{p.integrate.body}</p>
        <button type="button" className="mt-7 inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.1em] text-[#0a0a0a] transition hover:gap-3">
          {t.common.learnMore}<ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
        </button>
        <StatBlock metric={p.integrate.statMetric} label={p.integrate.statLabel} description={p.integrate.statDesc} footnote={t.common.illustrative} />
      </>
    ),
    MATCH: (
      <>
        <TabLabel label={p.tabs.match} />
        <h3 className="mt-6 text-[clamp(1.75rem,3vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.02em]">{p.match.headline}</h3>
        <p className="mt-5 text-[15px] leading-[1.7] text-[#333]">{p.match.body}</p>
        <button type="button" className="mt-7 inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.1em] text-[#0a0a0a] transition hover:gap-3">
          {t.common.learnMore}<ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
        </button>
        <StatBlock metric={p.match.statMetric} label={p.match.statLabel} description={p.match.statDesc} footnote={t.common.illustrative} />
      </>
    ),
    MEASURE: (
      <>
        <TabLabel label={p.tabs.measure} />
        <h3 className="mt-6 text-[clamp(1.75rem,3vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.02em]">{p.measure.headline}</h3>
        <p className="mt-5 text-[15px] leading-[1.7] text-[#333]">{p.measure.body}</p>
        <button type="button" className="mt-7 inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.1em] text-[#0a0a0a] transition hover:gap-3">
          {t.common.learnMore}<ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
        </button>
        <div className="mt-10 border-t border-[#e5e5e5] pt-8">
          <p className="text-[11px] font-bold tracking-[0.2em] text-[#666]">{p.measure.intelligenceLabel}</p>
          <h4 className="mt-3 text-[20px] font-bold leading-[1.2] tracking-[-0.02em]">{p.measure.intelligenceTitle}</h4>
          <p className="mt-4 text-[14px] leading-[1.65] text-[#555]">{p.measure.intelligenceBody}</p>
        </div>
        <div className="mt-8 space-y-0 border-t border-[#e5e5e5]">
          {[
            { title: p.measure.feature1Title, desc: p.measure.feature1Desc },
            { title: p.measure.feature2Title, desc: p.measure.feature2Desc },
          ].map((item) => (
            <div key={item.title} className="border-b border-[#e5e5e5] py-5 last:border-0">
              <div className="flex gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#5B47FB]" />
                <div>
                  <p className="text-[14px] font-bold">{item.title}</p>
                  <p className="mt-1 text-[13px] leading-[1.6] text-[#555]">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </>
    ),
  };

  const visuals = { INTEGRATE: integrateVisual, MATCH: matchVisual, MEASURE: measureVisual };

  return (
    <section className="relative z-10 bg-white text-[#0a0a0a]">
      <div className="mx-auto max-w-[900px] px-5 pb-16 pt-20 text-center sm:px-8 sm:pt-24">
        <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.02em]">{p.sectionTitle}</h2>
        <p className="mx-auto mt-7 max-w-[680px] text-[15px] leading-[1.7] text-[#333]">{p.sectionSub}</p>
        <div className="mt-10 inline-flex flex-wrap items-center justify-center gap-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => onTabChange(tab)}
              className={
                active === tab
                  ? "rounded-full bg-[#0a1628] px-8 py-3.5 text-[12px] font-bold tracking-[0.08em] text-white transition"
                  : "rounded-full border border-[#0a0a0a] bg-white px-8 py-3.5 text-[12px] font-bold tracking-[0.08em] text-[#0a0a0a] transition hover:bg-[#fafafa]"
              }
            >
              {tabLabels[tab]}
            </button>
          ))}
        </div>
      </div>
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 pb-24 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:pb-32">
        <div key={active} className="animate-fade-in">{visuals[active]}</div>
        <div key={`${active}-content`} className="max-w-[480px] animate-fade-in justify-self-center lg:justify-self-start">{content[active]}</div>
      </div>
    </section>
  );
}

export type { Tab };
