"use client";

import Link from "next/link";
import { ArrowUpRight, Facebook, Linkedin, Youtube, Instagram } from "lucide-react";
import { BrandLogo } from "@/components/airship/brand-logo";
import { useLanguage } from "@/contexts/language-context";

function FooterColumn({
  title,
  links,
  subSection,
}: {
  title: string;
  links: { label: string; href: string }[];
  subSection?: { title: string; links: { label: string; href: string }[] };
}) {
  return (
    <div>
      <p className="mb-4 text-[11px] font-bold tracking-[0.08em] text-white">{title}</p>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="text-[13px] text-white/70 transition hover:text-white">{link.label}</Link>
          </li>
        ))}
      </ul>
      {subSection && (
        <>
          <p className="mb-4 mt-8 text-[11px] font-bold tracking-[0.08em] text-white">{subSection.title}</p>
          <ul className="space-y-2.5">
            {subSection.links.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="text-[13px] text-white/70 transition hover:text-white">{link.label}</Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function ThreadsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.059-6.015-2.77.018-4.958.934-6.50 2.716C4.822 8.617 4.044 10.395 3.99 12.017c.054 1.622.832 3.4 2.261 4.605 1.542 1.782 3.73 2.698 6.50 2.716 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.281-1.684-1.694-.752 2.313-2.065 3.678-3.863 4.058-1.403.3-2.803-.174-3.793-1.244-.955-1.032-1.324-2.563-1.009-4.203.527-2.772 2.807-4.404 5.722-4.404h.158c1.043 0 1.998.178 2.838.527l.377-1.844c-1.034-.386-2.177-.582-3.393-.582-3.753 0-6.695 2.294-7.394 5.903-.412 2.168.078 4.017 1.378 5.207.956.872 2.242 1.274 3.627 1.132 1.614-.17 2.924-.995 3.778-2.384l1.902 1.103c-1.18 2.034-3.195 3.224-5.653 3.497 2.095 1.012 4.599 1.075 7.053-.278 1.908-1.092 3.156-2.903 3.616-5.246.892.515 1.562 1.222 1.968 2.08.747 1.716.808 4.522-1.412 6.698-1.896 1.858-4.363 2.627-7.556 2.65z" />
    </svg>
  );
}

export function AirshipFooter({ variant = "default" }: { variant?: "default" | "advertiser" | "publisher" }) {
  const { t } = useLanguage();
  const c = t.footer.columns;

  const pricingTitle =
    variant === "advertiser"
      ? t.footer.pricingTitleAdvertiser
      : variant === "publisher"
        ? t.footer.pricingTitle
        : t.footer.pricingTitle;

  const pricingSub =
    variant === "advertiser" ? t.footer.pricingSubAdvertiser : t.footer.pricingSub;

  const signupHref =
    variant === "advertiser"
      ? "/signup?type=advertiser"
      : variant === "publisher"
        ? "/signup?type=publisher"
        : null;

  const signupLabel =
    variant === "advertiser"
      ? t.footer.signUpAdvertiser
      : variant === "publisher"
        ? t.footer.signUpPublisher
        : null;
  const socials = [
    { icon: Facebook, label: "Facebook" },
    { icon: ThreadsIcon, label: "Threads" },
    { icon: XIcon, label: "X" },
    { icon: Linkedin, label: "LinkedIn" },
    { icon: Youtube, label: "YouTube" },
    { icon: Instagram, label: "Instagram" },
  ];

  return (
    <footer>
      <section id="pricing" className="relative overflow-hidden bg-[#5B47FB] px-5 py-16 sm:px-8 sm:py-20">
        <div className="relative mx-auto max-w-[640px] text-center">
          <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold tracking-[-0.02em] text-white">{pricingTitle}</h2>
          <p className="mt-5 text-[15px] leading-[1.65] text-white/90">{pricingSub}</p>
          {signupHref ? (
            <Link
              href={signupHref}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-[12px] font-bold tracking-[0.1em] text-[#5B47FB] transition hover:bg-white/90"
            >
              {signupLabel}
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
            </Link>
          ) : (
            <button type="button" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-[12px] font-bold tracking-[0.1em] text-[#5B47FB] transition hover:bg-white/90">
              {t.common.bookDemo}
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
            </button>
          )}
        </div>
      </section>

      <section id="company" className="bg-[#020810] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12"><BrandLogo iconSize={32} /></div>
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr_1fr_1fr_auto] lg:gap-8">
            <FooterColumn
              title={c.company}
              links={[
                { label: c.whyBrand, href: "/#advantage" },
                { label: c.newsroom, href: "/#company" },
                { label: c.careers, href: "/#company" },
                { label: c.brandForAi, href: "/platform/real-time-offer-matching" },
              ]}
              subSection={{
                title: c.getStarted,
                links: [
                  { label: c.contact, href: "/#company" },
                  { label: c.pricing, href: "/#pricing" },
                  { label: c.bookDemo, href: "/#pricing" },
                ],
              }}
            />
            <FooterColumn
              title={c.forPublishers}
              links={[
                { label: c.monetizeForms, href: "/solutions/monetize-forms" },
                { label: c.comparisonSites, href: "/solutions/comparison-sites" },
                { label: c.leadGen, href: "/solutions/lead-gen-platforms" },
                { label: c.websiteBuilders, href: "/solutions/website-builders" },
              ]}
            />
            <FooterColumn
              title={c.forAdvertisers}
              links={[
                { label: c.acquisition, href: "/solutions/acquire-customers" },
                { label: c.lowerCpl, href: "/solutions/lower-your-cpl" },
                { label: c.verticals, href: "/solutions/energy" },
                { label: c.closedLoop, href: "/solutions/closed-loop-roas" },
              ]}
            />
            <FooterColumn
              title={c.resources}
              links={[
                { label: c.docs, href: "/platform/monetize-the-thank-you-page" },
                { label: c.playbook, href: "/#resources" },
                { label: c.blog, href: "/#resources" },
                { label: c.support, href: "/#company" },
              ]}
            />
            <div className="flex flex-col items-start lg:items-end">
              <div className="grid grid-cols-3 gap-3">
                {socials.map(({ icon: Icon, label }) => (
                  <button key={label} type="button" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-white/50 hover:text-white">
                    <Icon className="h-4 w-4" />
                  </button>
                ))}
              </div>
              <button type="button" className="mt-6 rounded-full bg-[#5B47FB] px-8 py-2.5 text-[11px] font-bold tracking-[0.08em] text-white transition hover:bg-[#4B39E8]">
                {t.common.login}
              </button>
            </div>
          </div>
          <div className="mt-16 border-t border-white/10 pt-10">
            <p className="text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-tight text-white">{t.footer.tagline}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              {[t.footer.legal.terms, t.footer.legal.privacy, t.footer.legal.security, t.footer.legal.trust].map((link) => (
                <button key={link} type="button" className="text-[12px] text-white/50 transition hover:text-white/80">{link}</button>
              ))}
              <span className="text-[12px] text-white/40">{t.footer.legal.copyright}</span>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}
