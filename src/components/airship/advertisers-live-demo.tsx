"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  Check,
  ChevronDown,
  MousePointer2,
  Shield,
  ArrowRight,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/language-context";
import { BrandMark } from "@/components/airship/brand-logo";

type DemoId = "lead" | "purchase";
type Phase = "form" | "click" | "processing" | "offers";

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

const FILL_MS = 3000;

function OrbitRings() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 620 580" fill="none">
      <ellipse cx="310" cy="290" rx="280" ry="240" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="4 6" />
      <ellipse cx="310" cy="290" rx="220" ry="190" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <ellipse cx="310" cy="290" rx="160" ry="135" stroke="rgba(91,71,251,0.15)" strokeWidth="1" />
    </svg>
  );
}

function GlassCard({ children, className }: { children: React.ReactNode; className?: string }) {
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

function DemoCursor({
  visible,
  clicking,
  x,
  y,
}: {
  visible: boolean;
  clicking: boolean;
  x: number;
  y: number;
}) {
  if (!visible) return null;
  return (
    <div
      className="pointer-events-none absolute z-[60] transition-all duration-[450ms] ease-out"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      <MousePointer2 className="relative h-5 w-5 fill-white text-[#111] drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]" strokeWidth={1.5} />
      {clicking && (
        <span className="absolute left-0 top-0 h-5 w-5 rounded-full bg-[#5B47FB]/50 animate-cursor-click" />
      )}
    </div>
  );
}

function AnimatedField({
  field,
  index,
  fillStep,
  typedChars,
  fillValues,
}: {
  field: EnergyField;
  index: number;
  fillStep: number;
  typedChars: number;
  fillValues: { solar: string; supplier: string; phone: string };
}) {
  if (field.type === "filled") {
    return (
      <div className="flex items-center justify-between rounded-md bg-white px-3 py-2.5">
        <span className="text-[12px] font-medium text-[#333]">{field.value}</span>
        <Check className="h-3.5 w-3.5 text-emerald-500" strokeWidth={2.5} />
      </div>
    );
  }

  if (field.type === "dropdown") {
    const value = index === 2 ? fillValues.solar : fillValues.supplier;
    const filled = fillStep > index;
    return (
      <div
        className={cn(
          "flex items-center justify-between rounded-md px-3 py-2.5 transition-colors duration-300",
          filled ? "bg-white ring-2 ring-[#5B47FB]/30" : "bg-white"
        )}
      >
        <span className={cn("text-[12px]", filled ? "font-medium text-[#333]" : "text-[#555]")}>
          {filled ? value : field.placeholder}
        </span>
        {filled ? (
          <Check className="h-3.5 w-3.5 text-emerald-500" strokeWidth={2.5} />
        ) : (
          <ChevronDown className="h-3.5 w-3.5 text-[#999]" />
        )}
      </div>
    );
  }

  const phoneLen = fillValues.phone.length;
  const typed = fillValues.phone.slice(0, typedChars);
  const typing = typedChars > 0 && typedChars < phoneLen;

  return (
    <div
      className={cn(
        "rounded-md bg-white px-3 py-2.5 transition-all duration-200",
        typedChars > 0 && "ring-2 ring-[#5B47FB]/30"
      )}
    >
      {typedChars > 0 ? (
        <span className="text-[12px] font-medium text-[#333]">
          {typed}
          {typing && <span className="inline-block h-3 w-0.5 animate-blink bg-[#5B47FB] align-middle" />}
        </span>
      ) : (
        <span className="text-[12px] text-[#aaa]">{field.placeholder}</span>
      )}
    </div>
  );
}

function AdvertiserOfferCard({
  offer,
  rank,
  isYours,
  yourProductLabel,
}: {
  offer: Offer;
  rank: number;
  isYours: boolean;
  yourProductLabel: string;
}) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-xl border text-left transition-all duration-500",
        isYours
          ? "border-[#5B47FB] shadow-[0_0_20px_rgba(91,71,251,0.35)] ring-1 ring-[#5B47FB]/40"
          : "border-white/[0.08] opacity-70"
      )}
    >
      {isYours && (
        <span className="absolute left-2 top-2 z-10 rounded bg-[#5B47FB] px-1.5 py-0.5 font-mono text-[6px] font-bold tracking-wider text-white">
          {yourProductLabel}
        </span>
      )}
      <div className="relative h-[52px] w-full overflow-hidden">
        <Image src={offer.image} alt="" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c1520] via-[#0c1520]/40 to-transparent" />
        <span className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded bg-[#5B47FB]/90 font-mono text-[7px] font-bold text-white">
          {rank}
        </span>
      </div>
      <div className="bg-[#0c1520]/95 px-2.5 py-2">
        <p className={cn("text-[10px] font-bold leading-tight", isYours ? "text-[#c4b8ff]" : "text-white")}>
          {offer.title}
        </p>
        <p className="mt-0.5 line-clamp-1 text-[8px] text-white/40">{offer.subtitle}</p>
        {isYours && (
          <span className="mt-1.5 inline-block font-mono text-[7px] font-bold text-emerald-400">{offer.cpc}</span>
        )}
      </div>
    </div>
  );
}

