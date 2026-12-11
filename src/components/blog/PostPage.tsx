import { MotionScope } from "@/components/motion/MotionScope";
import { JsonLd } from "@/components/content/JsonLd";
import { plain } from "@/components/content/Rich";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { AuthorCard } from "@/components/content/AuthorCard";
import { Footer } from "@/components/layout/Footer";
import { SiteFaq } from "@/components/site/SiteFaq";
import { SectionHead } from "@/components/site/Title";
import { articleOf, formatDate, postRoute, readingMinutes, relatedPosts, type PostMeta } from "@/content/blog";
import type { Article, Block } from "@/content/blog/types";
import { getSitePage } from "@/content/site";
import { getPerson } from "@/content/site/people";
import type { Cta } from "@/content/site/types";
import { plainText, stepOf } from "@/lib/markdown";
import { OG_IMAGE, ORG_ID, WEBSITE_ID, breadcrumbNode, faqSchema, imageObject, orgRef, personNode } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";
import { cardFor, serviceCard } from "./cards";
import { PostCard } from "./PostCard";
import { PostHero } from "./PostHero";
import styles from "./Post.module.css";

const ASSESSMENT = { label: "Get a free assessment", href: "/assessment/" };

/* ------------------------------------------------------- structured data */

/**
 * Article (with a named Person author and reviewer once people.ts lists them,
 * otherwise the organization), breadcrumbs, the visible FAQ and, where the
 * tracker asks, the numbered steps as a HowTo.
 */
function postSchema(post: PostMeta, article: Article) {
  if (!SITE_URL) return null;
  const url = `${SITE_URL}${postRoute(post.slug)}`;
  const author = getPerson(post.author);
  const reviewer = getPerson(post.reviewer);
  const graph: object[] = [
    orgRef(),
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.seo.description,
      url,
      mainEntityOfPage: { "@type": "WebPage", "@id": `${url}#webpage`, url, name: post.seo.title, isPartOf: { "@id": WEBSITE_ID }, breadcrumb: { "@id": `${url}#breadcrumb` } },
      author: author ? { "@id": `${SITE_URL}/about/#${author.slug}` } : { "@id": ORG_ID },
      ...(reviewer ? { reviewedBy: { "@id": `${SITE_URL}/about/#${reviewer.slug}` } } : {}),
      publisher: { "@id": ORG_ID },
      image: imageObject(OG_IMAGE.url, OG_IMAGE.width, OG_IMAGE.height, OG_IMAGE.alt),
      ...(post.date ? { datePublished: post.date, dateModified: post.updated ?? post.date } : {}),
      keywords: [post.keyword, ...post.keywords].join(", "),
      wordCount: article.words,
      inLanguage: "en-US",
      articleSection: "Resources",
    },
    breadcrumbNode(postRoute(post.slug), [
      ["Resources", "/resources/"],
      [post.title, postRoute(post.slug)],
    ]),
  ];
  if (author) graph.push(personNode(author));
  if (reviewer && reviewer.slug !== author?.slug) graph.push(personNode(reviewer));
  if (post.schema.includes("FAQPage") && article.faq.length) graph.push({ "@id": `${url}#faq`, ...faqSchema(article.faq) });
  if (post.schema.includes("HowTo")) {
    const steps = article.sections.flatMap((s) => s.blocks).find((b): b is Extract<Block, { kind: "ol" }> => b.kind === "ol");
    const section = article.sections.find((s) => s.blocks.some((b) => b === steps));
    if (steps && section)
      graph.push({
        "@type": "HowTo",
        "@id": `${url}#howto`,
        name: section.title.replace(/\?$/, ""),
        step: steps.items.map((item, k) => {
          const st = stepOf(item);
          return { "@type": "HowToStep", position: k + 1, name: st.name, text: st.text, url: `${url}#${section.id}` };
        }),
      });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

/* ------------------------------------------------------------- sections */

/** Two or three related posts, then the page the post leads to. */
function RelatedReading({ post }: { post: PostMeta }) {
  const posts = relatedPosts(post);
  const service = serviceCard(post.service);
  if (!posts.length && !service) return null;
  return (
    <section className={`section ${styles.related}`} aria-labelledby="related-title">
      <div className={`container ${styles.wrap}`}>
        <SectionHead id="related-title" eyebrow="Keep reading" title="Related" accent="reading." />
        <ul className={styles.relatedGrid}>
          {posts.map((p, k) => (
            <li key={p.slug}>
              <PostCard item={cardFor(p)} k={k} />
            </li>
          ))}
          {service && (
            <li>
              <PostCard item={service} k={posts.length} />
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}

/** The closing call to action: the post's "How ConvergeFlow helps", without its link sentence. */
function ctaFor(post: PostMeta, article: Article): Cta {
  const body = plainText(
    article.helps
      .join(" ")
      .replace(/(?:^|\s)[^.]*\]\(\/assessment\/\)[^.]*\.\s*$/, "")
      .trim(),
  );
  const service = getSitePage(post.service);
  return {
    title: "How ConvergeFlow",
    accent: "helps.",
    body: body || "ConvergeFlow is a managed revenue cycle service for dental and medical practices.",
    actions: [ASSESSMENT, ...(service ? [{ label: service.label, href: service.route }] : [])],
  };
}

/** A post: hero, the article with its contents, the author, the FAQ, related reading, then the footer's call to action. */
export function PostPage({ post }: { post: PostMeta }) {
  const article = articleOf(post);
  const author = getPerson(post.author);
  const reviewer = getPerson(post.reviewer);
  return (
    <>
      <JsonLd schema={postSchema(post, article)} />
      <MotionScope>
        <main id="main" tabIndex={-1}>
          <PostHero
            title={post.title}
            audience={post.audience}
            lead={plain(post.seo.description)}
            date={post.date}
            dateLabel={post.date ? formatDate(post.date) : null}
            updatedLabel={post.updated && post.updated !== post.date ? formatDate(post.updated) : null}
            updated={post.updated ?? null}
            minutes={readingMinutes(post)}
            byline={author ? { name: author.name, href: `/about/#${author.slug}` } : null}
          />
          <ArticleLayout article={article} related={getSitePage(post.service)} after={<AuthorCard author={author} reviewer={reviewer} />} />
          <SiteFaq items={article.faq} title="Frequently asked" accent="questions." />
          <RelatedReading post={post} />
        </main>
        <Footer cta={ctaFor(post, article)} />
      </MotionScope>
    </>
  );
}
