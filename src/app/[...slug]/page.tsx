import { Suspense } from "react";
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
 * Listed paths are fully prerendered. With Partial Prefetching on, params are
 * awaited inside <Suspense> so navigation stays instant; unlisted paths are
 * rendered on request and rejected with notFound().
 */
export default function Page({ params }: PageProps<"/[...slug]">) {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "var(--navy-900)" }} />}>
      <ResolvedPage params={params} />
    </Suspense>
  );
}

async function ResolvedPage({ params }: Pick<PageProps<"/[...slug]">, "params">) {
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
