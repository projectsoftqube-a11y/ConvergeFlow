import { MotionScope } from "@/components/motion/MotionScope";
import { JsonLd } from "@/components/content/JsonLd";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { Footer } from "@/components/layout/Footer";
import { PostHero } from "@/components/blog/PostHero";
import { PostCard } from "@/components/blog/PostCard";
import post from "@/components/blog/Post.module.css";
import { formatDate } from "@/content/blog";
import { CASE_STUDIES_PAGES, caseStudyRoute, type CaseStudy } from "@/content/case-studies";
import type { Cta } from "@/content/site/types";
import { parseArticle } from "@/lib/markdown";
import { OG_IMAGE, ORG_ID, breadcrumbNode, imageObject, orgRef, webPageNode } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";
import styles from "./CaseStudies.module.css";

const CTA: Cta = {
  title: "See what we would find",
  accent: "in your practice.",
  body: "A free revenue cycle assessment reviews where claims and payments stall today, with a written summary of what to fix first.",
  actions: [
    { label: "Get a free assessment", href: "/assessment/" },
    { label: "Request a Demo", href: "/demo/" },
  ],
};

export const CASE_STUDIES_SEO = {
  title: "Case Studies: Dental & Medical Billing Results | ConvergeFlow",
  description: "How dental and medical practices changed days in A/R, clean claim rate, denials and collections after handing their revenue cycle to ConvergeFlow.",
};

/** Before/after metrics as a row of tiles. */
function Metrics({ items }: { items: CaseStudy["metrics"] }) {
  return (
    <dl className={styles.metrics}>
      {items.map((m) => (
        <div key={m.label} className={styles.metric}>
          <dt>{m.label}</dt>
          <dd>
            <span className={styles.before}>{m.before}</span>
            <span aria-hidden="true">→</span>
            <span className={styles.after}>{m.after}</span>
            <small>{m.period}</small>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** /case-studies/: every approved case study as a card (action plan U3). */
export function CaseStudiesIndex() {
  const schema = SITE_URL
    ? { "@context": "https://schema.org", "@graph": [orgRef(), webPageNode("/case-studies/", CASE_STUDIES_SEO.title, CASE_STUDIES_SEO.description), breadcrumbNode("/case-studies/", [["Case studies", "/case-studies/"]])] }
    : null;
  return (
    <>
      <JsonLd schema={schema} />
      <MotionScope>
        <main id="main" tabIndex={-1}>
          <PostHero
            title="Client results,"
            accent="with the numbers."
            audience="Case studies"
            lead="What changed for practices that handed us their revenue cycle: the starting point, the work, and the before-and-after measures."
            crumbs={[
              ["Home", "/"],
              ["Case studies", "/case-studies/"],
            ]}
            byline={false}
          />
          <section className={`section ${post.related}`} aria-label="Case studies">
            <div className={`container ${post.wrap}`}>
              <ul className={post.relatedGrid}>
                {CASE_STUDIES_PAGES.map((c, k) => (
                  <li key={c.slug}>
                    <PostCard item={{ href: caseStudyRoute(c.slug), title: c.title, body: c.summary, tag: c.practiceType, icon: "chart", go: "Read the case study" }} k={k} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </main>
        <Footer cta={CTA} />
      </MotionScope>
    </>
  );
}

/** /case-studies/<slug>/: one case study with its metrics, story and quote (Article schema). */
export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const route = caseStudyRoute(study.slug);
  const article = parseArticle(study.body);
  const schema = SITE_URL
    ? {
        "@context": "https://schema.org",
        "@graph": [
          orgRef(),
          webPageNode(route, study.title, study.summary),
          breadcrumbNode(route, [
            ["Case studies", "/case-studies/"],
            [study.title, route],
          ]),
          {
            "@type": "Article",
            "@id": `${SITE_URL}${route}#article`,
            headline: study.title,
            description: study.summary,
            datePublished: study.date,
            author: { "@id": ORG_ID },
            publisher: { "@id": ORG_ID },
            image: imageObject(OG_IMAGE.url, OG_IMAGE.width, OG_IMAGE.height, OG_IMAGE.alt),
            mainEntityOfPage: { "@id": `${SITE_URL}${route}#webpage` },
          },
        ],
      }
    : null;
  return (
    <>
      <JsonLd schema={schema} />
      <MotionScope>
        <main id="main" tabIndex={-1}>
          <PostHero
            title={study.title}
            audience={`Case study · ${study.practiceType}`}
            lead={study.summary}
            crumbs={[
              ["Home", "/"],
              ["Case studies", "/case-studies/"],
              [study.client, route],
            ]}
            date={study.date}
            dateLabel={formatDate(study.date)}
            byline={false}
          />
          <section className={`section ${styles.metricsSection}`} aria-label="Results">
            <div className={`container ${post.wrap}`}>
              <Metrics items={study.metrics} />
            </div>
          </section>
          <ArticleLayout
            article={article}
            after={
              study.quote && (
                <figure className={styles.quote}>
                  <blockquote>&ldquo;{study.quote.text}&rdquo;</blockquote>
                  <figcaption>
                    <b>{study.quote.person}</b>, {study.quote.role}
                  </figcaption>
                </figure>
              )
            }
          />
        </main>
        <Footer cta={CTA} />
      </MotionScope>
    </>
  );
}
