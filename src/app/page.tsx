"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import {
  PlatformSection,
  type Tab,
} from "@/components/airship/platform-section";
import { IndustriesSection } from "@/components/airship/industries-section";
import { AdvantageSection } from "@/components/airship/advantage-section";
import { PartnerEcosystemSection } from "@/components/airship/partner-ecosystem";
import { ResourcesSection } from "@/components/airship/resources-section";
import { AirshipHeader } from "@/components/airship/header";
import { AirshipFooter } from "@/components/airship/footer";
import { HeroRotatingHeadline } from "@/components/airship/hero-rotating-headline";
import { useLanguage } from "@/contexts/language-context";
import { BRAND } from "@/lib/brand";

export default function MarketingPage() {
  const [activeTab, setActiveTab] = useState<Tab>("INTEGRATE");
  const { t } = useLanguage();

  const logos = Array.from({ length: 8 }, (_, i) => ({
    name: `${t.common.yourLogoHere} ${i + 1}`,
  }));

  return (
    <div className="relative min-h-screen bg-[#020810] font-sans text-white">
      <div className="relative z-50 flex items-center justify-center bg-[#5B47FB] px-5 py-2.5 text-[13px] font-medium text-white sm:px-8">
        <button type="button" className="inline-flex items-center gap-2 transition hover:gap-3">
          {t.utilityBar.text}
          <span className="opacity-80">→</span>
          {t.utilityBar.cta}
        </button>
      </div>

      <AirshipHeader />

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#020810] via-[#041018] to-[#062030]" />
          <div
            className="absolute bottom-0 left-1/2 h-[420px] w-[140%] -translate-x-1/2 rounded-[100%] opacity-80"
            style={{
              background:
                "radial-gradient(ellipse at center bottom, rgba(91,71,251,0.45) 0%, rgba(75,57,232,0.2) 35%, transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-[120px] left-1/2 h-[2px] w-[80%] -translate-x-1/2"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(91,71,251,0.5) 20%, rgba(91,71,251,0.9) 50%, rgba(91,71,251,0.5) 80%, transparent)",
              boxShadow: "0 0 40px rgba(91,71,251,0.4)",
            }}
          />
        </div>

        <div className="relative mx-auto grid max-w-[1400px] items-center gap-8 px-5 pb-32 pt-10 lg:grid-cols-[1fr_1.1fr] lg:gap-4 lg:px-12 lg:pb-40 lg:pt-6">
          <div className="max-w-[560px]">
            <HeroRotatingHeadline
              prefix={t.hero.h1Prefix}
              words={t.hero.h1Words}
              className="text-[clamp(2.4rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.02em]"
            />
            <p className="mt-7 max-w-[480px] text-[15px] leading-[1.65] text-white/75">
              {t.hero.sub}
            </p>
            <button
              type="button"
              className="mt-8 inline-flex items-center gap-2 text-[13px] font-bold tracking-[0.08em] text-[#5B47FB] transition hover:gap-3"
            >
              {t.hero.cta}
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
            </button>
          </div>

          <div className="relative mx-auto h-[520px] w-full max-w-[620px] lg:mx-0 lg:h-[580px]">
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 620 580" fill="none">
              <ellipse cx="310" cy="290" rx="280" ry="240" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="4 6" />
              <ellipse cx="310" cy="290" rx="220" ry="190" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              <path d="M80 200 Q310 80 540 320" stroke="rgba(255,255,255,0.15)" strokeWidth="1" fill="none" />
              <path d="M540 180 Q310 400 100 380" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none" />
            </svg>

            <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
              <div className="relative h-[440px] w-[220px] overflow-hidden rounded-[36px] border-[3px] border-[#1a2530] bg-[#0a1018] shadow-[0_40px_80px_rgba(0,0,0,0.6)]">
                <div className="absolute left-1/2 top-3 z-20 h-[22px] w-[80px] -translate-x-1/2 rounded-full bg-black" />
                <Image
                  src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=440&h=880&fit=crop&crop=entropy"
                  alt={t.hero.mobileAlt}
                  width={220}
                  height={440}
                  className="h-full w-full object-cover"
                  priority
                />
              </div>
            </div>

            <div className="absolute left-0 top-[60px] z-20 w-[210px] rounded-xl border border-white/10 bg-[#0c1520]/85 p-3.5 backdrop-blur-md">
              <span className="inline-block rounded bg-[#1e3a5f] px-2 py-0.5 text-[9px] font-bold tracking-wider text-[#a89bff]">
                {t.hero.matched}
              </span>
              <p className="mt-2 text-[11px] leading-[1.5] text-white/80">{t.hero.matchedCard}</p>
            </div>

            <div className="absolute right-0 top-[30px] z-20 w-[230px] overflow-hidden rounded-xl border border-white/10 bg-[#0c1520]/90 backdrop-blur-md">
              <div className="relative h-[90px] w-full">
                <Image
                  src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=460&h=200&fit=crop"
                  alt={t.hero.offerAlt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-3.5">
                <p className="text-[11px] leading-[1.45] text-white/85">{t.hero.offerCard}</p>
              </div>
            </div>

            <div className="absolute bottom-[80px] right-[-10px] z-20 w-[200px] rounded-xl border border-white/10 bg-[#0c1520]/85 p-3.5 backdrop-blur-md">
              <div className="flex items-start gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1a3050]">
                  <span className="text-[10px] font-bold text-[#a89bff]">€</span>
                </div>
                <div>
                  <p className="text-[11px] font-semibold leading-tight">{t.hero.revenueTitle}</p>
                  <p className="mt-0.5 text-[10px] text-white/50">{t.hero.revenueSub}</p>
                </div>
              </div>
            </div>

            <div className="absolute right-[-30px] top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-2 lg:flex">
              <span
                className="text-[10px] font-semibold tracking-[0.25em] text-white/50"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                {t.hero.verticalLabel}
              </span>
              <ArrowDown className="h-3.5 w-3.5 text-white/40" strokeWidth={1.5} />
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/[0.06] bg-[#020810] pb-10 pt-8">
        <p className="mb-8 text-center text-[13px] text-white/50">{t.logoWall.caption}</p>
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-10 gap-y-6 px-5 sm:gap-x-14">
          {logos.map((logo) => (
            <span
              key={logo.name}
              className="whitespace-nowrap rounded-lg border border-dashed border-white/15 px-4 py-2 text-[12px] font-medium tracking-wide text-white/30"
            >
              {logo.name}
            </span>
          ))}
        </div>
      </section>

      <PlatformSection active={activeTab} onTabChange={setActiveTab} />
      <IndustriesSection />
      <AdvantageSection />
      <PartnerEcosystemSection />
      <ResourcesSection />
      <AirshipFooter />

      <div className="fixed bottom-6 right-6 z-50 flex items-end gap-3">
        <div className="hidden rounded-xl bg-white px-4 py-3 shadow-xl sm:block">
          <p className="text-[13px] font-medium text-[#0a0a0a]">{t.chat.title}</p>
          <p className="text-[12px] text-[#666]">{t.chat.sub}</p>
        </div>
        <button
          type="button"
          className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-[#5B47FB] shadow-lg transition hover:bg-[#4B39E8]"
        >
          <Image src="/logo.png" alt={BRAND} width={28} height={28} className="object-contain" />
        </button>
      </div>
    </div>
  );
}
