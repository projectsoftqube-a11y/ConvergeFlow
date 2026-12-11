/**
 * The blog, for server code: posts with their bodies. Modules that ship to the
 * browser import routes from "./routes" instead, which carries no article text.
 */
import { parseArticle } from "@/lib/markdown";
import { BODIES } from "./bodies";
import { POSTS } from "./posts";
import type { PostCategory, PostMeta } from "./types";

export type { PostMeta } from "./types";
export { postRoute } from "./routes";

/** Every post, including those held for review (each has a page, but noindex and unlinked). */
export const ALL_POSTS = POSTS;

/** Posts that are listed, linked, in the sitemap and open to search. */
export const PUBLISHED_POSTS = POSTS.filter((p) => p.published);

export const POST_CATEGORIES: PostCategory[] = ["Dental", "Medical", "DSOs & groups", "Choosing a partner"];

export const getPost = (slug: string): PostMeta | undefined => POSTS.find((p) => p.slug === slug);

export const articleOf = (post: PostMeta) => parseArticle(BODIES[post.slug] ?? "");

/** Minutes to read at about 220 words a minute, never less than one. */
export const readingMinutesOf = (words: number) => Math.max(1, Math.round(words / 220));
export const readingMinutes = (post: PostMeta) => readingMinutesOf(articleOf(post).words);

/** "2026-12-09" -> "December 9, 2026" (fixed locale and time zone, so every render agrees). */
export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));

/**
 * Two or three published posts to read next: the post's own picks first, then
 * published posts for the same audience, so a held post never leaves a gap.
 */
export function relatedPosts(post: PostMeta, max = 3): PostMeta[] {
  const picks = post.related.map(getPost).filter((p): p is PostMeta => Boolean(p?.published && p.slug !== post.slug));
  const fill = PUBLISHED_POSTS.filter((p) => p.slug !== post.slug && !picks.includes(p) && p.categories.some((c) => post.categories.includes(c)));
  return [...picks, ...fill].slice(0, max);
}
