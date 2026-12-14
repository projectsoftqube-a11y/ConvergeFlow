import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SitePage, metadataFor } from "@/components/site/SitePage";
import { GuidePage } from "@/components/guides/GuidePage";
import { SITE_PAGES, getSitePage, routeFromSlug } from "@/content/site";
import { GUIDES, getGuide } from "@/content/guides";
import { CASE_STUDIES_PAGES, caseStudyRoute, getCaseStudy } from "@/content/case-studies";
import { CASE_STUDIES_SEO, CaseStudiesIndex, CaseStudyPage } from "@/components/case-studies/CaseStudies";

const segments = (route: string) => route.split("/").filter(Boolean);

/** Every built page except /demo/ (its own route), the long-form pages (drafts render for review, noindex) and any case studies. */
export function generateStaticParams() {
  const caseStudies = CASE_STUDIES_PAGES.length ? ["/case-studies/", ...CASE_STUDIES_PAGES.map((c) => caseStudyRoute(c.slug))] : [];
  return [...SITE_PAGES.filter((p) => p.route !== "/demo/").map((p) => p.route), ...GUIDES.map((g) => g.route), ...caseStudies].map((route) => ({ slug: segments(route) }));
}

export async function generateMetadata({ params }: PageProps<"/[...slug]">): Promise<Metadata> {
  const { slug } = await params;
  const route = routeFromSlug(slug);
  const guide = getGuide(route);
  if (guide) return metadataFor(guide.seo, guide.route, { index: !guide.draft });
  if (route === "/case-studies/" && CASE_STUDIES_PAGES.length) return metadataFor(CASE_STUDIES_SEO, route);
  const study = getCaseStudy(route);
  if (study) return metadataFor({ title: study.title, description: study.summary }, route, { article: { publishedTime: study.date } });
  const page = getSitePage(route);
  return page ? metadataFor(page.seo, page.route, { index: !page.draft }) : {};
}

/*
 * Every listed path is fully prerendered with its content in the first HTML.
 * params are awaited outside any <Suspense>: inside one, the content arrived
 * after an empty fallback and was only swapped in once its stylesheets had
 * loaded, which held Largest Contentful Paint back by about two seconds on
 * mobile (SEO verification, D4a). Unlisted paths are rendered on request and
 * rejected with notFound().
 */
export default async function Page({ params }: PageProps<"/[...slug]">) {
  const { slug } = await params;
  const route = routeFromSlug(slug);
  const guide = getGuide(route);
  if (guide) return <GuidePage guide={guide} />;
  // case studies (action plan U3): only once at least one is approved
  if (route === "/case-studies/" && CASE_STUDIES_PAGES.length) return <CaseStudiesIndex />;
  const study = getCaseStudy(route);
  if (study) return <CaseStudyPage study={study} />;
  const page = getSitePage(route);
  if (!page || page.route === "/demo/") notFound();
  return <SitePage page={page} />;
}
