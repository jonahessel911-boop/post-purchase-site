import type { EnrichedProductPage, ProductPage } from "./types";
import type { Translations } from "@/lib/i18n/translations/en";
import { getRelatedSlugs, slugToVisual } from "./related-pages";
import { getPlatformPage } from "./platform-pages";
import { getSolutionPage } from "./solution-pages";

type ProductPageCopy = Translations["productPage"];

function buildExtendedSections(
  page: ProductPage,
  copy: ProductPageCopy
): { heading: string; body: string }[] {
  const extra: { heading: string; body: string }[] = [];

  if (page.bullets.length > 0) {
    extra.push({
      heading: copy.whyItMatters,
      body: page.bullets.join(" · "),
    });
  }

  extra.push({
    heading: copy.builtForPostFill,
    body: copy.builtForPostFillBody.replace("{feature}", page.title.toLowerCase()),
  });

  return [...page.sections, ...extra];
}

function buildSteps(page: ProductPage, copy: ProductPageCopy): EnrichedProductPage["steps"] {
  return [
    {
      number: "01",
      title: copy.steps.submit.title,
      body: copy.steps.submit.body,
    },
    {
      number: "02",
      title: copy.steps.match.title.replace("{feature}", page.title),
      body: page.heroHighlight,
    },
    {
      number: "03",
      title: copy.steps.measure.title,
      body: copy.steps.measure.body,
    },
  ];
}

function buildFaqs(page: ProductPage, copy: ProductPageCopy): EnrichedProductPage["faqs"] {
  return [
    {
      question: copy.faq.q1.replace("{title}", page.title),
      answer: page.description,
    },
    {
      question: copy.faq.q2,
      answer: copy.faq.a2.replace("{category}", page.category),
    },
    {
      question: copy.faq.q3,
      answer: copy.faq.a3,
    },
    {
      question: copy.faq.q4.replace("{title}", page.title),
      answer: page.sections[0]?.body ?? page.description,
    },
  ];
}

function buildAudience(page: ProductPage, copy: ProductPageCopy): EnrichedProductPage["audience"] {
  return {
    publishers: {
      title: copy.audience.publishersTitle,
      body: copy.audience.publishersBody.replace("{feature}", page.title.toLowerCase()),
      points: page.bullets.slice(0, 3),
    },
    advertisers: {
      title: copy.audience.advertisersTitle,
      body: copy.audience.advertisersBody.replace("{feature}", page.title.toLowerCase()),
      points: copy.audience.advertiserPoints,
    },
  };
}

function buildRelated(
  slug: string,
  basePath: "platform" | "solutions",
  navTitles: Record<string, string>
): EnrichedProductPage["related"] {
  const slugs = getRelatedSlugs(slug, basePath);

  return slugs
    .map((relatedSlug) => {
      const platform = getPlatformPage(relatedSlug);
      const solution = getSolutionPage(relatedSlug);
      const resolved = platform
        ? { page: platform, path: "platform" as const }
        : solution
          ? { page: solution, path: "solutions" as const }
          : null;
      if (!resolved) return null;
      const href = `/${resolved.path}/${relatedSlug}`;
      return {
        title: navTitles[href] ?? resolved.page.title,
        href,
        category: resolved.page.category,
      };
    })
    .filter(Boolean) as EnrichedProductPage["related"];
}

export function enrichProductPage(
  page: ProductPage,
  copy: ProductPageCopy,
  navTitles: Record<string, string>,
  basePath: "platform" | "solutions"
): EnrichedProductPage {
  return {
    ...page,
    basePath,
    visual: slugToVisual(page.slug, basePath),
    metrics: copy.defaultMetrics,
    steps: buildSteps(page, copy),
    extendedSections: buildExtendedSections(page, copy),
    faqs: buildFaqs(page, copy),
    related: buildRelated(page.slug, basePath, navTitles),
    audience: buildAudience(page, copy),
  };
}
