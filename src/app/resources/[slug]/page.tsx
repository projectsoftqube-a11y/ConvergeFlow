import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostPage } from "@/components/blog/PostPage";
import { metadataFor } from "@/components/site/SitePage";
import { ALL_POSTS, getPost, postRoute } from "@/content/blog";

/**
 * Every post is prerendered, published or not: a post held for specialist
 * review still has a page (for the reviewer), but it is noindex and nothing
 * links to it.
 */
export function generateStaticParams() {
  return ALL_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return metadataFor(post.seo, postRoute(post.slug), { article: { publishedTime: post.date }, index: post.published });
}

/*
 * As on the catch-all page: params are awaited outside <Suspense> so each
 * listed article's content is in its first HTML, not swapped in after a
 * fallback (SEO verification, D4a); unknown slugs are rejected with notFound().
 */
export default async function Page({ params }: PageProps<"/resources/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return <PostPage post={post} />;
}
