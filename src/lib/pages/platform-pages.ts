import type { ProductPage } from "./types";

export const platformPages: ProductPage[] = [
  {
    slug: "monetize-the-thank-you-page",
    title: "Monetize the thank-you page",
    category: "Platform",
    eyebrow: "THE RELYO PLATFORM",
    description:
      "Turn every form submission into revenue. Relyo serves a native, on-brand offer on your confirmation page — one lightweight tag, revenue share on every click.",
    heroHighlight: "Earn from a page that generated zero before.",
    sections: [
      {
        heading: "One tag, instant revenue",
        body: "Drop a single script on your thank-you or confirmation page. No checkout changes, no developer sprint. Traffic partners start earning a revenue share as soon as visitors click matched offers.",
      },
      {
        heading: "Native by design",
        body: "Offers render as on-brand cards that feel like part of your site — not banner ads. Visitors get a relevant next step; you get paid on performance.",
      },
    ],
    bullets: [
      "Revenue share on every qualified click",
      "Works on any form or comparison flow",
      "Live in a day, not a quarter",
    ],
  },
  {
    slug: "real-time-offer-matching",
    title: "Real-time offer matching",
    category: "Platform",
    eyebrow: "THE RELYO PLATFORM",
    description:
      "Relyo's AI reads the completed action and visitor intent, then ranks every offer by expected value and serves the single best match in milliseconds.",
    heroHighlight: "The right offer, every time.",
    sections: [
      {
        heading: "Expected-value ranking",
        body: "Every offer is scored by bid × predicted conversion for that specific visitor. The highest-value relevant offer wins — automatically, in real time.",
      },
      {
        heading: "Context-aware decisions",
        body: "Form data, vertical, geography, and consent signals inform matching so advertisers reach users at peak intent with the most relevant product.",
      },
    ],
    bullets: [
      "Sub-10ms match latency",
      "Single best offer per visitor",
      "Continuous model improvement",
    ],
  },
  {
    slug: "native-offer-creative",
    title: "Native offer creative",
    category: "Platform",
    eyebrow: "THE RELYO PLATFORM",
    description:
      "AI-generated offer cards that match your page design and each advertiser's brand — no manual creative production or design team required.",
    heroHighlight: "On-brand cards, generated instantly.",
    sections: [
      {
        heading: "AI creative engine",
        body: "Relyo auto-generates headline, copy, and layout for every product in the network. Creative adapts to vertical conventions and traffic partner styling.",
      },
      {
        heading: "Always fresh, always compliant",
        body: "Creative passes brand safety and moderation checks before going live. Update offers without redeploying your site.",
      },
    ],
    bullets: [
      "Per-vertical templates",
      "Traffic partner styling controls",
      "No design team needed",
    ],
  },
  {
    slug: "closed-loop-conversion-tracking",
    title: "Closed-loop conversion tracking",
    category: "Platform",
    eyebrow: "THE RELYO PLATFORM",
    description:
      "Server-side postback tracking via click_id gives advertisers true CPL and ROAS — and traffic partners transparent earnings per page.",
    heroHighlight: "Proof, not estimates.",
    sections: [
      {
        heading: "click_id attribution",
        body: "Every click carries a unique identifier. Advertisers fire server-side postbacks on conversion — lead, sale, signup — so reporting reflects actual outcomes.",
      },
      {
        heading: "Shared source of truth",
        body: "Traffic partners see RPM and earnings per placement. Advertisers see cost per lead and return on spend. No discrepancies, no black box.",
      },
    ],
    bullets: [
      "Server-side postback (S2S)",
      "Lead, sale, signup, install goals",
      "Real-time reporting dashboards",
    ],
  },
  {
    slug: "performance-bidding",
    title: "Performance bidding",
    category: "Platform",
    eyebrow: "THE RELYO PLATFORM",
    description:
      "CPC pricing with budgets, pacing, and bid controls. Advertisers pay only when users click — traffic partners earn a share of every performance event.",
    heroHighlight: "Pay for clicks, not impressions.",
    sections: [
      {
        heading: "CPC with full control",
        body: "Set max CPC, daily budgets, and pacing rules. Bids compete in the matching engine on expected value — efficient spend, fair traffic partner yield.",
      },
      {
        heading: "Transparent economics",
        body: "Revenue share flows automatically to traffic partners. Advertisers see exactly what each click costs and what it converts to downstream.",
      },
    ],
    bullets: [
      "Budget caps and pacing",
      "Bid × conversion ranking",
      "Performance-only pricing",
    ],
  },
  {
    slug: "brand-safety-and-moderation",
    title: "Brand safety & moderation",
    category: "Platform",
    eyebrow: "THE RELYO PLATFORM",
    description:
      "Every offer and creative passes moderation before it reaches your confirmation page. Traffic partners control categories; advertisers protect brand reputation.",
    heroHighlight: "Safe inventory, both sides.",
    sections: [
      {
        heading: "Pre-flight review",
        body: "Offers are reviewed for accuracy, compliance, and brand fit. Traffic partners can block categories or advertisers that don't match their audience.",
      },
      {
        heading: "Ongoing monitoring",
        body: "Landing pages and creative are monitored continuously. Violations are flagged and removed before they impact your users or brand.",
      },
    ],
    bullets: [
      "Category blocklists",
      "Creative moderation queue",
      "Traffic partner approval controls",
    ],
  },
  {
    slug: "consent-and-privacy",
    title: "Consent & privacy",
    category: "Platform",
    eyebrow: "THE RELYO PLATFORM",
    description:
      "GDPR-first by design. Explicit consent before any offer is shown. Data minimization, clear disclosures, and full user control over opt-in.",
    heroHighlight: "GDPR-first, explicit consent.",
    sections: [
      {
        heading: "Consent before matching",
        body: "Visitors see a clear consent step before Relyo processes data or displays an offer. No offer renders without explicit opt-in.",
      },
      {
        heading: "Built for European traffic partners",
        body: "Privacy policy integration, data processing agreements, and minimal data collection aligned with GDPR and ePrivacy requirements.",
      },
    ],
    bullets: [
      "Explicit opt-in required",
      "GDPR-compliant data handling",
      "Transparent privacy disclosures",
    ],
  },
  {
    slug: "thank-you-page",
    title: "Thank-you page",
    category: "Placements",
    eyebrow: "PLACEMENTS",
    description:
      "The highest-intent surface on the web — right after a visitor submits a form. Relyo monetizes thank-you pages with a single native offer card.",
    heroHighlight: "Peak intent, zero friction.",
    sections: [
      {
        heading: "The moment after Submit",
        body: "Visitors have just completed an action — compared energy plans, requested a quote, signed up for a trial. Relyo matches them with the next best offer instantly.",
      },
      {
        heading: "Non-disruptive monetization",
        body: "One card, native styling, explicit consent. Revenue without redirecting users or breaking the confirmation experience.",
      },
    ],
    bullets: [
      "Works on any thank-you URL",
      "Native card placement",
      "Revenue share per click",
    ],
  },
  {
    slug: "confirmation-page",
    title: "Confirmation page",
    category: "Placements",
    eyebrow: "PLACEMENTS",
    description:
      "Order confirmations, booking confirmations, and signup confirmations are prime post-fill inventory. Relyo serves relevant offers without altering your flow.",
    heroHighlight: "Confirm — then convert.",
    sections: [
      {
        heading: "Post-action relevance",
        body: "Confirmation pages signal completed intent. Relyo uses that context to select offers that logically follow the action the user just took.",
      },
      {
        heading: "Incremental revenue",
        body: "Pages that previously ended the journey now generate CPC revenue for traffic partners and qualified leads for advertisers.",
      },
    ],
    bullets: [
      "Booking & order confirmations",
      "Signup completion pages",
      "One-tag integration",
    ],
  },
  {
    slug: "post-fill-moment",
    title: "Post-fill moment",
    category: "Placements",
    eyebrow: "PLACEMENTS",
    description:
      "The post-fill moment is the window immediately after a user completes any form — the intent layer Relyo was built to own.",
    heroHighlight: "The intent layer after Submit.",
    sections: [
      {
        heading: "Exclusive inventory",
        body: "Post-fill placements can't be bought on Google or Meta. Relyo gives advertisers access to users at the highest-intent moment in their journey.",
      },
      {
        heading: "Real-time matching",
        body: "Within milliseconds of submission, Relyo evaluates the full network and serves the single best offer for that visitor.",
      },
    ],
    bullets: [
      "Exclusive to Relyo network",
      "Peak intent timing",
      "AI-powered matching",
    ],
  },
  {
    slug: "in-cart",
    title: "In-cart",
    category: "Placements",
    eyebrow: "PLACEMENTS",
    description:
      "Coming soon — native offer cards inside cart and checkout flows, monetizing the path to purchase without disrupting conversion.",
    heroHighlight: "Coming soon.",
    sections: [
      {
        heading: "Pre-checkout intent",
        body: "Visitors with items in cart show strong purchase intent. Relyo will match complementary offers that add value without cart abandonment risk.",
      },
      {
        heading: "On the roadmap",
        body: "In-cart placements are in development. Join the waitlist to be first when launch opens for traffic partners and advertisers.",
      },
    ],
    bullets: [
      "Coming soon",
      "Cart-native offer cards",
      "Join the waitlist",
    ],
  },
  {
    slug: "publishers",
    title: "Traffic partners",
    category: "Who it's for",
    eyebrow: "WHO IT'S FOR",
    description:
      "Comparison sites, lead-gen platforms, and website builders use Relyo to monetize confirmation pages with one tag and revenue share on every click.",
    heroHighlight: "Monetize forms without friction.",
    sections: [
      {
        heading: "Built for traffic partner workflows",
        body: "Drop one lightweight tag on your thank-you page. No checkout changes, no engineering sprint. Start earning revenue share within 24 hours.",
      },
      {
        heading: "Transparent earnings",
        body: "See RPM, click volume, and revenue per page in your dashboard. Know exactly what every confirmation page earns.",
      },
    ],
    bullets: [
      "One-tag integration",
      "Revenue share on clicks",
      "GDPR-first consent flow",
    ],
  },
  {
    slug: "advertisers",
    title: "Advertisers",
    category: "Who it's for",
    eyebrow: "WHO IT'S FOR",
    description:
      "Lead buyers in energy, solar, insurance, finance, and home services reach users at peak intent — and pay only on performance with closed-loop CPL tracking.",
    heroHighlight: "Buy intent, not impressions.",
    sections: [
      {
        heading: "Peak-intent reach",
        body: "Your offer appears the instant someone completes a related action. No higher-intent moment exists online — and this inventory isn't on Google or Meta.",
      },
      {
        heading: "True performance pricing",
        body: "CPC with server-side postback tracking. See real cost per lead and ROAS, not modeled estimates.",
      },
    ],
    bullets: [
      "Exclusive post-fill inventory",
      "CPC performance pricing",
      "Closed-loop conversion tracking",
    ],
  },
  {
    slug: "agencies",
    title: "Agencies",
    category: "Who it's for",
    eyebrow: "WHO IT'S FOR",
    description:
      "Lead agencies and performance shops manage advertiser campaigns on Relyo with full budget control, reporting, and multi-client support.",
    heroHighlight: "Scale performance buys for clients.",
    sections: [
      {
        heading: "Client-ready tooling",
        body: "Manage multiple advertiser accounts, set budgets and bids, and export closed-loop performance reports your clients can trust.",
      },
      {
        heading: "New inventory channel",
        body: "Offer clients post-fill placements they can't get elsewhere — lower CPL, higher intent, provable conversions.",
      },
    ],
    bullets: [
      "Multi-client management",
      "CPC campaign controls",
      "Closed-loop reporting",
    ],
  },
  {
    slug: "lead",
    title: "Lead",
    category: "Conversion goals",
    eyebrow: "CONVERSION GOALS",
    description:
      "Track lead conversions with server-side postback — form fills, quote requests, and callback signups attributed back to the exact Relyo click.",
    heroHighlight: "True cost per lead.",
    sections: [
      {
        heading: "click_id to lead",
        body: "When a user clicks a Relyo offer and completes a lead form on your landing page, fire a postback with the click_id. Relyo records the conversion and updates CPL in real time.",
      },
      {
        heading: "Optimize on real data",
        body: "Matching improves as conversion data flows in. Bids compete on predicted lead value — efficient spend, better traffic partner yield.",
      },
    ],
    bullets: [
      "S2S postback on lead",
      "Real-time CPL reporting",
      "Bid optimization on lead value",
    ],
  },
  {
    slug: "sale",
    title: "Sale",
    category: "Conversion goals",
    eyebrow: "CONVERSION GOALS",
    description:
      "Attribute completed purchases to Relyo clicks with server-side sale postbacks. Advertisers see true ROAS; traffic partners see revenue tied to downstream conversions.",
    heroHighlight: "Prove ROAS, not proxies.",
    sections: [
      {
        heading: "Purchase attribution",
        body: "Fire a postback when a sale completes — with order value optional for ROAS calculation. Every conversion ties back to the originating click_id.",
      },
      {
        heading: "Performance you can trust",
        body: "No pixel discrepancies. Server-side proof means advertisers optimize on actual revenue, not estimated conversions.",
      },
    ],
    bullets: [
      "Sale postback with value",
      "ROAS reporting",
      "Closed-loop optimization",
    ],
  },
  {
    slug: "signup",
    title: "Signup",
    category: "Conversion goals",
    eyebrow: "CONVERSION GOALS",
    description:
      "Track account signups and trial activations attributed to Relyo offer clicks — ideal for SaaS, telecom, and subscription advertisers.",
    heroHighlight: "Signups with proof.",
    sections: [
      {
        heading: "Signup postback",
        body: "When a user creates an account after clicking a Relyo offer, send a signup event via postback. Relyo attributes the conversion and updates campaign metrics.",
      },
      {
        heading: "Trial and freemium flows",
        body: "Works for free trial starts, account creation, and subscription signups across verticals where signup is the primary conversion goal.",
      },
    ],
    bullets: [
      "Signup S2S postback",
      "Trial activation tracking",
      "CPL/CPA reporting",
    ],
  },
  {
    slug: "app-install",
    title: "App install",
    category: "Conversion goals",
    eyebrow: "CONVERSION GOALS",
    description:
      "Attribute mobile app installs to Relyo offer clicks with MMP integration or direct postback — performance-priced user acquisition at post-fill intent.",
    heroHighlight: "Installs at peak intent.",
    sections: [
      {
        heading: "Install attribution",
        body: "Connect your MMP or fire install postbacks directly. Relyo matches the install to the click_id and reports cost per install in your dashboard.",
      },
      {
        heading: "High-intent UA",
        body: "Users who just completed a related form are primed for your app. Post-fill install campaigns outperform cold acquisition on CPI.",
      },
    ],
    bullets: [
      "MMP & S2S postback support",
      "CPI performance pricing",
      "Install-to-action tracking",
    ],
  },
];

export function getPlatformPage(slug: string) {
  return platformPages.find((p) => p.slug === slug);
}

export function getPlatformSlugs() {
  return platformPages.map((p) => p.slug);
}
