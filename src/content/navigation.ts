/**
 * Site navigation (V2): Services, Who We Help, How It Works, Resources,
 * with Request a Demo and Client Login as separate actions. Only built routes
 * are linked; the conditional Open Dental page is held until approved.
 */
import { BUILT_ROUTES } from "./site";
import { POST_MENU, PUBLISHED_POST_ROUTES as POST_ORDER } from "./blog/routes";
import { JOURNEY, SETUP_SERVICES, withVariants } from "./site/services";

export type NavLink = { label: string; href: string; note?: string };
type NavColumn = { label: string; links: NavLink[] };
export type NavGroup = {
  label: string;
  href?: string;
  intro?: { title: string; body: string; overview?: string };
  columns: NavColumn[];
};

/**
 * Existing product login — never rebuilt or redirected by the marketing site.
 * Hidden (null) until the login has a ConvergeFlow address: the old link went to
 * a "beta" page on another brand's domain with the name misspelled (update note
 * 1.2). Set the final address here, e.g. "https://app.convergeflow.si/login",
 * and the header, mobile menu and Contact page show it again.
 */
export const LOGIN_URL: string | null = null;
export const LOGIN_LABEL = "Client Login";

export const DEMO_LINK: NavLink = { label: "Request a Demo", href: "/demo/" };

const normalize = (href: string) => {
  const [path] = href.split("#");
  if (!path) return href;
  return path.endsWith("/") ? path : `${path}/`;
};

/** True for hashes, external URLs and internal routes this build serves. */
function isLive(href: string) {
  if (href.startsWith("#") || /^(https?:|mailto:|tel:)/.test(href)) return true;
  return BUILT_ROUTES.has(normalize(href));
}

/** The href to render, or null when the destination is not published yet. */
export function liveHref(href: string): string | null {
  return isLive(href) ? href : null;
}

const live = (links: NavLink[]) => links.filter((l) => isLive(l.href));

/** The long-form billing-service pages, in the Services menu. */
const BILLING_SERVICES: NavLink[] = [
  { label: "Dental billing services", href: "/dental-billing-services/", note: "Dental billing, fully managed, from verification to a closed account." },
  { label: "Medical billing services", href: "/medical-billing-services/", note: "CPT, ICD-10 and HCPCS coding through to reconciled payments." },
  { label: "Open Dental billing", href: "/open-dental-billing-services/", note: "Results written back into Open Dental." },
  { label: "Dental insurance verification", href: "/dental-insurance-verification-services/", note: "Full benefit breakdowns before every visit." },
];

/** The free tools and the glossary, in the Resources menu. */
const TOOL_LINKS: NavLink[] = [
  { label: "Glossary", href: "/glossary/", note: "40 revenue cycle terms in plain English." },
  { label: "Days in A/R calculator", href: "/tools/days-in-ar-calculator/", note: "How long your practice takes to get paid." },
  { label: "Billing cost calculator", href: "/tools/billing-cost-calculator/", note: "In-house staff vs an outsourced fee." },
  { label: "Verification checklist", href: "/tools/verification-checklist/", note: "Printable, ten items, with evidence to keep." },
];

