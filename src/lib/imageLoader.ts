"use client";

/**
 * next/image loader for a static site without Vercel's image service (its
 * allowance runs out on the Hobby plan, and then every image goes blank).
 * Photos and brochure pages have smaller WebP copies made ahead of time by
 * scripts/resize-images.mjs; each image asks for the smallest copy at least as
 * wide as the space it fills, and falls back to the original when it needs more.
 * Other images (logos, icons) are served as they are.
 */

/** Keep in step with SETS in scripts/resize-images.mjs. */
const SETS: { dir: string; widths: number[] }[] = [
  { dir: "/assets/photos/v2/", widths: [640, 1080, 1920] },
  { dir: "/assets/resources/v3/", widths: [480, 960] },
];

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  for (const { dir, widths } of SETS) {
    const name = src.startsWith(dir) && /^[^/]+\.(jpe?g|png)$/i.test(src.slice(dir.length)) ? src.slice(dir.length).replace(/\.(jpe?g|png)$/i, "") : null;
    if (!name) continue;
    const w = widths.find((x) => x >= width);
    return w ? `${dir}w/${name}-${w}.webp` : src;
  }
  // served as is; the width only keeps each size's URL distinct
  return `${src}?w=${width}`;
}
