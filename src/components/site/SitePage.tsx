import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MotionScope } from "@/components/motion/MotionScope";
import { JsonLd } from "@/components/content/JsonLd";
import type { SitePage as Page } from "@/content/site/types";
import { ROBOTS, SITE_URL, canonicalFor } from "@/lib/site";
import { OG_IMAGE, ORG_ID, WEBSITE_ID, breadcrumbNode, faqSchema, orgRef, serviceNode, webPageNode } from "@/lib/schema";
import { Footer } from "@/components/layout/Footer";
import { ServicesHub } from "@/components/services/ServicesHub";
import { StagePage } from "@/components/services/StagePage";
import { InnerPage } from "@/components/services/InnerPage";
import { ResourcesPage } from "@/components/services/ResourcesPage";
import { AboutPage } from "@/components/company/AboutPage";
import { ContactPage } from "@/components/company/ContactPage";
import { DemoPage } from "@/components/company/DemoPage";
import { AssessmentPage } from "@/components/company/AssessmentPage";
import { PricingPage } from "@/components/company/PricingPage";
import { WhyPage } from "@/components/company/WhyPage";
import { navGroupFor } from "@/content/navigation";
import { getSitePage } from "@/content/site";
import { articleCards } from "@/components/blog/cards";
import { SiteFaq } from "./SiteFaq";

/** Articles add their type and dates; a page held for review passes `index: false`. */
type MetaOptions = { article?: { publishedTime: string | null; modifiedTime?: string | null }; index?: boolean };

/**
 * Page metadata: absolute title, description, robots, the canonical URL with
 * self-referencing hreflang (en-US and x-default: the site's audience is the
 * United States, action plan G1), OpenGraph with en_US locale (G2) and the
 * share image.
 */
export function metadataFor(seo: { title: string; description: string }, route: string, opts: MetaOptions = {}): Metadata {
  const canonical = canonicalFor(route);
  const og = opts.article
    ? {
        type: "article" as const,
        ...(opts.article.publishedTime ? { publishedTime: opts.article.publishedTime } : {}),
        ...(opts.article.modifiedTime ? { modifiedTime: opts.article.modifiedTime } : {}),
      }
    : { type: "website" as const };
  return {
    title: { absolute: seo.title },
    description: seo.description,
    robots: opts.index === false ? { index: false, follow: false } : ROBOTS,
    alternates: canonical ? { canonical, languages: { "en-US": canonical, "x-default": canonical } } : undefined,
    openGraph: {
      title: seo.title,
      description: seo.description,
      siteName: "ConvergeFlow",
      locale: "en_US",
      ...og,
      images: [OG_IMAGE],
      ...(canonical ? { url: canonical } : {}),
    },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [OG_IMAGE.url] },
  };
}

export { OG_IMAGE, ORG_ID, WEBSITE_ID, faqSchema, orgRef };

/** The Company pages, each with its own design. */
const COMPANY_PAGES: Record<string, (props: { page: Page }) => React.JSX.Element> = {
  "/about/": AboutPage,
  "/why-convergeflow/": WhyPage,
  "/pricing/": PricingPage,
  "/contact/": ContactPage,
  "/demo/": DemoPage,
  "/assessment/": AssessmentPage,
  "/resources/": ResourcesPage,
};

/** Home > … > this page, with an item only for ancestors that are built routes. */
function trailFor(page: Page): [string, string][] {
  const trail: [string, string][] = [];
  const segs = page.route.split("/").filter(Boolean);
  let acc = "";
  segs.forEach((seg, i) => {
    acc += `/${seg}`;
    const route = `${acc}/`;
    if (i === segs.length - 1) trail.push([page.label, page.route]);
    else {
      const parent = getSitePage(route);
      if (parent) trail.push([parent.label, route]);
    }
  });
  return trail;
}

/** What each industry page sells, as a Service (action plan S2). */
const AUDIENCE_SERVICE: Record<string, [string, string]> = {
  "/industries/dental/": ["Managed dental billing and coding", "Dental billing"],
  "/industries/medical/": ["Managed medical billing and coding", "Medical billing"],
  "/industries/dso/": ["Revenue cycle management for DSOs and group practices", "Revenue cycle management"],
};

/**
 * Structured data built from the visible page content; null until the site origin
 * is confirmed. Each page carries a short Organization (same @id as the homepage's
 * full one), a WebPage tied to the site WebSite, a BreadcrumbList, a Service node on
 * the service and industry pages, and the FAQ when the page shows one (verbatim).
 */
function schemaFor(page: Page) {
  if (!SITE_URL) return null;
  const url = `${SITE_URL}${page.route}`;
  const audience = AUDIENCE_SERVICE[page.route];
  const service: [string, string] | null =
    page.group === "services" && page.route !== "/services/" ? [page.label, "Revenue cycle management"] : audience ?? null;
  const graph: object[] = [
    orgRef(),
    webPageNode(page.route, page.seo.title, page.seo.description, service ? { mainEntity: { "@id": `${url}#service` } } : {}),
    breadcrumbNode(page.route, trailFor(page)),
  ];
  if (service) graph.push(serviceNode(page.route, service[0], service[1], page.seo.description));
  if (page.faq.length) graph.push({ "@id": `${url}#faq`, ...faqSchema(page.faq) });
  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * One page in its own layout (the Services hub, the eight stage pages, the Who
 * We Help and How It Works pages, other service pages, or a Company page), then
 * the FAQ and the footer carrying the page's call to action.
 */
export function SitePage({ page }: { page: Page }) {
  const Company = COMPANY_PAGES[page.route];
  // service pages outside the eight stages (credentialing, payer contracts) use the inner-page layout
  const inner = Boolean(navGroupFor(page.route)) || (page.group === "services" && !page.stage && page.route !== "/services/");
  // every built route has a layout above; a page without one isn't published
  if (page.route !== "/services/" && !page.stage && !inner && !Company) notFound();
  return (
    <>
      <JsonLd schema={schemaFor(page)} />
      <MotionScope>
        <main id="main" tabIndex={-1}>
          {page.route === "/services/" ? (
            <ServicesHub page={page} />
          ) : page.stage ? (
            <StagePage page={page} />
          ) : inner ? (
            <InnerPage page={page} />
          ) : page.route === "/resources/" ? (
            <ResourcesPage page={page} articles={articleCards()} />
          ) : (
            Company && <Company page={page} />
          )}
          <SiteFaq items={page.faq} />
        </main>
        <Footer cta={page.cta} />
      </MotionScope>
    </>
  );
}
