import type { MetadataRoute } from "next";
import { LIVE_PAGES } from "@/content/site";
import { PUBLISHED_POSTS, postRoute } from "@/content/blog";
import { SITE_URL } from "@/lib/site";

/**
 * /sitemap.xml: the home page, every live page (drafts left out) and the published blog posts
 * (posts held for specialist review are left out). Empty until the site origin
 * is known. Posts carry their publish date; pages carry none rather than a
 * date that changes on every build.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_URL) return [];
  const pages = ["/", ...LIVE_PAGES.map((p) => p.route)].map((route) => ({ url: `${SITE_URL}${route}` }));
  const posts = PUBLISHED_POSTS.map((p) => ({ url: `${SITE_URL}${postRoute(p.slug)}`, ...(p.date ? { lastModified: p.date } : {}) }));
  return [...pages, ...posts];
}
