/**
 * Marketing-site origin and indexing.
 *
 * The SEO package uses `https://marketing-domain.invalid` as a placeholder that
 * must never ship. Canonicals, JSON-LD and the sitemap use the site's origin:
 * NEXT_PUBLIC_SITE_URL when set, otherwise the production domain Vercel
 * provides (server-only; every importer of this module is a server file).
 * Without either (local dev) they are left out. The site is live, so every
 * page may be indexed (Vercel adds noindex to preview deployments itself).
 */
const PLACEHOLDER = "https://marketing-domain.invalid";

const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const raw = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || (vercel ? `https://${vercel}` : "")).replace(/\/+$/, "");
export const SITE_URL: string | null = raw && !raw.includes("marketing-domain.invalid") ? raw : null;

export const ROBOTS = { index: true, follow: true };

/**
 * Google Search Console ownership check (update note 1.1): the "HTML tag"
 * method's content value, set as GOOGLE_SITE_VERIFICATION in the deployment's
 * environment. Rendered as <meta name="google-site-verification"> when set.
 */
export const GOOGLE_VERIFICATION = process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined;

/** Bing Webmaster Tools ownership check (action plan D8): the msvalidate.01 content value. */
export const BING_VERIFICATION = process.env.BING_SITE_VERIFICATION?.trim() || undefined;

/**
 * External profiles that represent ConvergeFlow (Organization sameAs, action
 * plan S1 / S8). Add each profile's URL here when it goes live (LinkedIn,
 * Google Business Profile, Clutch, G2, Crunchbase, Open Dental directory) and
 * redeploy, so search engines and AI assistants can tie them to the site.
 */
export const SAME_AS: string[] = [];

/**
 * Organization facts that appear in structured data once approved for
 * publication (action plan B1, B3, S1). Leave null until confirmed; never guess.
 * address example: { streetAddress: "…", addressLocality: "Austin", addressRegion: "TX", postalCode: "…", addressCountry: "US" }
 */
export const ORG: {
  legalName: string | null;
  address: { streetAddress: string; addressLocality: string; addressRegion: string; postalCode: string; addressCountry: "US" } | null;
  foundingDate: string | null;
  numberOfEmployees: number | null;
  priceRange: string | null;
} = {
  legalName: null,
  address: null,
  foundingDate: null,
  numberOfEmployees: null,
  priceRange: null,
};

/** Canonical URL for a route, or undefined while the origin is unconfirmed. */
export const canonicalFor = (route: string) => (SITE_URL ? `${SITE_URL}${route}` : undefined);

/** The package schema with the placeholder origin swapped for the confirmed one; null until confirmed. */
export function resolveSchema(schema: unknown): string | null {
  if (!SITE_URL || !schema) return null;
  return JSON.stringify(schema).replaceAll(PLACEHOLDER, SITE_URL).replace(/</g, "\\u003c");
}
