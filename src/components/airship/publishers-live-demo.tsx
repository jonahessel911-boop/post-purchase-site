"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  Shield,
  ShoppingBag,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/language-context";
import { BrandMark } from "@/components/airship/brand-logo";

type DemoId = "energy" | "purchase";
type Phase = "idle" | "loading" | "offers";

type Offer = {
  id: string;
  title: string;
  subtitle: string;
  cpc: string;
  image: string;
};

type EnergyField =
  | { type: "filled"; value: string }
  | { type: "dropdown"; placeholder: string }
  | { type: "input"; placeholder: string };

/* ── Orbit rings (homepage style) ── */

function OrbitRings() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 620 580" fill="none">
      <ellipse cx="310" cy="290" rx="280" ry="240" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="4 6" />
      <ellipse cx="310" cy="290" rx="220" ry="190" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <ellipse cx="310" cy="290" rx="160" ry="135" stroke="rgba(91,71,251,0.15)" strokeWidth="1" />
      <path d="M80 200 Q310 80 540 320" stroke="rgba(255,255,255,0.12)" strokeWidth="1" fill="none" />
      <path d="M540 180 Q310 400 100 380" stroke="rgba(255,255,255,0.08)" strokeWidth="1" fill="none" />
    </svg>
  );
}

/* ── Phone ── */

function PhoneShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative h-[440px] w-[220px] overflow-hidden rounded-[36px] border-[3px] border-[#1a2530] bg-[#0a1018] shadow-[0_40px_80px_rgba(0,0,0,0.6)]">
      <div className="absolute left-1/2 top-3 z-20 h-[22px] w-[80px] -translate-x-1/2 rounded-full bg-black" />
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 pb-0.5 pt-1.5">
        <span className="text-[9px] font-semibold text-white/90">9:41</span>
        <div className="flex items-center gap-0.5">
          <span className="h-1.5 w-2.5 rounded-sm bg-white/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
        </div>
      </div>
      <div className="absolute inset-0 top-0 overflow-y-auto overscroll-contain pt-7 scrollbar-none">{children}</div>
    </div>
  );
}

function GlassCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border border-white/10 bg-[#0c1520]/90 p-3.5 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.3)]",
        className
      )}
    >
      {children}
    </div>
  );
}

function EngineLog({
  lines,
  activeCount,
  phase,
}: {
  lines: string[];
  activeCount: number;
  phase: Phase;
}) {
  const visible =
    phase === "loading"
      ? lines.slice(0, activeCount)
      : lines;

  return (
    <div className="max-h-[140px] overflow-y-auto font-mono text-[9px] leading-[1.65]">
      {visible.map((line, i) => (
        <div
          key={`${line}-${i}`}
          className={cn(
            line.startsWith("//") && "text-white/30",
            line.startsWith("✓") && "text-emerald-400",
            line.startsWith("→") && "text-[#a89bff]",
            !line.startsWith("//") && !line.startsWith("✓") && !line.startsWith("→") && "text-white/50"
          )}
        >
          {line}
        </div>
      ))}
      {phase === "loading" && activeCount < lines.length && (
        <span className="inline-block h-2.5 w-1 animate-blink bg-[#5B47FB]" />
      )}
    </div>
  );
}

/* ── Form fields ── */

function EnergyFieldRow({ field }: { field: EnergyField }) {
  if (field.type === "filled") {
    return (
      <div className="flex items-center justify-between rounded-md bg-white px-3 py-2.5">
        <span className="text-[12px] font-medium text-[#333]">{field.value}</span>
        <Check className="h-3.5 w-3.5 text-emerald-500" strokeWidth={2.5} />
      </div>
    );
  }
  if (field.type === "dropdown") {
    return (
      <div className="flex items-center justify-between rounded-md bg-white px-3 py-2.5">
        <span className="text-[12px] text-[#555]">{field.placeholder}</span>
        <ChevronDown className="h-3.5 w-3.5 text-[#999]" />
      </div>
    );
  }
  return (
    <div className="rounded-md bg-white px-3 py-2.5">
      <span className="text-[12px] text-[#aaa]">{field.placeholder}</span>
    </div>
  );
}

