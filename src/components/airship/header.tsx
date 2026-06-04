"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ArrowUpRight, Menu, X, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/airship/brand-logo";
import { LanguageSwitcher } from "@/components/airship/language-switcher";
import { useLanguage } from "@/contexts/language-context";
import { navTitle } from "@/lib/i18n/get-page";
import {
  platformForPublishers,
  platformForAdvertisers,
} from "@/lib/navigation";
import type { Translations } from "@/lib/i18n/translations/en";

function platformMenuTitle(href: string, t: Translations, fallback: string) {
  const titles: Record<string, string> = {
    "/platform/monetize-the-thank-you-page": t.platformMenu.earnMoney,
    "/platform/native-offer-creative": t.platformMenu.extraValue,
    "/platform/publishers": t.platformMenu.freeFormSoftware,
    "/platform/post-fill-moment": t.platformMenu.highestIntent,
    "/platform/confirmation-page": t.platformMenu.momentOfTransaction,
    "/platform/performance-bidding": t.platformMenu.payPerClick,
  };
  return titles[href] ?? navTitle(t, href, fallback);
}

function CaseStudyPlaceholder({ label }: { label: string }) {
  return (
    <div className="flex min-h-[72px] items-center justify-center rounded-lg border border-dashed border-[#d0d0d0] bg-[#fafafa] px-4 py-5">
      <p className="text-[12px] font-semibold tracking-[0.08em] text-[#999]">{label}</p>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6 border-b border-[#0a0a0a] pb-2">
      <p className="text-[10px] font-bold tracking-[0.14em] text-[#0a0a0a]">{children}</p>
    </div>
  );
}

function PlatformFeatureLink({
  icon: Icon,
  title,
  href,
}: {
  icon: LucideIcon;
  title: string;
  href: string;
}) {
  return (
    <Link href={href} className="group flex gap-3 rounded-lg py-3 text-left transition hover:bg-[#f5f5f5]">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center">
        <Icon className="h-[18px] w-[18px] text-[#5B47FB]" strokeWidth={1.5} />
      </div>
      <p className="text-[13px] font-bold leading-snug text-[#0a0a0a] group-hover:text-[#5B47FB]">{title}</p>
    </Link>
  );
}

type OpenMenu = "platform" | "solutions" | null;

export function AirshipHeader() {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useLanguage();

  const navItems = [
    { label: t.nav.whyBrand, href: "/#advantage" },
    { label: t.nav.platform, href: "/platform/monetize-the-thank-you-page", menu: "platform" as const },
    { label: t.nav.solutions, href: "/solutions/monetize-forms", menu: "solutions" as const },
    { label: t.nav.resources, href: "/#resources" },
    { label: t.nav.pricing, href: "/#pricing" },
    { label: t.nav.company, href: "/#company" },
  ];

  function SolutionsMegaMenu() {
    const pub = t.publishersCta;
    const adv = t.advertisersCta;
    return (
      <div className="animate-slide-down border-t border-[#e5e5e5] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
        <div className="mx-auto max-w-[1400px] px-8 py-10">
          <SectionLabel>{t.navSections.forPublishers}</SectionLabel>
          <div className="max-w-[560px]">
            <p className="text-[16px] font-semibold leading-[1.55] text-[#0a0a0a] sm:text-[17px]">
              {pub.body}
            </p>
            <Link
              href="/solutions/publishers/demo"
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#5B47FB] px-6 py-3 text-[12px] font-bold tracking-[0.08em] text-white transition hover:bg-[#4B39E8]"
              onClick={() => setOpenMenu(null)}
            >
              {pub.button}
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
            </Link>
          </div>

          <div className="mt-10">
            <SectionLabel>{t.navSections.forAdvertisers}</SectionLabel>
            <div className="max-w-[560px]">
              <p className="text-[16px] font-semibold leading-[1.55] text-[#0a0a0a] sm:text-[17px]">
                {adv.body}
              </p>
              <Link
                href="/solutions/advertisers/demo"
                className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#5B47FB] px-6 py-3 text-[12px] font-bold tracking-[0.08em] text-white transition hover:bg-[#4B39E8]"
                onClick={() => setOpenMenu(null)}
              >
                {adv.button}
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  function PlatformMegaMenu() {
    return (
      <div className="animate-slide-down border-t border-[#e5e5e5] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-0 px-8 py-10 lg:grid-cols-[1fr_300px] lg:gap-12">
          <div>
            <SectionLabel>{t.navSections.platformForPublishers}</SectionLabel>
            <div className="space-y-1">
              {platformForPublishers.map((f) => (
                <PlatformFeatureLink
                  key={f.href}
                  icon={f.icon!}
                  title={platformMenuTitle(f.href, t, f.title)}
                  href={f.href}
                />
              ))}
            </div>

            <div className="mt-10">
              <SectionLabel>{t.navSections.forAdvertisers}</SectionLabel>
              <div className="space-y-1">
                {platformForAdvertisers.map((f) => (
                  <PlatformFeatureLink
                    key={f.href}
                    icon={f.icon!}
                    title={platformMenuTitle(f.href, t, f.title)}
                    href={f.href}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-[#e5e5e5] pt-8 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <SectionLabel>{t.navSections.caseStudiesPublishers}</SectionLabel>
            <div className="space-y-3">
              <CaseStudyPlaceholder label={t.platformMenu.caseStudyPlaceholder} />
              <CaseStudyPlaceholder label={t.platformMenu.caseStudyPlaceholder} />
            </div>

            <div className="mt-10">
              <SectionLabel>{t.navSections.caseStudiesAdvertisers}</SectionLabel>
              <div className="space-y-3">
                <CaseStudyPlaceholder label={t.platformMenu.caseStudyPlaceholder} />
                <CaseStudyPlaceholder label={t.platformMenu.caseStudyPlaceholder} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <header className="relative z-50 bg-[#020810]" onMouseLeave={() => setOpenMenu(null)}>
      <div className="mx-auto flex h-[60px] max-w-[1400px] items-center px-5 sm:px-8 lg:px-12">
        <div className="flex flex-1 items-center">
          <BrandLogo />
        </div>

        <nav className="hidden items-center gap-4 md:flex lg:gap-6 xl:gap-7">
          {navItems.map((item) => {
            const isActive = openMenu === item.menu;
            if (item.menu) {
              return (
                <button
                  key={item.label}
                  type="button"
                  onMouseEnter={() => setOpenMenu(item.menu!)}
                  className={cn(
                    "whitespace-nowrap text-[10px] font-semibold tracking-[0.1em] transition lg:text-[11px] lg:tracking-[0.12em]",
                    isActive ? "text-[#5B47FB]" : "text-white/90 hover:text-white"
                  )}
                >
                  {item.label}
                </button>
              );
            }
            return (
              <Link
                key={item.label}
                href={item.href}
                onMouseEnter={() => setOpenMenu(null)}
                className="whitespace-nowrap text-[10px] font-semibold tracking-[0.1em] text-white/90 transition hover:text-white lg:text-[11px] lg:tracking-[0.12em]"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-3 sm:gap-4">
          <LanguageSwitcher className="hidden sm:flex" />
          <Search className="hidden h-[18px] w-[18px] text-white/80 md:block" strokeWidth={1.75} />
          <button type="button" className="hidden text-[11px] font-semibold tracking-[0.12em] text-white/90 sm:block">
            {t.common.login}
          </button>
          <button
            type="button"
            className="hidden rounded-full bg-[#5B47FB] px-5 py-2.5 text-[11px] font-bold tracking-[0.06em] text-white transition hover:bg-[#4B39E8] sm:inline-flex"
          >
            {t.common.bookDemo}
          </button>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {openMenu && (
        <div className="absolute left-0 right-0 top-full hidden md:block" onMouseEnter={() => setOpenMenu(openMenu)}>
          {openMenu === "platform" && <PlatformMegaMenu />}
          {openMenu === "solutions" && <SolutionsMegaMenu />}
        </div>
      )}

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#020810] px-5 py-4 md:hidden">
          <div className="mb-4">
            <LanguageSwitcher />
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block w-full rounded-lg px-3 py-3 text-left text-[13px] font-semibold tracking-wide text-white/90 transition hover:bg-white/5 hover:text-white"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
            <button type="button" className="block w-full py-2 text-[13px] font-semibold text-white/90">
              {t.common.login}
            </button>
            <button type="button" className="w-full rounded-full bg-[#5B47FB] py-3 text-[11px] font-bold tracking-[0.06em] text-white">
              {t.common.bookDemo}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
