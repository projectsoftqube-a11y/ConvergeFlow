import { MotionScope } from "@/components/motion/MotionScope";
import { JsonLd } from "@/components/content/JsonLd";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { Footer } from "@/components/layout/Footer";
import { PostHero } from "@/components/blog/PostHero";
import { SmartLink } from "@/components/ui/SmartLink";
import { getSitePage } from "@/content/site";
import type { Cta } from "@/content/site/types";
import { GLOSSARY, getTerm, glossaryRoute, type GlossaryTerm } from "@/content/glossary";
import { parseArticle } from "@/lib/markdown";
import { breadcrumbNode, orgRef, webPageNode } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";
import styles from "./Glossary.module.css";

export const GLOSSARY_SEO = {
  title: "Dental & Medical Billing Glossary | ConvergeFlow",
  description: "Plain-English definitions of revenue cycle terms: ERA, EOB, clean claim rate, days in A/R, CARC codes, CDT, CPT, ICD-10-CM, predetermination and more.",
};

const SET_ID = () => `${SITE_URL}/glossary/#set`;

const CTA: Cta = {
  title: "Heard a term from a payer",
  accent: "you'd rather not chase?",
  body: "Our specialists work these every day. Get a free review of where your revenue cycle stalls.",
  actions: [
    { label: "Get a free assessment", href: "/assessment/" },
    { label: "Request a Demo", href: "/demo/" },
  ],
};

/** First letter for the A to Z index (numbers and symbols group under "#"). */
const letterOf = (t: GlossaryTerm) => (/^[a-z]/i.test(t.term) ? t.term[0].toUpperCase() : "#");

/** /glossary/: every term A to Z with its one-line definition (DefinedTermSet). */
export function GlossaryHub() {
  const groups = new Map<string, GlossaryTerm[]>();
  for (const t of GLOSSARY) groups.set(letterOf(t), [...(groups.get(letterOf(t)) ?? []), t]);
  const schema = SITE_URL
    ? {
        "@context": "https://schema.org",
        "@graph": [
          orgRef(),
          webPageNode("/glossary/", GLOSSARY_SEO.title, GLOSSARY_SEO.description, { mainEntity: { "@id": SET_ID() } }),
          breadcrumbNode("/glossary/", [["Glossary", "/glossary/"]]),
          {
            "@type": "DefinedTermSet",
            "@id": SET_ID(),
            name: "ConvergeFlow revenue cycle glossary",
            description: GLOSSARY_SEO.description,
            url: `${SITE_URL}/glossary/`,
            hasDefinedTerm: GLOSSARY.map((t) => ({ "@type": "DefinedTerm", "@id": `${SITE_URL}${glossaryRoute(t.slug)}#term`, name: t.term, url: `${SITE_URL}${glossaryRoute(t.slug)}` })),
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
            title="Revenue cycle terms,"
            accent="in plain English."
            audience="Glossary"
            lead={`${GLOSSARY.length} definitions dental and medical practices meet on remittances, payer calls and reports, each with an example and where it fits in the revenue cycle.`}
            crumbs={[
              ["Home", "/"],
              ["Glossary", "/glossary/"],
            ]}
            byline={false}
          />
          <section className={`section ${styles.hub}`} aria-label="Glossary terms">
            <div className={`container ${styles.wrap}`}>
              <nav className={styles.letters} aria-label="Jump to a letter">
                {[...groups.keys()].map((l) => (
                  <SmartLink key={l} href={`#letter-${l === "#" ? "num" : l}`}>
                    {l}
                  </SmartLink>
                ))}
              </nav>
              {[...groups.entries()].map(([l, terms]) => (
                <div key={l} id={`letter-${l === "#" ? "num" : l}`} className={styles.group}>
                  <h2 className={styles.letter}>{l}</h2>
                  <ul className={styles.list}>
                    {terms.map((t) => (
                      <li key={t.slug} className={styles.item}>
                        <SmartLink href={glossaryRoute(t.slug)} className={styles.term}>
                          {t.term}
                        </SmartLink>
                        <p>{t.short}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </main>
        <Footer cta={CTA} />
      </MotionScope>
    </>
  );
}

/** /glossary/<slug>/: the definition, why it matters, an example, related terms (DefinedTerm). */
export function GlossaryTermPage({ term }: { term: GlossaryTerm }) {
  const article = parseArticle(term.body);
  const route = glossaryRoute(term.slug);
  const related = term.related.map(getTerm).filter((t): t is GlossaryTerm => Boolean(t));
  const service = term.links.map((r) => getSitePage(r)).find(Boolean);
  const schema = SITE_URL
    ? {
        "@context": "https://schema.org",
        "@graph": [
          orgRef(),
          webPageNode(route, `${term.term}: definition`, term.short, { mainEntity: { "@id": `${SITE_URL}${route}#term` } }),
          breadcrumbNode(route, [
            ["Glossary", "/glossary/"],
            [term.term, route],
          ]),
          {
            "@type": "DefinedTerm",
            "@id": `${SITE_URL}${route}#term`,
            name: term.term,
            description: term.short,
            url: `${SITE_URL}${route}`,
            inDefinedTermSet: { "@type": "DefinedTermSet", "@id": SET_ID(), name: "ConvergeFlow revenue cycle glossary", url: `${SITE_URL}/glossary/` },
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
            title={term.term}
            audience="Glossary"
            lead={term.short}
            crumbs={[
              ["Home", "/"],
              ["Glossary", "/glossary/"],
              [term.term, route],
            ]}
            byline={false}
          />
          <ArticleLayout
            article={article}
            related={service}
            after={
              related.length > 0 && (
                <div className={styles.related}>
                  <p className={styles.relatedHead}>Related terms</p>
                  <ul>
                    {related.map((t) => (
                      <li key={t.slug}>
                        <SmartLink href={glossaryRoute(t.slug)}>{t.term}</SmartLink>
                      </li>
                    ))}
                    <li>
                      <SmartLink href="/glossary/">All terms</SmartLink>
                    </li>
                  </ul>
                </div>
              )
            }
          />
        </main>
        <Footer cta={CTA} />
      </MotionScope>
    </>
  );
}
