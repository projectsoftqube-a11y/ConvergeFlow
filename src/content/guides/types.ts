import type { Cta } from "@/content/site/types";

/**
 * A long-form page written in Markdown: the money pages (dental billing,
 * medical billing, Open Dental, dental insurance verification), the dental
 * specialty pages, vendor comparisons and the legal pages.
 *
 * The body uses the blog's Markdown subset: a first paragraph starting
 * "**Quick answer:**", `##` sections, `###` subsections, `-` and `1.` lists,
 * pipe tables, **bold**, [links](/route/) and [external links](https://...),
 * and a "## Frequently asked questions" section of bold questions each
 * followed by its answer.
 */
export type GuidePage = {
  route: string;
  /** Short name for breadcrumbs, menus and cards. */
  label: string;
  /** service: Service schema and service CTAs; compare and legal: no Service schema. */
  kind: "service" | "compare" | "legal";
  /** Written but not live: renders at its URL with noindex, left out of menus, links and the sitemap. */
  draft?: boolean;
  seo: { title: string; description: string };
  hero: { eyebrow: string; title: string; accent?: string; lead: string };
  /** Service schema for kind "service". */
  service?: { name: string; serviceType: string };
  /** The page this one sits under, for breadcrumbs (e.g. a specialty under /dental-billing-services/). */
  parent?: string;
  /** Three or four internal routes shown as cards at the end. */
  related: string[];
  /** ISO date the content last changed (sitemap lastmod, Article dateModified). */
  updated: string;
  body: string;
  cta: Cta;
};
