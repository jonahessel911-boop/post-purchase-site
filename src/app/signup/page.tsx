"use client";

import { useState, Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { AirshipHeader } from "@/components/airship/header";
import { BrandMark } from "@/components/airship/brand-logo";
import { useLanguage } from "@/contexts/language-context";
import { countryCodes } from "@/lib/country-codes";
import { cn } from "@/lib/utils";

type AccountType = "publisher" | "advertiser";

function SignupForm() {
  const { t } = useLanguage();
  const s = t.signup;
  const searchParams = useSearchParams();
  const initialType =
    searchParams.get("type") === "advertiser" ? "advertiser" : "publisher";

  const [accountType, setAccountType] = useState<AccountType>(initialType);
  const [companyName, setCompanyName] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("NL");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setAccountType(searchParams.get("type") === "advertiser" ? "advertiser" : "publisher");
  }, [searchParams]);

  const selectedCountry = countryCodes.find((c) => c.code === countryCode) ?? countryCodes[0];

  const validate = () => {
    const next: Record<string, string> = {};
    if (!companyName.trim()) next.companyName = s.required;
    if (!name.trim()) next.name = s.required;
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = s.invalidEmail;
    if (!phone.trim()) next.phone = s.required;
    if (!consent) next.consent = s.required;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10">
          <Check className="h-7 w-7 text-emerald-400" strokeWidth={2.5} />
        </div>
        <h1 className="mt-6 text-[24px] font-bold tracking-[-0.02em] text-white">{s.successTitle}</h1>
        <p className="mt-2 text-[15px] text-white/60">{s.successSub}</p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#a89bff] transition hover:text-white"
        >
          ← Home
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="mb-8">
        <span className="inline-block rounded-full border border-[#5B47FB]/30 bg-[#5B47FB]/10 px-3 py-1 text-[10px] font-bold tracking-[0.15em] text-[#a89bff]">
          {accountType === "publisher" ? t.navSections.forPublishers : t.navSections.forAdvertisers}
        </span>
        <h1 className="mt-4 text-[clamp(1.75rem,4vw,2rem)] font-bold tracking-[-0.02em] text-white">
          {s.title}
        </h1>
        <p className="mt-2 text-[15px] leading-[1.65] text-white/60">{s.sub}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-1">
          {(["publisher", "advertiser"] as AccountType[]).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setAccountType(type)}
              className={cn(
                "rounded-lg py-2.5 text-[13px] font-semibold transition",
                accountType === type
                  ? "bg-[#5B47FB] text-white shadow-[0_0_20px_rgba(91,71,251,0.25)]"
                  : "text-white/50 hover:text-white/80"
              )}
            >
              {type === "publisher" ? s.publisher : s.advertiser}
            </button>
          ))}
        </div>

        <Field label={s.companyName} error={errors.companyName}>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className={inputClass(errors.companyName)}
          />
        </Field>

        <Field label={s.name} error={errors.name}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass(errors.name)}
          />
        </Field>

        <Field label={s.email} error={errors.email}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass(errors.email)}
          />
        </Field>

        <Field label={s.phone} error={errors.phone}>
          <div className="flex gap-2">
            <select
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className={cn(inputClass(), "w-[110px] shrink-0 px-2")}
              aria-label="Country code"
            >
              {countryCodes.map((c) => (
                <option key={c.code} value={c.code} className="bg-[#0a1018]">
                  {c.code} {c.dial}
                </option>
              ))}
            </select>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={`${selectedCountry.dial} 6 12345678`}
              className={cn(inputClass(errors.phone), "flex-1")}
            />
          </div>
        </Field>

        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 rounded border-white/20 bg-[#0a1018] accent-[#5B47FB]"
          />
          <span className="text-[13px] leading-[1.55] text-white/55">
            {s.consent}{" "}
            <Link href="/signup#terms" className="font-medium text-[#a89bff] hover:text-white">
              {s.terms}
            </Link>
          </span>
        </label>
        {errors.consent && <p className="-mt-3 text-[12px] text-red-400">{errors.consent}</p>}

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#5B47FB] py-3.5 text-[13px] font-bold tracking-[0.08em] text-white transition hover:bg-[#4B39E8]"
        >
          {s.submit}
          <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
        </button>
      </form>
    </>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-[13px] font-medium text-white/80">{label}</label>
      {children}
      {error && <p className="mt-1 text-[12px] text-red-400">{error}</p>}
    </div>
  );
}

function inputClass(error?: string) {
  return cn(
    "w-full rounded-lg border bg-[#0a1018] px-3.5 py-2.5 text-[14px] text-white outline-none transition placeholder:text-white/30 focus:border-[#5B47FB] focus:ring-2 focus:ring-[#5B47FB]/25",
    error ? "border-red-400/70" : "border-white/10"
  );
}

function SignupBackground() {
  return (
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-gradient-to-b from-[#020810] via-[#041018] to-[#062030]" />
      <div
        className="absolute bottom-0 left-1/2 h-[480px] w-[140%] -translate-x-1/2 rounded-[100%] opacity-70"
        style={{
          background:
            "radial-gradient(ellipse at center bottom, rgba(91,71,251,0.4) 0%, rgba(75,57,232,0.15) 35%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-[80px] left-1/2 h-[2px] w-[70%] -translate-x-1/2"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(91,71,251,0.4) 20%, rgba(91,71,251,0.8) 50%, rgba(91,71,251,0.4) 80%, transparent)",
          boxShadow: "0 0 40px rgba(91,71,251,0.35)",
        }}
      />
    </div>
  );
}

export default function SignupPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#020810] font-sans text-white">
      <AirshipHeader />

      <section className="relative overflow-hidden px-5 pb-16 pt-8 sm:px-8 sm:pb-24 sm:pt-12">
        <SignupBackground />

        <div className="relative mx-auto max-w-[480px]">
          <div className="rounded-2xl border border-white/10 bg-[#0c1520]/90 p-6 shadow-[0_8px_48px_rgba(0,0,0,0.4)] backdrop-blur-md sm:p-8">
            <Suspense
              fallback={
                <div className="space-y-4">
                  <div className="h-8 w-32 animate-pulse rounded-full bg-white/5" />
                  <div className="h-10 animate-pulse rounded-lg bg-white/5" />
                  <div className="h-24 animate-pulse rounded-lg bg-white/5" />
                </div>
              }
            >
              <SignupForm />
            </Suspense>
          </div>

          <div id="terms" className="mt-8 flex flex-col items-center gap-3 text-center">
            <BrandMark size={24} />
            <p className="text-[11px] leading-[1.6] text-white/35">{t.footer.legal.copyright}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
