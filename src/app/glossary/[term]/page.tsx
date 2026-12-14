import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GlossaryTermPage } from "@/components/glossary/Glossary";
import { metadataFor } from "@/components/site/SitePage";
import { GLOSSARY, getTerm, glossaryRoute } from "@/content/glossary";

/** One page per term (action plan X5), all prerendered. */
export function generateStaticParams() {
  return GLOSSARY.map((t) => ({ term: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/glossary/[term]">): Promise<Metadata> {
  const { term: slug } = await params;
  const term = getTerm(slug);
  if (!term) return {};
  const title = `${term.term}: Definition & Example | ConvergeFlow`;
  return metadataFor({ title: title.length <= 60 ? title : `${term.term}: Definition`, description: term.short }, glossaryRoute(term.slug));
}

/* As on the catch-all page: params are awaited outside <Suspense> so the term is in the first HTML; unknown terms are rejected with notFound(). */
export default async function Page({ params }: PageProps<"/glossary/[term]">) {
  const { term: slug } = await params;
  const term = getTerm(slug);
  if (!term) notFound();
  return <GlossaryTermPage term={term} />;
}
