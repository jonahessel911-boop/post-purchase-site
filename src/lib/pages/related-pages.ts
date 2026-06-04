import type { PageVisualType } from "./types";

/** Related pages per slug — same group or logical next step */
export const platformRelated: Record<string, string[]> = {
  "monetize-the-thank-you-page": [
    "real-time-offer-matching",
    "thank-you-page",
    "publishers",
  ],
  "real-time-offer-matching": [
    "native-offer-creative",
    "performance-bidding",
    "lead",
  ],
  "native-offer-creative": [
    "real-time-offer-matching",
    "brand-safety-and-moderation",
    "monetize-the-thank-you-page",
  ],
  "closed-loop-conversion-tracking": [
    "performance-bidding",
    "sale",
    "advertisers",
  ],
  "performance-bidding": [
    "closed-loop-conversion-tracking",
    "real-time-offer-matching",
    "advertisers",
  ],
  "brand-safety-and-moderation": [
    "consent-and-privacy",
    "native-offer-creative",
    "publishers",
  ],
  "consent-and-privacy": [
    "brand-safety-and-moderation",
    "monetize-the-thank-you-page",
    "publishers",
  ],
  "thank-you-page": [
    "monetize-the-thank-you-page",
    "confirmation-page",
    "post-fill-moment",
  ],
  "confirmation-page": [
    "thank-you-page",
    "post-fill-moment",
    "publishers",
  ],
  "post-fill-moment": [
    "thank-you-page",
    "real-time-offer-matching",
    "advertisers",
  ],
  "in-cart": [
    "thank-you-page",
    "monetize-the-thank-you-page",
    "post-fill-moment",
  ],
  publishers: [
    "monetize-the-thank-you-page",
    "thank-you-page",
    "consent-and-privacy",
  ],
  advertisers: [
    "performance-bidding",
    "closed-loop-conversion-tracking",
    "lead",
  ],
  agencies: [
    "advertisers",
    "performance-bidding",
    "closed-loop-conversion-tracking",
  ],
  lead: [
    "closed-loop-conversion-tracking",
    "advertisers",
    "insurance",
  ],
  sale: [
    "closed-loop-conversion-tracking",
    "advertisers",
    "finance",
  ],
  signup: [
    "lead",
    "advertisers",
    "telecom",
  ],
  "app-install": [
    "signup",
    "advertisers",
    "performance-bidding",
  ],
};

export const solutionRelated: Record<string, string[]> = {
  "monetize-forms": [
    "monetize-the-thank-you-page",
    "comparison-sites",
    "website-builders",
  ],
  "comparison-sites": [
    "energy",
    "monetize-forms",
    "thank-you-page",
  ],
  "lead-gen-platforms": [
    "monetize-forms",
    "publishers",
    "post-fill-moment",
  ],
  "website-builders": [
    "monetize-the-thank-you-page",
    "monetize-forms",
    "publishers",
  ],
  "acquire-customers": [
    "buy-intent-at-scale",
    "post-fill-moment",
    "advertisers",
  ],
  "buy-intent-at-scale": [
    "acquire-customers",
    "performance-bidding",
    "energy",
  ],
  "lower-your-cpl": [
    "closed-loop-conversion-tracking",
    "performance-bidding",
    "advertisers",
  ],
  "closed-loop-roas": [
    "closed-loop-conversion-tracking",
    "sale",
    "finance",
  ],
  energy: [
    "comparison-sites",
    "real-time-offer-matching",
    "publishers",
  ],
  "solar-and-home-improvement": [
    "home-services",
    "monetize-forms",
    "acquire-customers",
  ],
  insurance: [
    "lead",
    "consent-and-privacy",
    "advertisers",
  ],
  finance: [
    "sale",
    "closed-loop-conversion-tracking",
    "comparison-sites",
  ],
  telecom: [
    "signup",
    "comparison-sites",
    "acquire-customers",
  ],
  "home-services": [
    "solar-and-home-improvement",
    "lead-gen-platforms",
    "lead",
  ],
};

export function getRelatedSlugs(
  slug: string,
  basePath: "platform" | "solutions"
): string[] {
  const map = basePath === "platform" ? platformRelated : solutionRelated;
  const related = map[slug] ?? [];
  // Cross-link: prepend platform/solution counterpart when slug exists in other path
  return related;
}

const visualMap: Record<string, PageVisualType> = {
  "monetize-the-thank-you-page": "integrate",
  "real-time-offer-matching": "matching",
  "native-offer-creative": "creative",
  "closed-loop-conversion-tracking": "tracking",
  "performance-bidding": "bidding",
  "brand-safety-and-moderation": "safety",
  "consent-and-privacy": "privacy",
  "thank-you-page": "placement",
  "confirmation-page": "placement",
  "post-fill-moment": "placement",
  "in-cart": "placement",
  publishers: "audience",
  advertisers: "audience",
  agencies: "audience",
  lead: "conversion",
  sale: "conversion",
  signup: "conversion",
  "app-install": "conversion",
};

export function slugToVisual(
  slug: string,
  basePath: "platform" | "solutions"
): PageVisualType {
  if (visualMap[slug]) return visualMap[slug];
  if (basePath === "solutions") return "solution";
  return "integrate";
}
