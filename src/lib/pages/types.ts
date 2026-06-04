export type PageSection = {
  heading: string;
  body: string;
};

export type ProductPage = {
  slug: string;
  title: string;
  category: string;
  eyebrow: string;
  description: string;
  heroHighlight: string;
  sections: PageSection[];
  bullets: string[];
};

export type PageStep = {
  number: string;
  title: string;
  body: string;
};

export type PageFaq = {
  question: string;
  answer: string;
};

export type RelatedLink = {
  title: string;
  href: string;
  category: string;
};

export type PageMetric = {
  value: string;
  label: string;
};

export type AudienceBlock = {
  title: string;
  body: string;
  points: string[];
};

export type PageVisualType =
  | "integrate"
  | "matching"
  | "creative"
  | "tracking"
  | "bidding"
  | "safety"
  | "privacy"
  | "placement"
  | "audience"
  | "conversion"
  | "solution";

export type EnrichedProductPage = ProductPage & {
  visual: PageVisualType;
  metrics: PageMetric[];
  steps: PageStep[];
  extendedSections: PageSection[];
  faqs: PageFaq[];
  related: RelatedLink[];
  audience: { publishers: AudienceBlock; advertisers: AudienceBlock };
  basePath: "platform" | "solutions";
};
