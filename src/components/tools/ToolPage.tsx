import type { ReactNode } from "react";
import { MotionScope } from "@/components/motion/MotionScope";
import { JsonLd } from "@/components/content/JsonLd";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { Footer } from "@/components/layout/Footer";
import { SiteFaq } from "@/components/site/SiteFaq";
import { PostHero } from "@/components/blog/PostHero";
import { getSitePage } from "@/content/site";
import type { Cta } from "@/content/site/types";
import { parseArticle } from "@/lib/markdown";
import { breadcrumbNode, faqSchema, orgRef, webPageNode } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";
import styles from "./Tools.module.css";

const CTA: Cta = {
  title: "Want the numbers",
  accent: "worked for you?",
  body: "Our free revenue cycle assessment looks at where claims and payments stall in your practice, with a written summary of what to fix first.",
  actions: [
    { label: "Get a free assessment", href: "/assessment/" },
    { label: "Request a Demo", href: "/demo/" },
  ],
};

/** A free tool (action plan X9): hero, the tool, then how to read it and an FAQ. */
export function ToolPage({
  route,
  label,
  seo,
  hero,
  related,
  body,
  children,
}: {
  route: string;
  label: string;
  seo: { title: string; description: string };
  hero: { eyebrow: string; title: string; accent: string; lead: string };
  related: string;
  body: string;
  children: ReactNode;
}) {
  const article = parseArticle(body);
  const schema = SITE_URL
    ? {
        "@context": "https://schema.org",
        "@graph": [
          orgRef(),
          webPageNode(route, seo.title, seo.description),
          breadcrumbNode(route, [
            ["Resources", "/resources/"],
            [label, route],
          ]),
          ...(article.faq.length ? [{ "@id": `${SITE_URL}${route}#faq`, ...faqSchema(article.faq) }] : []),
        ],
      }
    : null;
  return (
    <>
      <JsonLd schema={schema} />
      <MotionScope>
        <main id="main" tabIndex={-1}>
          <PostHero
            title={hero.title}
            accent={hero.accent}
            audience={hero.eyebrow}
            lead={hero.lead}
            crumbs={[
              ["Home", "/"],
              ["Resources", "/resources/"],
              [label, route],
            ]}
            byline={false}
          />
          <section className={`section ${styles.tool}`} aria-label={label}>
            <div className={`container ${styles.wrap}`}>{children}</div>
          </section>
          <ArticleLayout article={article} related={getSitePage(related)} />
          <SiteFaq items={article.faq} title="Frequently asked" accent="questions." />
        </main>
        <Footer cta={CTA} />
      </MotionScope>
    </>
  );
}