function PhoneOfferCard({
  offer,
  rank,
  onClick,
  selected,
  earnLabel,
}: {
  offer: Offer;
  rank: number;
  onClick: () => void;
  selected: boolean;
  earnLabel: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group relative w-full overflow-hidden rounded-xl border text-left transition-all duration-300",
        selected
          ? "border-emerald-400/70 shadow-[0_0_16px_rgba(52,211,153,0.25)]"
          : "border-white/[0.08] hover:border-[#5B47FB]/50 hover:shadow-[0_0_12px_rgba(91,71,251,0.15)]"
      )}
    >
      <div className="relative h-[52px] w-full overflow-hidden">
        <Image
          src={offer.image}
          alt=""
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c1520] via-[#0c1520]/40 to-transparent" />
        <span className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded bg-[#5B47FB]/90 font-mono text-[7px] font-bold text-white">
          {rank}
        </span>
      </div>
      <div className="bg-[#0c1520]/95 px-2.5 py-2">
        <p className="text-[10px] font-bold leading-tight text-white group-hover:text-[#c4b8ff]">
          {offer.title}
        </p>
        <p className="mt-0.5 line-clamp-1 text-[8px] text-white/40">{offer.subtitle}</p>
        <div className="mt-1.5 flex items-center justify-between gap-1">
          <span className="font-mono text-[7px] font-bold text-emerald-400">
            {earnLabel}
          </span>
          <span className="font-mono text-[7px] text-[#a89bff]">{offer.cpc}</span>
        </div>
      </div>
      {selected && (
        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-emerald-400" />
      )}
    </button>
  );
}

function PhoneOffersSkeleton() {
  return (
    <div className="space-y-2 px-1">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="overflow-hidden rounded-xl border border-white/[0.06] bg-[#0c1520]"
          style={{ animationDelay: `${i * 150}ms` }}
        >
          <div className="h-[52px] animate-pulse bg-white/[0.04]" />
          <div className="space-y-1.5 p-2.5">
            <div className="h-2 w-3/4 animate-pulse rounded bg-white/[0.06]" />
            <div className="h-1.5 w-1/2 animate-pulse rounded bg-white/[0.04]" />
          </div>
        </div>
      ))}
    </div>
  );
}

function PhoneEcomOfferCard({
  offer,
  onClick,
  selected,
}: {
  offer: Offer;
  onClick: () => void;
  selected: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full gap-2.5 rounded-lg border bg-white p-2 text-left shadow-sm transition",
        selected ? "border-[#5B47FB] ring-1 ring-[#5B47FB]/30" : "border-[#e8e8ed] hover:border-[#ccc]"
      )}
    >
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-[#f5f5f7]">
        <Image src={offer.image} alt="" fill className="object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-semibold leading-tight text-[#0a0a0a]">{offer.title}</p>
        <p className="mt-0.5 line-clamp-1 text-[8px] text-[#666]">{offer.subtitle}</p>
        <span className="mt-1 inline-block text-[8px] font-semibold text-[#5B47FB]">View offer →</span>
      </div>
    </button>
  );
}

