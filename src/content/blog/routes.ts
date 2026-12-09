/** Post routes only (no article text), safe for modules that ship to the browser. */
import { POSTS } from "./posts";

/** Posts live under Resources: /resources/<slug>/. */
export const postRoute = (slug: string) => `/resources/${slug}/`;

/** Routes of the published posts: linked, listed and in the sitemap. */
export const PUBLISHED_POST_ROUTES = POSTS.filter((p) => p.published).map((p) => postRoute(p.slug));

/**
 * Menu links for the published posts, in two groups (header Resources menu and
 * footer). Short labels and audiences only: no article text reaches the browser.
 */
const GUIDES = ["dental-insurance-verification-checklist", "dental-claim-denial-reasons", "prior-authorization-guide", "how-to-appeal-denied-claim", "cdt-coding-mistakes", "cpt-icd-10-hcpcs-cdt-explained"];
const RUNNING = ["how-to-choose-rcm-partner", "in-house-vs-outsourced-dental-billing", "revenue-cycle-kpis", "era-eft-payment-posting-explained", "rcm-for-dsos-multi-location-groups", "ai-agents-revenue-cycle-management"];

const linksFor = (slugs: string[]) =>
  slugs
    .map((slug) => POSTS.find((p) => p.slug === slug && p.published))
    .filter((p): p is (typeof POSTS)[number] => Boolean(p))
    .map((p) => ({ label: p.short, href: postRoute(p.slug), note: p.audience }));

export const POST_MENU = [
  { label: "Billing guides", links: linksFor(GUIDES) },
  { label: "Running the revenue cycle", links: linksFor(RUNNING) },
];
