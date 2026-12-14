"use client";

/**
 * next/image loader for a static site without Vercel's image service (its
 * allowance runs out on the Hobby plan, and then every image goes blank).
 * Photos and brochure pages have smaller WebP and AVIF copies made ahead of
 * time by scripts/resize-images.mjs; each image asks for the smallest copy at
 * least as wide as the space it fills, capped at the largest copy. The
 * full-size originals (up to ~470 KB) live in assets-src/, outside public/, so
 * they are never sent (action plan D2, D2a); a `src` such as
 * /assets/photos/v2/<name>.jpg only names the set and the file. The logos have
 * small copies too (D3). Anything else is served as it is.
 */

/** Keep in step with SETS in scripts/resize-images.mjs. */
const SETS: { dir: string; widths: number[] }[] = [
  { dir: "/assets/photos/v2/", widths: [640, 1080, 1920] },
  { dir: "/assets/resources/v3/", widths: [480, 960, 1600] },
  { dir: "/assets/logos/", widths: [400, 600] },
];

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  for (const { dir, widths } of SETS) {
    const name = src.startsWith(dir) && /^[^/]+\.(jpe?g|png)$/i.test(src.slice(dir.length)) ? src.slice(dir.length).replace(/\.(jpe?g|png)$/i, "") : null;
    if (!name) continue;
    const w = widths.find((x) => x >= width) ?? widths[widths.length - 1];
    return `${dir}w/${name}-${w}.webp`;
  }
  // served as is; the width only keeps each size's URL distinct
  return `${src}?w=${width}`;
}

const COPY = /\/w\/[^/\s]+-\d+\.webp$/;

/**
 * The AVIF twin of a srcset made by the loader above, or null when any entry is
 * not a pre-made copy (images outside the sets have no AVIF).
 */
export function avifSrcSet(srcSet: string | undefined): string | null {
  if (!srcSet) return null;
  const entries = srcSet.split(", ").map((e) => e.split(" "));
  if (!entries.every(([url]) => COPY.test(url))) return null;
  return entries.map(([url, d]) => `${url.replace(/\.webp$/, ".avif")} ${d}`).join(", ");
}
