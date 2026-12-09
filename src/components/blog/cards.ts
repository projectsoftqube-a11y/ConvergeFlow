/**
 * Card data for posts and service pages, built on the server so the post
 * bodies never ship to the browser with the cards.
 */
import { PUBLISHED_POSTS, postRoute, readingMinutes, type PostMeta } from "@/content/blog";
import { getSitePage } from "@/content/site";
import type { IconName } from "@/content/site/types";
import type { CardItem } from "./PostCard";

/** An icon for each post, from the page it leads to. */
const ICONS: Record<string, IconName> = {
  "/services/eligibility-verification/": "shield",
  "/services/prior-authorization/": "fileCheck",
  "/services/dental-coding/": "tooth",
  "/services/medical-coding/": "steth",
  "/services/denial-management/": "alert",
  "/services/payment-posting/": "coins",
  "/services/ar-management/": "chart",
  "/industries/dental/": "scale",
  "/industries/dso/": "building",
  "/technology/": "link",
  "/why-convergeflow/": "search",
};

export type ArticleCard = CardItem & { categories: string[] };

export function cardFor(post: PostMeta): ArticleCard {
  return {
    href: postRoute(post.slug),
    title: post.title,
    body: post.seo.description,
    tag: post.audience,
    icon: ICONS[post.service] ?? "book",
    go: "Read the article",
    meta: `${readingMinutes(post)} min read`,
    categories: post.categories,
  };
}

/** Every published post, in the tracker's publish order. */
export const articleCards = () => PUBLISHED_POSTS.map(cardFor);

/** A card for the service or audience page a post leads to. */
export function serviceCard(route: string): CardItem | null {
  const page = getSitePage(route);
  if (!page) return null;
  return {
    href: page.route,
    title: page.label,
    body: page.seo.description,
    tag: page.group === "services" ? "Service" : page.group === "audiences" ? "Who we help" : "ConvergeFlow",
    icon: ICONS[route] ?? "layers",
    go: page.group === "services" ? "See the service" : "Read more",
  };
}
