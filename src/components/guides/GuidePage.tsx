import { MotionScope } from "@/components/motion/MotionScope";
import { JsonLd } from "@/components/content/JsonLd";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { Footer } from "@/components/layout/Footer";
import { SiteFaq } from "@/components/site/SiteFaq";
import { SectionHead } from "@/components/site/Title";
import { PostHero } from "@/components/blog/PostHero";
import { PostCard, type CardItem } from "@/components/blog/PostCard";
import { cardFor, serviceCard } from "@/components/blog/cards";
import styles from "@/components/blog/Post.module.css";
import { formatDate, getPost, readingMinutesOf } from "@/content/blog";
import { getSitePage } from "@/content/site";
import { getGuide, type GuidePage as Guide } from "@/content/guides";
import { parseArticle } from "@/lib/markdown";
import { breadcrumbNode, faqSchema, orgRef, serviceNode, webPageNode } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

/** Home > parent > this page. */
function trailOf(g: Guide): [string, string][] {
  const parent = g.parent ? getGuide(g.parent) : undefined;
  return [...(parent ? [[parent.label, parent.route] as [string, string]] : []), [g.label, g.route]];
}

/** WebPage (with its revision date), breadcrumbs, a Service for service pages, and the visible FAQ. */
function guideSchema(g: Guide, faq: ReturnType<typeof parseArticle>["faq"]) {
  if (!SITE_URL) return null;
  const url = `${SITE_URL}${g.route}`;
  const isService = g.kind === "service" && g.service;
  const graph: object[] = [
    orgRef(),
    webPageNode(g.route, g.seo.title, g.seo.description, { dateModified: g.updated, ...(isService ? { mainEntity: { "@id": `${url}#service` } } : {}) }),
    breadcrumbNode(g.route, trailOf(g)),
  ];
  if (isService) graph.push(serviceNode(g.route, g.service!.name, g.service!.serviceType, g.seo.description));
  if (faq.length) graph.push({ "@id": `${url}#faq`, ...faqSchema(faq) });
  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * A card for any internal route: a site page, a long-form page or a post. A
 * draft is only shown from another draft, so the comparison set links to
 * itself while live pages never point at an unpublished page.
 */
function cardForRoute(route: string, fromDraft = false): CardItem | null {
  const site = serviceCard(route);
  if (site) return site;
  const guide = getGuide(route);
  if (guide && (!guide.draft || fromDraft)) {
    const tag = guide.kind === "compare" ? "Comparison" : guide.parent ? "Specialty" : "Service";
    return { href: guide.route, title: guide.label, body: guide.seo.description, tag, icon: "layers", go: "Read more" };
  }
  const post = route.startsWith("/resources/") ? getPost(route.split("/").filter(Boolean)[1] ?? "") : undefined;
  if (post?.published) return cardFor(post);
  return null;
}

/**
 * A long-form page: hero, the article with its contents and rail, the FAQ,
 * related pages, then the footer's call to action.
 */
export function GuidePage({ guide }: { guide: Guide }) {
  const article = parseArticle(guide.body);
  const related = guide.related.map((r) => cardForRoute(r, guide.draft)).filter((c): c is CardItem => Boolean(c));
  const railPage = guide.related.map((r) => getSitePage(r)).find(Boolean);
  const crumbs: [string, string][] = [["Home", "/"], ...trailOf(guide)];
  return (
    <>
      <JsonLd schema={guideSchema(guide, article.faq)} />
      <MotionScope>
        <main id="main" tabIndex={-1}>
          <PostHero
            title={guide.hero.title}
            accent={guide.hero.accent}
            audience={guide.hero.eyebrow}
            lead={guide.hero.lead}
            crumbs={crumbs}
            updated={guide.updated}
            updatedLabel={formatDate(guide.updated)}
            minutes={guide.kind === "legal" ? undefined : readingMinutesOf(article.words)}
            byline={false}
          />
          <ArticleLayout article={article} related={railPage} />
          <SiteFaq items={article.faq} title="Frequently asked" accent="questions." />
          {related.length > 0 && (
            <section className={`section ${styles.related}`} aria-labelledby="related-title">
              <div className={`container ${styles.wrap}`}>
                <SectionHead id="related-title" eyebrow="Keep exploring" title="Related" accent="pages." />
                <ul className={styles.relatedGrid}>
                  {related.map((item, k) => (
                    <li key={item.href}>
                      <PostCard item={item} k={k} />
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}
        </main>
        <Footer cta={guide.cta} />
      </MotionScope>
    </>
  );
}