export const MAIN_NAV: NavGroup[] = [
  {
    label: "Services",
    href: "/services/",
    intro: {
      title: "Managed RCM, from coverage to account closure.",
      body: "Eight stages, one accountable team, for dental and medical practices. Choose the stages in your agreed scope.",
      overview: "All services",
    },
    // each stage, followed by any page that shares it (medical coding beside dental coding),
    // then the practice-setup services once they are live (an empty column is left out)
    columns: [
      ...JOURNEY.map((g) => ({
        label: g.title,
        links: live(
          withVariants(
            g.stages.map((s) => ({ label: s.label, href: s.href, note: s.body })),
            (v) => ({ label: v.label, href: v.href, note: v.body }),
          ),
        ),
      })),
      // the billing-service pages (action plan P1-P3, P7), then practice setup once those services go live
      { label: "Billing services", links: live([...BILLING_SERVICES, ...SETUP_SERVICES.map((s) => ({ label: s.label, href: s.href, note: s.body }))]) },
    ].filter((c) => c.links.length > 0),
  },
  {
    label: "Who We Help",
    intro: { title: "Built for the practices that do the care.", body: "Dental and medical practices, and the groups and DSOs that run several of them." },
    columns: [
      {
        label: "Practices",
        links: live([
          { label: "Dental practices", href: "/industries/dental/", note: "Dental billing, fully managed, from the chair to a closed account." },
          { label: "Medical practices", href: "/industries/medical/", note: "Medical billing, fully managed: CPT, ICD-10 and HCPCS coding to a reconciled account." },
          { label: "DSOs & groups", href: "/industries/dso/", note: "One team, one report, every location." },
        ]),
      },
    ],
  },
  {
    label: "How It Works",
    href: "/how-it-works/",
    intro: { title: "An operating model you can see.", body: "Scope, owners and reporting agreed before we start.", overview: "How it works" },
    columns: [
      {
        label: "Delivery",
        links: live([
          { label: "Service delivery", href: "/how-it-works/", note: "Onboarding, day-to-day work, exceptions and reporting." },
          { label: "Technology", href: "/technology/", note: "AI agents do the portal work; specialists own the outcome." },
          { label: "Open Dental", href: "/open-dental-billing-services/", note: "Billing work written back where your staff already look." },
          { label: "Security & data handling", href: "/technology/security/", note: "Access, credentials, evidence and documentation." },
        ]),
      },
    ],
  },
  {
    label: "Resources",
    href: "/resources/",
    intro: { title: "Guides for practice teams.", body: "Practical articles on verification, claims, denials and payments, plus our brochures.", overview: "All resources" },
    columns: [
      ...POST_MENU.map((c) => ({ label: c.label, links: live(c.links) })),
      { label: "Tools", links: live(TOOL_LINKS) },
    ].filter((c) => c.links.length > 0),
  },
];

export const COMPANY_LINKS: NavLink[] = live([
  { label: "About", href: "/about/" },
  { label: "Why ConvergeFlow", href: "/why-convergeflow/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Free assessment", href: "/assessment/" },
  { label: "Contact", href: "/contact/" },
]);

/** The header's free-assessment link (update note 2.1), beside Request a Demo. */
export const ASSESSMENT_LINK: NavLink = { label: "Free assessment", href: "/assessment/" };

export const SERVICE_LINKS: NavLink[] = live([
  { label: "All services", href: "/services/" },
  { label: "Dental billing services", href: "/dental-billing-services/" },
  { label: "Medical billing services", href: "/medical-billing-services/" },
  ...withVariants(
    JOURNEY.flatMap((g) => g.stages.map((s) => ({ label: s.label, href: s.href }))),
    (v) => ({ label: v.label, href: v.href }),
  ),
  ...SETUP_SERVICES.map((s) => ({ label: s.label, href: s.href })),
]);

export const AUDIENCE_LINKS: NavLink[] = MAIN_NAV[1].columns[0].links;

export const DELIVERY_LINKS: NavLink[] = MAIN_NAV[2].columns[0].links;

/** The footer's Resources column: all articles, then the first posts in the tracker's publish order. */
export const RESOURCE_LINKS: NavLink[] = live([
  { label: "All articles", href: "/resources/#articles" },
  ...POST_MENU.flatMap((c) => c.links)
    .sort((a, b) => POST_ORDER.indexOf(a.href) - POST_ORDER.indexOf(b.href))
    .slice(0, 4)
    .map(({ label, href }) => ({ label, href })),
  { label: "Glossary", href: "/glossary/" },
  { label: "Days in A/R calculator", href: "/tools/days-in-ar-calculator/" },
  { label: "Brochures", href: "/resources/#downloads" },
]);

/** Legal pages, shown in the footer once approved (they are drafts until then). */
export const LEGAL_LINKS: NavLink[] = live([
  { label: "Privacy policy", href: "/privacy-policy/" },
  { label: "Terms of use", href: "/terms/" },
]);

/** The menu group whose menu lists this route: Who We Help or How It Works (they share a hero with a switcher). */
export function navGroupFor(route: string): NavGroup | null {
  return MAIN_NAV.find((g) => (g.label === "Who We Help" || g.label === "How It Works") && g.columns.some((c) => c.links.some((l) => l.href === route))) ?? null;
}
