import { Fragment } from "react";
import { MotionScope } from "@/components/motion/MotionScope";
import { JsonLd } from "@/components/content/JsonLd";
import { Rich, plain } from "@/components/content/Rich";
import { Footer } from "@/components/layout/Footer";
import { SiteFaq } from "@/components/site/SiteFaq";
import { SectionHead } from "@/components/site/Title";
import { Icon } from "@/components/site/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import { OG_IMAGE, WEBSITE_ID, faqSchema, orgRef } from "@/components/site/SitePage";
import { articleOf, formatDate, postRoute, readingMinutes, relatedPosts, type PostMeta } from "@/content/blog";
import type { Article, Block } from "@/content/blog/types";
import { getSitePage } from "@/content/site";
import type { Cta, SitePage } from "@/content/site/types";
import { ButtonLink } from "@/components/ui/Button";
import { plainText, stepOf } from "@/lib/markdown";
import { SITE_URL } from "@/lib/site";
import { cardFor, serviceCard } from "./cards";
import { PostCard } from "./PostCard";
import { PostHero } from "./PostHero";
import styles from "./Post.module.css";

const ASSESSMENT = { label: "Get a free assessment", href: "/assessment/" };

/** The label over the sidebar link, by the kind of page the post leads to. */
const SIDE_KICKER = { services: "The service", audiences: "Who we help", company: "From ConvergeFlow" } as const;

/* ------------------------------------------------------- structured data */

/** Article, breadcrumbs, the visible FAQ and (where the tracker asks) the numbered steps as a HowTo. */
function postSchema(post: PostMeta, article: Article) {
  if (!SITE_URL) return null;
  const url = `${SITE_URL}${postRoute(post.slug)}`;
  const graph: object[] = [
    orgRef(),
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.seo.description,
      url,
      mainEntityOfPage: { "@type": "WebPage", "@id": `${url}#webpage`, url, name: post.seo.title, isPartOf: { "@id": WEBSITE_ID }, breadcrumb: { "@id": `${url}#breadcrumb` } },
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      image: `${SITE_URL}${OG_IMAGE.url}`,
      ...(post.date ? { datePublished: post.date, dateModified: post.date } : {}),
      keywords: [post.keyword, ...post.keywords].join(", "),
      wordCount: article.words,
      inLanguage: "en-US",
      articleSection: "Resources",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Resources", item: `${SITE_URL}/resources/` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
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

/* ---------------------------------------------------------------- body */

function BlockView({ b, label }: { b: Block; label: string }) {
  switch (b.kind) {
    case "p":
      return (
        <p>
          <Rich text={b.text} />
        </p>
      );
    case "ul":
      return (
        <ul className={styles.ul}>
          {b.items.map((it) => (
            <li key={it}>
              <Rich text={it} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className={styles.ol}>
          {b.items.map((it, k) => (
            <li key={it}>
              <span className={styles.olNum} aria-hidden="true">
                {k + 1}
              </span>
              <span>
                <Rich text={it} />
              </span>
            </li>
          ))}
        </ol>
      );
    case "table": {
      const numbered = b.head[0] === "#";
      return (
        // Wide tables scroll sideways on small screens; the region can be focused and scrolled by keyboard.
        <div className={styles.tableWrap} role="region" aria-label={label} tabIndex={0}>
          <table className={styles.table} data-numbered={numbered || undefined}>
            <thead>
              <tr>
                {b.head.map((h, k) => (
                  <th key={k} scope="col">
                    {h || <span className="visually-hidden">Item</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, k) => (
                    // the label heads each cell when rows stack on a phone
                    <td key={k} data-label={b.head[k] || undefined}>
                      <Rich text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
  }
}

/** The link to the page a post leads to (a service, an audience or a company page). */
function ServiceLink({ page, className = "" }: { page: SitePage; className?: string }) {
  return (
    <SmartLink href={page.route} className={`${styles.sideCard} ${className}`}>
      <span className={styles.sideKicker}>{SIDE_KICKER[page.group]}</span>
      <b>{page.label}</b>
      <span className={styles.sideGo}>
        {page.group === "services" ? "See how we run it" : "Read more"}
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 8h9.5M8.5 4l4 4-4 4" />
        </svg>
      </span>
    </SmartLink>
  );
}

/**
 * The article between a sticky "On this page" list (left) and, on wide
 * screens, a sticky rail with the free assessment and the matching service
 * (right). Narrower screens keep the service link under the contents; phones
 * show it after the article.
 */
function ArticleBody({ post, article }: { post: PostMeta; article: Article }) {
  const service = getSitePage(post.service);
  return (
    <section className={`section ${styles.article}`} aria-label="Article">
      <div className={`container ${styles.wrap} ${styles.layout}`}>
        <aside className={styles.side}>
          <nav className={styles.toc} aria-label="On this page">
            <p className={styles.tocHead}>On this page</p>
            <ol>
              {article.quick && (
                <li>
                  <SmartLink href="#quick-answer">Quick answer</SmartLink>
                </li>
              )}
              {article.sections.map((s) => (
                <li key={s.id}>
                  <SmartLink href={`#${s.id}`}>{s.title}</SmartLink>
                </li>
              ))}
              {article.faq.length > 0 && (
                <li>
                  <SmartLink href="#faq">Frequently asked questions</SmartLink>
                </li>
              )}
            </ol>
          </nav>
          {service && <ServiceLink page={service} className={styles.sideOnly} />}
        </aside>

        <article className={styles.body}>
          {article.quick && (
            <div id="quick-answer" className={styles.quick}>
              <p className={styles.quickLabel}>
                <Icon name="check" />
                Quick answer
              </p>
              <p>
                <Rich text={article.quick} />
              </p>
            </div>
          )}
          {article.sections.map((s) => (
            <Fragment key={s.id}>
              <h2 id={s.id} className={styles.h2}>
                {s.title}
              </h2>
              {s.blocks.map((b, k) => (
                <BlockView key={k} b={b} label={s.title} />
              ))}
            </Fragment>
          ))}
        </article>

        <aside className={styles.rail} aria-label="Next steps">
          <div className={styles.railCard}>
            <span className={styles.sideKicker}>Free assessment</span>
            <b>See where claims and payments stall.</b>
            <p>A free review of your revenue cycle, with a written summary of what to fix first.</p>
            <ButtonLink href="/assessment/" size="sm">
              Get my assessment
            </ButtonLink>
          </div>
          {service && <ServiceLink page={service} />}
        </aside>
      </div>
    </section>
  );
}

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

/** A post: hero, the article with its contents, the FAQ, related reading, then the footer's call to action. */
export function PostPage({ post }: { post: PostMeta }) {
  const article = articleOf(post);
  return (
    <>
      <JsonLd schema={postSchema(post, article)} />
      <MotionScope>
        <main id="main" tabIndex={-1}>
          <PostHero title={post.title} audience={post.audience} lead={plain(post.seo.description)} date={post.date} dateLabel={post.date ? formatDate(post.date) : null} minutes={readingMinutes(post)} />
          <ArticleBody post={post} article={article} />
          <SiteFaq items={article.faq} title="Frequently asked" accent="questions." />
          <RelatedReading post={post} />
        </main>
        <Footer cta={ctaFor(post, article)} />
      </MotionScope>
    </>
  );
}
