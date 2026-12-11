import type { MetadataRoute } from "next";
import { LIVE_PAGES } from "@/content/site";
import { updatedFor } from "@/content/site/updated";
import { PUBLISHED_POSTS, postRoute } from "@/content/blog";
import { LIVE_GUIDES } from "@/content/guides";
import { GLOSSARY, glossaryRoute } from "@/content/glossary";
import { TOOL_ROUTES } from "@/content/glossary/slugs";
import { SITE_URL } from "@/lib/site";

/** The glossary's terms were all published together. */
const GLOSSARY_UPDATED = "2026-12-11";

/**
 * /sitemap.xml (action plan D5): every live page, with the date its content
 * last changed (never the build date): site pages, published posts, the
 * long-form billing pages, the glossary and the free tools. Drafts and held
 * posts are left out. Empty until the site origin is known.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_URL) return [];
  const entry = (route: string, lastModified: string) => ({ url: `${SITE_URL}${route}`, lastModified });
  return [
    ...["/", ...LIVE_PAGES.map((p) => p.route)].map((route) => entry(route, updatedFor(route))),
    ...LIVE_GUIDES.map((g) => entry(g.route, g.updated)),
    ...PUBLISHED_POSTS.map((p) => entry(postRoute(p.slug), p.updated ?? p.date ?? updatedFor("/resources/"))),
    entry("/glossary/", updatedFor("/glossary/")),
    ...GLOSSARY.map((t) => entry(glossaryRoute(t.slug), GLOSSARY_UPDATED)),
    ...TOOL_ROUTES.map((route) => entry(route, updatedFor(route))),
  ];
}