function OffersSkeleton() {
  return (
    <div className="space-y-2">
      {[0, 1, 2].map((i) => (
        <div key={i} className="overflow-hidden rounded-xl border border-white/[0.06] bg-[#0c1520]">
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

function LeadFormScreen({
  fillStep,
  typedChars,
  submitPressed,
  fillValues,
}: {
  fillStep: number;
  typedChars: number;
  submitPressed: boolean;
  fillValues: { solar: string; supplier: string; phone: string };
}) {
  const { t } = useLanguage();
  const f = t.liveDemo.energyForm;
  const fields = f.fields as EnergyField[];

  return (
    <div className="relative bg-[#2d9a9d] px-3 pb-4 pt-1">
      <p className="mb-3 text-center text-[10px] leading-[1.5] text-white">{f.introText}</p>
      <div className="space-y-1.5">
        {fields.map((field, i) => (
          <AnimatedField key={i} field={field} index={i} fillStep={fillStep} typedChars={typedChars} fillValues={fillValues} />
        ))}
      </div>
      <label className="mt-2 flex items-start gap-1.5">
        <div className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border border-white/40 bg-white/10">
          <Check className="h-2 w-2 text-white" strokeWidth={3} />
        </div>
        <span className="text-[8px] leading-[1.4] text-white/90">{f.consent}</span>
      </label>
      <div className="relative mt-3">
        <button
          type="button"
          className={cn(
            "flex w-full items-center justify-center gap-1.5 rounded-md bg-[#f5a623] py-3 text-[13px] font-bold text-[#1a1a1a] transition",
            submitPressed && "scale-[0.97] bg-[#e09520]"
          )}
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

function PurchaseIdleScreen({ submitPressed }: { submitPressed: boolean }) {
  const { t } = useLanguage();
  const p = t.liveDemo.purchase;
  const productImage =
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=128&h=128&fit=crop";

  return (
    <div className="relative min-h-full bg-white px-3 pb-4 pt-1">
      <div className="flex flex-col items-center pt-2 text-center">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50">
          <Check className="h-5 w-5 text-emerald-600" strokeWidth={2.5} />
        </div>
        <p className="mt-2 text-[8px] font-medium uppercase tracking-wide text-emerald-600">
          {p.orderConfirmed}
        </p>
        <h3 className="mt-1 text-[14px] font-bold leading-tight text-[#0a0a0a]">{p.pageTitle}</h3>
      </div>
      <div className="mt-4 flex items-center gap-2.5 rounded-lg border border-[#eee] bg-[#fafafa] p-2.5">
        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-md bg-white">
          <Image src={productImage} alt="" fill className="object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[10px] font-semibold text-[#0a0a0a]">{p.productName}</p>
          <p className="text-[10px] font-bold text-[#0a0a0a]">{p.productPrice}</p>
        </div>
      </div>
      <div className="relative mt-4">
        <button
          type="button"
          className={cn(
            "w-full rounded-lg bg-[#0a0a0a] py-2.5 text-[11px] font-semibold text-white transition",
            submitPressed && "scale-[0.97] bg-[#333]"
          )}
        >
          {p.continue}
        </button>
      </div>
    </div>
  );
}

function ThankYouOffersScreen({
  phase,
  offers,
  yourProductId,
  yourProductLabel,
  offersLabel,
  variant,
}: {
  phase: Phase;
  offers: Offer[];
  yourProductId: string;
  yourProductLabel: string;
  offersLabel: string;
  variant: DemoId;
}) {
  const { t } = useLanguage();
  const f = t.liveDemo.energyForm;
  const p = t.liveDemo.purchase;

  return (
    <div className="min-h-full bg-[#0a1018]">
      {variant === "lead" ? (
        <div className="bg-[#2d9a9d] px-3 pb-2.5 pt-1">
          <div className="flex items-start gap-2">
            <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20">
              <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold leading-tight text-white">{f.thankYouTitle}</p>
              <p className="mt-0.5 text-[7px] leading-snug text-white/75">{f.thankYouSub}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white px-3 pb-2.5 pt-2">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50">
              <Check className="h-3.5 w-3.5 text-emerald-600" strokeWidth={2.5} />
            </div>
            <p className="mt-1.5 text-[11px] font-bold text-[#0a0a0a]">{p.pageTitle}</p>
          </div>
        </div>
      )}
      <div className="border-t border-[#5B47FB]/20 bg-[#0a1018] px-2.5 pb-3 pt-2.5">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <BrandMark size={12} />
            <span className="font-mono text-[7px] font-bold tracking-[0.12em] text-[#a89bff]">{offersLabel}</span>
          </div>
          {phase === "offers" && (
            <span className="rounded-full bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[6px] font-bold text-emerald-400">
              3ms
            </span>
          )}
        </div>
        {phase === "processing" && <OffersSkeleton />}
        {phase === "offers" && (
          <div className="space-y-2 animate-float-up">
            {offers.map((offer, i) => (
              <AdvertiserOfferCard
                key={offer.id}
                offer={offer}
                rank={i + 1}
                isYours={offer.id === yourProductId}
                yourProductLabel={yourProductLabel}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function EngineLog({ lines, activeCount, running }: { lines: string[]; activeCount: number; running: boolean }) {
  const visible = running ? lines.slice(0, activeCount) : lines;
  return (
    <div className="max-h-[130px] overflow-y-auto font-mono text-[8px] leading-[1.65]">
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
      {running && activeCount < lines.length && (
        <span className="inline-block h-2.5 w-1 animate-blink bg-[#5B47FB]" />
      )}
    </div>
  );
}

function DemoVisual({ demoId }: { demoId: DemoId }) {
  const { t } = useLanguage();
  const d = t.liveDemoAdvertiser;
  const s = d.status;
  const offers = demoId === "lead" ? t.liveDemo.energyOffers : t.liveDemo.purchaseOffers;
  const yourProductId = demoId === "lead" ? "e1" : "p1";
  const campaign = demoId === "lead" ? d.campaignLead : d.campaignPurchase;

  const [phase, setPhase] = useState<Phase>("form");
  const [fillStep, setFillStep] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 75, y: 55 });
  const [clicking, setClicking] = useState(false);
  const [submitPressed, setSubmitPressed] = useState(false);
  const [activeLogCount, setActiveLogCount] = useState(0);
  const [showOutcome, setShowOutcome] = useState(false);
  const [finished, setFinished] = useState(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const generationRef = useRef(0);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
  }, []);

  const runDemo = useCallback(() => {
    const gen = ++generationRef.current;
    clearTimers();

    setPhase("form");
    setFillStep(0);
    setTypedChars(0);
    setCursorVisible(false);
    setCursorPos({ x: 75, y: 55 });
    setClicking(false);
    setSubmitPressed(false);
    setActiveLogCount(0);
    setShowOutcome(false);
    setFinished(false);

    const safe = (fn: () => void, ms: number) => {
      schedule(() => {
        if (generationRef.current !== gen) return;
        fn();
      }, ms);
    };

    if (demoId === "lead") {
      safe(() => setFillStep(2), 600);
      safe(() => setFillStep(3), 1400);
      const phone = d.fillValues.phone;
      for (let c = 1; c <= phone.length; c++) {
        safe(() => setTypedChars(c), 1800 + c * 100);
      }
      safe(() => setFillStep(4), FILL_MS);
    }

    const clickStart = demoId === "lead" ? FILL_MS + 200 : 800;

    safe(() => {
      setCursorVisible(true);
      setCursorPos({ x: 75, y: 55 });
    }, clickStart - 200);

    safe(() => {
      setPhase("click");
      setCursorPos({ x: 42, y: 78 });
    }, clickStart);

    safe(() => {
      setClicking(true);
      setSubmitPressed(true);
    }, clickStart + 450);

    safe(() => {
      setClicking(false);
      setCursorVisible(false);
      setPhase("processing");
      setActiveLogCount(0);
    }, clickStart + 700);

    const processingStart = clickStart + 700;
    const logCount = s.loading.length + s.live.length;
    for (let i = 0; i < logCount; i++) {
      safe(() => setActiveLogCount(i + 1), processingStart + 300 + i * 320);
    }

    const offersAt = processingStart + 300 + logCount * 320 + 400;
    const outcomeAt = processingStart + 300 + logCount * 320 + 1200;

    safe(() => setPhase("offers"), offersAt);
    safe(() => setShowOutcome(true), outcomeAt);
    safe(() => setFinished(true), outcomeAt);
  }, [demoId, d.fillValues.phone, clearTimers, schedule, s.loading.length, s.live.length]);

  useEffect(() => {
    runDemo();
    return () => {
      generationRef.current += 1;
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [demoId]);

  const allLogLines = [...s.idle, ...s.loading, ...s.live];
  const engineLines =
    phase === "form" || phase === "click"
      ? s.idle
      : phase === "processing"
        ? allLogLines.slice(0, s.idle.length + activeLogCount)
        : allLogLines;

  const showBackend = phase === "processing" || phase === "offers";
  const statusLabel =
    phase === "form" || phase === "click" ? "STANDBY" : phase === "processing" ? "AUCTION" : "LIVE";

  return (
    <div>
      <div className="relative mx-auto h-[520px] w-full max-w-[620px] lg:mx-0 lg:h-[580px]">
        <OrbitRings />

        <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
          <PhoneShell>
            {phase === "form" || phase === "click" ? (
              demoId === "lead" ? (
                <LeadFormScreen
                  fillStep={fillStep}
                  typedChars={typedChars}
                  submitPressed={submitPressed}
                  fillValues={d.fillValues}
                />
              ) : (
                <PurchaseIdleScreen submitPressed={submitPressed} />
              )
            ) : (
              <ThankYouOffersScreen
                phase={phase}
                offers={offers}
                yourProductId={yourProductId}
                yourProductLabel={d.yourProduct}
                offersLabel={d.offersLabel}
                variant={demoId}
              />
            )}
            <DemoCursor visible={cursorVisible} clicking={clicking} x={cursorPos.x} y={cursorPos.y} />
          </PhoneShell>
        </div>

        {showBackend && (
          <GlassCard className="absolute left-0 top-[50px] z-20 w-[210px] max-sm:left-2 max-sm:w-[180px]">
            <span className="inline-block rounded bg-[#1e3a5f] px-2 py-0.5 text-[9px] font-bold tracking-wider text-[#a89bff]">
              {d.intentLabel}
            </span>
            <p className="mt-2 text-[11px] leading-[1.5] text-white/80">
              {demoId === "lead" ? d.intentLead : d.intentPurchase}
            </p>
          </GlassCard>
        )}

        {phase === "offers" && (
          <GlassCard className="absolute right-0 top-[24px] z-20 w-[220px] max-sm:right-2 max-sm:w-[190px]">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-[#5B47FB]" />
              <span className="text-[11px] font-semibold text-white">{d.placementTitle}</span>
            </div>
            <p className="mt-2 text-[10px] leading-[1.5] text-white/60">{d.placementBody}</p>
            <div className="mt-3 rounded-md border border-emerald-500/20 bg-emerald-950/30 px-2 py-1.5">
              <p className="font-mono text-[8px] text-emerald-300">✓ {d.bidWon}</p>
              <p className="mt-0.5 text-[10px] font-bold text-white">{campaign.name}</p>
            </div>
          </GlassCard>
        )}

        <GlassCard className="absolute bottom-[60px] left-0 z-20 w-[250px] max-sm:left-2 max-sm:w-[210px]">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <BrandMark size={16} />
              <span className="font-mono text-[8px] font-bold tracking-wider text-[#a89bff]">{s.title}</span>
            </div>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 font-mono text-[7px] font-bold",
                !showBackend && "bg-white/5 text-white/30",
                phase === "processing" && "bg-amber-500/20 text-amber-300",
                phase === "offers" && "bg-emerald-500/20 text-emerald-300"
              )}
            >
              {statusLabel}
            </span>
          </div>
          <div className="mb-2 flex gap-3 border-b border-white/[0.06] pb-2">
            {[
              { l: "CPC", v: showBackend ? campaign.cpc : "—" },
              { l: "MATCH", v: showBackend ? "98%" : "—" },
              { l: "LATENCY", v: phase === "offers" ? "3ms" : showBackend ? "…" : "—" },
            ].map((m) => (
              <div key={m.l}>
                <p className="font-mono text-[7px] text-white/25">{m.l}</p>
                <p className="font-mono text-[11px] font-bold text-[#a89bff]">{m.v}</p>
              </div>
            ))}
          </div>
          <EngineLog
            lines={engineLines}
            activeCount={engineLines.length}
            running={phase === "processing" && activeLogCount < allLogLines.length}
          />
        </GlassCard>

        {phase === "offers" && (
          <GlassCard className="absolute bottom-[60px] right-[-10px] z-20 w-[190px] max-sm:right-2">
            <p className="text-[10px] font-semibold text-emerald-400">{d.roasTitle}</p>
            <p className="font-mono text-[16px] font-bold text-white">{d.roasValue}</p>
            <p className="mt-0.5 text-[8px] text-white/50">{d.roasSub}</p>
          </GlassCard>
        )}

        <div className="absolute right-[-20px] top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-2 lg:flex">
          <span
            className="text-[10px] font-semibold tracking-[0.25em] text-white/50"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            {d.verticalLabel}
          </span>
          <ArrowDown className="h-3.5 w-3.5 text-white/40" strokeWidth={1.5} />
        </div>
        {finished && (
          <button
            type="button"
            onClick={runDemo}
            className="absolute bottom-0 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/10 bg-[#0c1520]/80 px-4 py-1.5 text-[10px] font-medium text-white/60 backdrop-blur-sm transition hover:border-white/25 hover:text-white"
          >
            ↺ {d.reset}
          </button>
        )}
      </div>

      <div className="mx-auto mt-6 min-h-[72px] max-w-[560px]">
        {showOutcome && (
          <p className="animate-float-up text-center text-[14px] leading-[1.7] text-white/70 sm:text-[15px]">
            {d.outcomeText}
          </p>
        )}
      </div>
    </div>
  );
}

export function AdvertisersLiveDemo() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<DemoId>("lead");

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {(["lead", "purchase"] as DemoId[]).map((id) => (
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
            {id === "lead" ? t.liveDemoAdvertiser.tabLead : t.liveDemoAdvertiser.tabPurchase}
          </button>
        ))}
      </div>
      <DemoVisual key={activeTab} demoId={activeTab} />
    </div>
  );
}
