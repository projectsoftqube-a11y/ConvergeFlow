"use client";

import { getImageProps, type ImageProps } from "next/image";
import { preload } from "react-dom";
import { avifSrcSet } from "@/lib/imageLoader";

type PhotoProps = Omit<ImageProps, "preload" | "placeholder" | "blurDataURL" | "onLoadingComplete">;

/**
 * One srcset entry per file. The loader maps every Next width onto a few copies
 * (e.g. 750w, 828w and 1080w all give the 1080px copy); keeping each file once,
 * with the largest width that maps to it, picks the same file at every size.
 */
function compact(srcSet: string) {
  const best = new Map<string, number>();
  let unit = "w";
  for (const [url, d] of srcSet.split(", ").map((e) => e.split(" "))) {
    unit = d.slice(-1);
    best.set(url, Math.max(best.get(url) ?? 0, parseFloat(d)));
  }
  return [...best].map(([url, n]) => `${url} ${n}${unit}`).join(", ");
}

/**
 * next/image for the pre-sized photo and brochure sets, as a <picture>: AVIF
 * for browsers that read it (about a third smaller than WebP), WebP for the
 * rest (action plan D2). Takes the same props as next/image; `priority`
 * preloads the AVIF copy at high priority (browsers without AVIF skip that
 * preload and load the WebP as usual). Images outside the sets render as a
 * plain <img>, exactly as next/image would.
 *
 * The <picture> uses display: contents, so a `fill` image still positions
 * against its parent and the wrapper never takes a grid or flex slot.
 */
export function Photo({ priority, ...props }: PhotoProps) {
  const { props: img } = getImageProps({
    ...props,
    ...(priority ? { loading: "eager" as const, fetchPriority: "high" as const } : {}),
  });
  const full = avifSrcSet(img.srcSet);
  const avif = full && compact(full);
  if (avif && img.srcSet) img.srcSet = compact(img.srcSet);

  if (priority) {
    preload(avif ? img.src.replace(/\.webp$/, ".avif") : img.src, {
      as: "image",
      imageSrcSet: avif ?? img.srcSet,
      imageSizes: img.sizes,
      fetchPriority: "high",
      ...(avif ? { type: "image/avif" } : {}),
    });
  }

  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- alt comes through getImageProps
  const tag = <img {...img} />;
  if (!avif) return tag;
  return (
    <picture style={{ display: "contents" }}>
      <source type="image/avif" srcSet={avif} sizes={img.sizes} />
      {tag}
    </picture>
  );
}
