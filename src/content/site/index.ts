import { PUBLISHED_POST_ROUTES } from "@/content/blog/routes";
import { LIVE_GUIDE_ROUTES } from "@/content/guides/routes";
import { GLOSSARY_SLUGS, TOOL_ROUTES, glossaryRoute } from "@/content/glossary/slugs";
import { AUDIENCE_PAGES } from "./audiences";
import { COMPANY_PAGES } from "./company";
import { SERVICE_PAGES } from "./services";
import type { SitePage } from "./types";

/** Every page, drafts included (each renders at its URL). */
export const SITE_PAGES: SitePage[] = [...SERVICE_PAGES, ...AUDIENCE_PAGES, ...COMPANY_PAGES];

/** Pages that are live: linked, in the menus and the sitemap, open to search. */
export const LIVE_PAGES: SitePage[] = SITE_PAGES.filter((p) => !p.draft);

/**
 * Every live route, so links to them render as links (drafts and held posts
 * don't): site pages, published posts, live long-form pages, the glossary and
 * the free tools.
 */
export const BUILT_ROUTES = new Set<string>([
  "/",
  ...LIVE_PAGES.map((p) => p.route),
  ...PUBLISHED_POST_ROUTES,
  ...LIVE_GUIDE_ROUTES,
  "/glossary/",
  ...GLOSSARY_SLUGS.map(glossaryRoute),
  ...TOOL_ROUTES,
]);

export function getSitePage(route: string): SitePage | undefined {
  return SITE_PAGES.find((p) => p.route === route);
}

export const routeFromSlug = (slug: string[]) => `/${slug.join("/")}/`;
