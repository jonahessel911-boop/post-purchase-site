import {
  Code,
  Sparkles,
  BarChart3,
  Shield,
  Lock,
  Layout,
  Users,
  Megaphone,
  Building2,
  Zap,
  Sun,
  ShieldCheck,
  Landmark,
  Phone,
  Wrench,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";

export type NavLink = {
  title: string;
  href: string;
  description?: string;
  icon?: LucideIcon;
  comingSoon?: boolean;
};

export const platformForPublishers: NavLink[] = [
  { title: "Earn money", href: "/platform/monetize-the-thank-you-page", icon: Layout },
  { title: "Extra value for your visitors", href: "/platform/native-offer-creative", icon: Sparkles },
  { title: "Free form software", href: "/platform/publishers", icon: Code },
];

export const platformForAdvertisers: NavLink[] = [
  { title: "Capture the highest-intent clicks", href: "/platform/post-fill-moment", icon: Zap },
  { title: "Capture at the moment of transaction", href: "/platform/confirmation-page", icon: ShoppingBag },
  { title: "Pay per click — 100% performance", href: "/platform/performance-bidding", icon: Megaphone },
];

export const platformFeatures: NavLink[] = [
  { title: "Monetize the thank-you page", href: "/platform/monetize-the-thank-you-page", icon: Layout },
  { title: "Real-time offer matching", href: "/platform/real-time-offer-matching", icon: Sparkles },
  { title: "Native offer creative", href: "/platform/native-offer-creative", icon: Code },
  { title: "Closed-loop conversion tracking", href: "/platform/closed-loop-conversion-tracking", icon: BarChart3 },
  { title: "Performance bidding (CPC, budgets, pacing)", href: "/platform/performance-bidding", icon: Megaphone },
  { title: "Brand safety & moderation", href: "/platform/brand-safety-and-moderation", icon: Shield },
  { title: "Consent & privacy (GDPR-first)", href: "/platform/consent-and-privacy", icon: Lock },
];

export const placements: NavLink[] = [
  { title: "Thank-you page", href: "/platform/thank-you-page" },
  { title: "Confirmation page", href: "/platform/confirmation-page" },
  { title: "Post-fill moment", href: "/platform/post-fill-moment" },
  { title: "In-cart (coming soon)", href: "/platform/in-cart", comingSoon: true },
];

export const whoItsFor: NavLink[] = [
  { title: "Traffic partners", href: "/platform/publishers" },
  { title: "Advertisers", href: "/platform/advertisers" },
  { title: "Agencies", href: "/platform/agencies" },
];

export const conversionGoals: NavLink[] = [
  { title: "Lead", href: "/platform/lead" },
  { title: "Sale", href: "/platform/sale" },
  { title: "Signup", href: "/platform/signup" },
  { title: "App install", href: "/platform/app-install" },
];

export const forPublishers: NavLink[] = [
  {
    title: "Monetize forms",
    href: "/solutions/monetize-forms",
    description: "Turn every submission into revenue on the confirmation page",
    icon: Layout,
  },
  {
    title: "Comparison sites",
    href: "/solutions/comparison-sites",
    description: "Earn from high-intent visitors who just compared options",
    icon: Building2,
  },
  {
    title: "Lead-gen platforms",
    href: "/solutions/lead-gen-platforms",
    description: "Monetize the moment after capture without extra friction",
    icon: Users,
  },
  {
    title: "Website builders",
    href: "/solutions/website-builders",
    description: "One tag, revenue share — no checkout changes required",
    icon: Code,
  },
];

export const forAdvertisers: NavLink[] = [
  {
    title: "Acquire customers",
    href: "/solutions/acquire-customers",
    description: "Reach users at peak intent, right after they submit",
    icon: Megaphone,
  },
  {
    title: "Buy intent at scale",
    href: "/solutions/buy-intent-at-scale",
    description: "Exclusive post-fill inventory you can't buy elsewhere",
    icon: Zap,
  },
  {
    title: "Lower your CPL",
    href: "/solutions/lower-your-cpl",
    description: "Performance pricing with closed-loop conversion proof",
    icon: BarChart3,
  },
  {
    title: "Closed-loop ROAS",
    href: "/solutions/closed-loop-roas",
    description: "Server-side postback tracking via click_id",
    icon: ShieldCheck,
  },
];

export const verticals: NavLink[] = [
  { title: "Energy", href: "/solutions/energy", icon: Zap },
  { title: "Solar & home improvement", href: "/solutions/solar-and-home-improvement", icon: Sun },
  { title: "Insurance", href: "/solutions/insurance", icon: ShieldCheck },
  { title: "Finance", href: "/solutions/finance", icon: Landmark },
  { title: "Telecom", href: "/solutions/telecom", icon: Phone },
  { title: "Home services", href: "/solutions/home-services", icon: Wrench },
];
