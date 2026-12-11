import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * AI search and assistant crawlers, named explicitly (action plan D6) so a
 * future default or security setting cannot silently shut them out.
 */
const AI_CRAWLERS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Claude-SearchBot", "Claude-User", "Google-Extended", "Applebot-Extended", "Bingbot"];

/** /robots.txt: every crawler may index the whole site (the printable checklist is noindex), and is pointed at the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_CRAWLERS, allow: "/" },
    ],
    ...(SITE_URL ? { sitemap: `${SITE_URL}/sitemap.xml` } : {}),
  };
}
