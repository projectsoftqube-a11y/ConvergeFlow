import type { Faq } from "@/content/site/types";

/** The audiences a post can be filtered by on the Resources page. */
export type PostCategory = "Dental" | "Medical" | "DSOs & groups" | "Choosing a partner";

/** One post's metadata, from the blog pack's tracker (the Markdown body is in bodies.ts). */
export type PostMeta = {
  slug: string;
  /** A short label for menus and footer links. */
  short: string;
  /** The post's H1. */
  title: string;
  /** Title tag and meta description. */
  seo: { title: string; description: string };
  keyword: string;
  keywords: string[];
  /** Shown on the post and its card. */
  audience: string;
  categories: PostCategory[];
  /** Structured data the tracker asks for. */
  schema: ("Article" | "FAQPage" | "HowTo")[];
  /** The tracker's specialist review priority. */
  review: "High" | "Medium" | "Low";
  /** False until a billing specialist has reviewed the post: unlisted, out of the sitemap, noindex. */
  published: boolean;
  /** ISO date shown on the post and used as datePublished; null while unpublished. */
  date: string | null;
  /** ISO date of the last genuine revision (dateModified, sitemap lastmod); omit when never revised. */
  updated?: string;
  /** Slug of the author in src/content/site/people.ts; without one the byline reads "the ConvergeFlow team". */
  author?: string;
  /** Slug of the reviewer (a credentialed person) in people.ts, for reviewedBy. */
  reviewer?: string;
  /** The service or audience page the post leads to. */
  service: string;
  /** Related posts, by slug, in order of preference. */
  related: string[];
};

/** Inline text keeps the site's markup: **bold** and [label](/route/). */
export type Block =
  | { kind: "p"; text: string }
  | { kind: "h3"; text: string; id: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] }
  | { kind: "table"; head: string[]; rows: string[][] };

export type ArticleSection = { id: string; title: string; blocks: Block[] };

/** A post's body, split into the parts the page lays out separately. */
export type Article = {
  /** The "Quick answer" paragraph, without its label. */
  quick: string | null;
  /** Paragraphs before the first section (a definition or summary), shown first. */
  intro: Block[];
  sections: ArticleSection[];
  /** The "Frequently asked questions" section, as questions and answers. */
  faq: Faq[];
  /** The closing "How ConvergeFlow helps" paragraphs. */
  helps: string[];
  words: number;
};