function PhoneEcommerceScreen({
  phase,
  purchase,
  offers,
  clickedId,
  earnLabel,
  onOfferClick,
  onSubmit,
  showArrow,
}: {
  phase: Phase;
  purchase: {
    orderConfirmed: string;
    pageTitle: string;
    orderNumber: string;
    productName: string;
    productPrice: string;
    continue: string;
    arrowHint: string;
    thankYouSub: string;
    offersRelevant: string;
  };
  offers: Offer[];
  clickedId: string | null;
  earnLabel: string;
  onOfferClick: (id: string) => void;
  onSubmit: () => void;
  showArrow: boolean;
}) {
  const productImage =
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=128&h=128&fit=crop";

  if (phase === "idle") {
    return (
      <div className="relative min-h-full bg-white px-3 pb-4 pt-1">
        <div className="flex flex-col items-center pt-2 text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50">
            <Check className="h-5 w-5 text-emerald-600" strokeWidth={2.5} />
          </div>
          <p className="mt-2 text-[8px] font-medium uppercase tracking-wide text-emerald-600">
            {purchase.orderConfirmed}
          </p>
          <h3 className="mt-1 text-[14px] font-bold leading-tight text-[#0a0a0a]">
            {purchase.pageTitle}
          </h3>
          <p className="mt-1 text-[9px] text-[#888]">{purchase.orderNumber}</p>
        </div>

        <div className="mt-4 flex items-center gap-2.5 rounded-lg border border-[#eee] bg-[#fafafa] p-2.5">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-md bg-white">
            <Image src={productImage} alt="" fill className="object-cover" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[10px] font-semibold text-[#0a0a0a]">{purchase.productName}</p>
            <p className="text-[10px] font-bold text-[#0a0a0a]">{purchase.productPrice}</p>
          </div>
        </div>

        <p className="mt-3 text-center text-[8px] text-[#888]">{purchase.thankYouSub}</p>

        <div className="relative mt-4">
          {showArrow && (
            <div className="absolute -top-11 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center">
              <div className="rounded-md bg-[#5B47FB] px-2 py-1 text-[8px] font-bold text-white shadow-lg">
                {purchase.arrowHint}
              </div>
              <ArrowDown className="h-4 w-4 animate-bounce text-[#5B47FB]" />
            </div>
          )}
          <button
            type="button"
            onClick={onSubmit}
            className="w-full rounded-lg bg-[#0a0a0a] py-2.5 text-[11px] font-semibold text-white transition active:scale-[0.98]"
          >
            {purchase.continue}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-[#f5f5f7]">
      {/* Native order confirmation header */}
      <div className="bg-white px-3 pb-3 pt-2">
        <div className="flex flex-col items-center pt-1 text-center">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50">
            <Check className="h-4 w-4 text-emerald-600" strokeWidth={2.5} />
          </div>
          <h3 className="mt-2 text-[12px] font-bold text-[#0a0a0a]">{purchase.pageTitle}</h3>
          <p className="mt-0.5 text-[8px] text-[#888]">{purchase.orderNumber}</p>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-lg bg-[#fafafa] p-2">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-md">
            <Image src={productImage} alt="" fill className="object-cover" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[9px] font-semibold">{purchase.productName}</p>
            <p className="text-[9px] font-bold">{purchase.productPrice}</p>
          </div>
        </div>
      </div>

      {/* Offers section */}
      <div className="px-3 pb-3 pt-3">
        {phase === "loading" && (
          <div className="space-y-2">
            <div className="h-3 w-3/4 animate-pulse rounded bg-[#e0e0e5]" />
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-16 animate-pulse rounded-lg bg-white" />
            ))}
          </div>
        )}

        {phase === "offers" && (
          <div className="animate-float-up">
            <p className="mb-2.5 text-[10px] leading-snug text-[#555]">
              {purchase.offersRelevant}
            </p>
            <div className="space-y-2">
              {offers.map((offer) => (
                <PhoneEcomOfferCard
                  key={offer.id}
                  offer={offer}
                  selected={clickedId === offer.id}
                  onClick={() => onOfferClick(offer.id)}
                />
              ))}
            </div>
            {clickedId && (
              <p className="mt-2 text-center text-[8px] font-semibold text-emerald-600">
                ✓ {earnLabel}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function PhoneThankYouScreen({
  thankYouTitle,
  thankYouSub,
  offersLabel,
  phase,
  offers,
  clickedId,
  earnLabel,
  onOfferClick,
  siteAccent = "#2d9a9d",
}: {
  thankYouTitle: string;
  thankYouSub: string;
  offersLabel: string;
  phase: Phase;
  offers: Offer[];
  clickedId: string | null;
  earnLabel: string;
  onOfferClick: (id: string) => void;
  siteAccent?: string;
}) {
  return (
    <div className="min-h-full bg-[#0a1018]">
      {/* Publisher thank-you strip */}
      <div className="px-3 pb-2.5 pt-1" style={{ backgroundColor: siteAccent }}>
        <div className="flex items-start gap-2">
          <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20">
            <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold leading-tight text-white">{thankYouTitle}</p>
            <p className="mt-0.5 text-[7px] leading-snug text-white/75">{thankYouSub}</p>
          </div>
        </div>
      </div>

      {/* Relyo offers widget */}
      <div className="border-t border-[#5B47FB]/20 bg-[#0a1018] px-2.5 pb-3 pt-2.5">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <BrandMark size={12} />
            <span className="font-mono text-[7px] font-bold tracking-[0.12em] text-[#a89bff]">
              {offersLabel}
            </span>
          </div>
          {phase === "offers" && (
            <span className="rounded-full bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[6px] font-bold text-emerald-400">
              3ms
            </span>
          )}
        </div>

        {phase === "loading" && <PhoneOffersSkeleton />}

        {phase === "offers" && (
          <div className="space-y-2 animate-float-up">
            {offers.map((offer, i) => (
              <PhoneOfferCard
                key={offer.id}
                offer={offer}
                rank={i + 1}
                selected={clickedId === offer.id}
                earnLabel={earnLabel}
                onClick={() => onOfferClick(offer.id)}
              />
            ))}
            {clickedId && (
              <p className="pt-0.5 text-center font-mono text-[7px] font-bold text-emerald-400">
                ✓ {earnLabel}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Phone content by phase ── */

function PhoneContent({
  demoId,
  phase,
  onSubmit,
  showArrow,
  onOfferClick,
  clickedId,
}: {
  demoId: DemoId;
  phase: Phase;
  onSubmit: () => void;
  showArrow: boolean;
  onOfferClick: (id: string) => void;
  clickedId: string | null;
}) {
  const { t } = useLanguage();
  const f = t.liveDemo.energyForm;
  const p = t.liveDemo.purchase;
  const offers = demoId === "energy" ? t.liveDemo.energyOffers : t.liveDemo.purchaseOffers;
  const fields = f.fields as EnergyField[];

  if (demoId === "energy" && phase === "idle") {
    return (
      <div className="relative bg-[#2d9a9d] px-3 pb-4 pt-1">
        <p className="mb-3 text-center text-[10px] leading-[1.5] text-white">{f.introText}</p>
        <div className="space-y-1.5">
          {fields.map((field, i) => (
            <EnergyFieldRow key={i} field={field} />
          ))}
        </div>
        <label className="mt-2 flex items-start gap-1.5">
          <div className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border border-white/40 bg-white/10">
            <Check className="h-2 w-2 text-white" strokeWidth={3} />
          </div>
          <span className="text-[8px] leading-[1.4] text-white/90">{f.consent}</span>
        </label>
        <div className="relative mt-3">
          {showArrow && (
            <div className="absolute -top-10 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center">
              <div className="rounded-md bg-[#5B47FB] px-2 py-1 text-[8px] font-bold text-white shadow-lg">
                {f.arrowHint}
              </div>
              <ArrowDown className="h-4 w-4 animate-bounce text-[#5B47FB]" />
            </div>
          )}
          <button
            type="button"
            onClick={onSubmit}
            className="flex w-full items-center justify-center gap-1.5 rounded-md bg-[#f5a623] py-3 text-[13px] font-bold text-[#1a1a1a] transition hover:bg-[#ffb940] active:scale-[0.98]"
          >
            {f.submit}
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
          </button>
        </div>
        <div className="mt-3 flex items-start gap-1.5">
          <Shield className="mt-0.5 h-3 w-3 shrink-0 text-white/70" />
          <p className="text-[7px] leading-[1.35] text-white/75">{f.trustText}</p>
        </div>
      </div>
    );
  }

  if (demoId === "purchase") {
    return (
      <PhoneEcommerceScreen
        phase={phase}
        purchase={p}
        offers={offers}
        clickedId={clickedId}
        earnLabel={t.liveDemo.earnOnClick}
        onOfferClick={onOfferClick}
        onSubmit={onSubmit}
        showArrow={showArrow}
      />
    );
  }

  if (phase !== "idle") {
    return (
      <PhoneThankYouScreen
        thankYouTitle={f.thankYouTitle}
        thankYouSub={f.thankYouSub}
        offersLabel={t.liveDemo.offersLabel}
        phase={phase}
        offers={offers}
        clickedId={clickedId}
        earnLabel={t.liveDemo.earnOnClick}
        onOfferClick={onOfferClick}
        siteAccent="#2d9a9d"
      />
    );
  }

  return null;
}

/* ── Main visual (homepage-style) ── */

function DemoVisual({
  demoId,
  phase,
  showArrow,
  clickedId,
  clickedOfferData,
  activeLogCount,
  onSubmit,
  onOfferClick,
  onReset,
}: {
  demoId: DemoId;
  phase: Phase;
  showArrow: boolean;
  clickedId: string | null;
  clickedOfferData: Offer | null;
  activeLogCount: number;
  onSubmit: () => void;
  onOfferClick: (id: string) => void;
  onReset: () => void;
}) {
  const { t } = useLanguage();
  const s = t.liveDemo.status;
  const hero = t.hero;
  const logs = s.codeLogs;
  const topOffer = demoId === "energy" ? t.liveDemo.energyOffers[0] : t.liveDemo.purchaseOffers[0];

  const engineLines =
    phase === "idle"
      ? logs.idle
      : phase === "loading"
        ? [...logs.idle, ...logs.loading.slice(0, activeLogCount)]
        : clickedOfferData
          ? [
              ...logs.idle,
              ...logs.loading,
              ...logs.matched,
              ...logs.clicked.map((l) =>
                l
                  .replace("{id}", clickedOfferData.id)
                  .replace("{amount}", clickedOfferData.cpc.replace(/ CPC$/i, ""))
              ),
            ]
          : [...logs.idle, ...logs.loading, ...logs.matched];

  const revenueAmount = clickedOfferData?.cpc.replace(/ CPC$/i, "") ?? "€1.85";

  return (
    <div className="relative mx-auto h-[520px] w-full max-w-[620px] lg:mx-0 lg:h-[580px]">
      <OrbitRings />

      {/* Phone center */}
      <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
        <PhoneShell>
          <PhoneContent
            demoId={demoId}
            phase={phase}
            onSubmit={onSubmit}
            showArrow={showArrow}
            onOfferClick={onOfferClick}
            clickedId={clickedId}
          />
        </PhoneShell>
      </div>

      {/* MATCHED card — top left */}
      {phase !== "idle" && (
        <GlassCard className="absolute left-0 top-[50px] z-20 w-[210px] animate-float-up max-sm:left-2 max-sm:w-[180px]">
          <span className="inline-block rounded bg-[#1e3a5f] px-2 py-0.5 text-[9px] font-bold tracking-wider text-[#a89bff]">
            {hero.matched}
          </span>
          <p className="mt-2 text-[11px] leading-[1.5] text-white/80">
            {demoId === "purchase" ? t.liveDemo.purchaseMatchedCard : hero.matchedCard}
          </p>
          {phase === "loading" && (
            <p className="mt-1.5 font-mono text-[9px] text-[#a89bff]">{s.capturing}</p>
          )}
        </GlassCard>
      )}

      {/* Offer card — top right */}
      {phase === "offers" && (
        <GlassCard className="absolute right-0 top-[24px] z-20 w-[230px] overflow-hidden p-0 animate-float-up max-sm:right-2 max-sm:w-[190px]">
          <div className="relative h-[80px] w-full">
            <Image src={topOffer.image} alt="" fill className="object-cover" />
          </div>
          <div className="p-3.5">
            <p className="text-[11px] leading-[1.45] text-white/85">
              {topOffer.title} — matched in 3ms. Native offer card on your thank-you page.
            </p>
          </div>
        </GlassCard>
      )}

      {/* Engine log — bottom left */}
      <GlassCard className="absolute bottom-[60px] left-0 z-20 w-[240px] max-sm:left-2 max-sm:w-[200px]">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <BrandMark size={16} />
            <span className="font-mono text-[8px] font-bold tracking-wider text-[#a89bff]">{s.title}</span>
          </div>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 font-mono text-[8px] font-bold",
              phase === "idle" && "bg-white/5 text-white/30",
              phase === "loading" && "bg-amber-500/20 text-amber-300",
              phase === "offers" && "bg-emerald-500/20 text-emerald-300"
            )}
          >
            {phase === "idle" ? "IDLE" : phase === "loading" ? "RUNNING" : "LIVE"}
          </span>
        </div>
        <div className="mb-2 flex gap-3 border-b border-white/[0.06] pb-2">
          {[
            { l: "LATENCY", v: phase !== "idle" ? "3ms" : "—" },
            { l: "OFFERS", v: phase === "offers" ? "3" : "—" },
            { l: "REV", v: clickedOfferData ? revenueAmount : "—" },
          ].map((m) => (
            <div key={m.l}>
              <p className="font-mono text-[7px] text-white/25">{m.l}</p>
              <p className="font-mono text-[11px] font-bold text-[#a89bff]">{m.v}</p>
            </div>
          ))}
        </div>
        <EngineLog lines={engineLines} activeCount={logs.idle.length + activeLogCount} phase={phase} />
      </GlassCard>

      {/* Revenue card — bottom right */}
      {clickedOfferData && (
        <GlassCard className="absolute bottom-[60px] right-[-10px] z-20 w-[200px] animate-float-up max-sm:right-2">
          <div className="flex items-start gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1a3050]">
              <span className="text-[10px] font-bold text-[#a89bff]">€</span>
            </div>
            <div>
              <p className="text-[11px] font-semibold leading-tight text-emerald-400">{s.earned}</p>
              <p className="text-[18px] font-bold text-white">{revenueAmount}</p>
              <p className="mt-1 text-[10px] text-white/50">
                {s.userSentToOffer} → {clickedOfferData.title}
              </p>
            </div>
          </div>
        </GlassCard>
      )}

      {/* Vertical label */}
      <div className="absolute right-[-20px] top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-2 lg:flex">
        <span
          className="text-[10px] font-semibold tracking-[0.25em] text-white/50"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          {demoId === "purchase" ? t.liveDemo.purchaseVerticalLabel : hero.verticalLabel}
        </span>
        <ArrowDown className="h-3.5 w-3.5 text-white/40" strokeWidth={1.5} />
      </div>

      {phase !== "idle" && (
        <button
          type="button"
          onClick={onReset}
          className="absolute bottom-0 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/10 bg-[#0c1520]/80 px-4 py-1.5 text-[10px] font-medium text-white/60 backdrop-blur-sm transition hover:border-white/25 hover:text-white"
        >
          ↺ {t.liveDemo.reset}
        </button>
      )}
    </div>
  );
}

function DemoBlock({ demoId }: { demoId: DemoId }) {
  const { t } = useLanguage();
  const allOffers = demoId === "energy" ? t.liveDemo.energyOffers : t.liveDemo.purchaseOffers;
  const [phase, setPhase] = useState<Phase>("idle");
  const [showArrow, setShowArrow] = useState(true);
  const [clickedId, setClickedId] = useState<string | null>(null);
  const [activeLogCount, setActiveLogCount] = useState(0);

  const clickedOfferData = clickedId ? (allOffers.find((o) => o.id === clickedId) ?? null) : null;

  const runDemo = useCallback(() => {
    setShowArrow(false);
    setPhase("loading");
    setClickedId(null);
    setActiveLogCount(0);
    setTimeout(() => setPhase("offers"), 2200);
  }, []);

  useEffect(() => {
    if (phase !== "loading") {
      setActiveLogCount(0);
      return;
    }
    const logCount = t.liveDemo.status.codeLogs.loading.length;
    const timers = Array.from({ length: logCount }, (_, i) =>
      setTimeout(() => setActiveLogCount(i + 1), 300 + i * 250)
    );
    return () => timers.forEach(clearTimeout);
  }, [phase, t.liveDemo.status.codeLogs.loading.length]);

  const reset = () => {
    setPhase("idle");
    setShowArrow(true);
    setClickedId(null);
    setActiveLogCount(0);
  };

  return (
    <DemoVisual
      demoId={demoId}
      phase={phase}
      showArrow={showArrow}
      clickedId={clickedId}
      clickedOfferData={clickedOfferData}
      activeLogCount={activeLogCount}
      onSubmit={runDemo}
      onOfferClick={setClickedId}
      onReset={reset}
    />
  );
}

export function PublishersLiveDemo() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<DemoId>("energy");

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {(["energy", "purchase"] as DemoId[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={cn(
              "rounded-full px-4 py-2 text-[11px] font-semibold transition",
              activeTab === id
                ? "bg-[#5B47FB] text-white"
                : "border border-white/15 text-white/50 hover:border-white/30 hover:text-white/80"
            )}
          >
            {id === "energy" ? t.liveDemo.tabEnergy : t.liveDemo.tabPurchase}
          </button>
        ))}
      </div>
      <DemoBlock key={activeTab} demoId={activeTab} />
    </div>
  );
}
