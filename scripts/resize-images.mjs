/**
 * Writes smaller WebP and AVIF copies of the site's photos and brochure pages,
 * which src/lib/imageLoader.ts and src/components/ui/Photo.tsx serve in place of
 * the full-size originals (3840px photos are ~450 KB each; a phone needs a
 * fraction of that). Browsers that read AVIF get it (about a third smaller);
 * the rest get WebP. The originals are never sent to a browser. Run after
 * adding or replacing a photo:
 *
 *   node scripts/resize-images.mjs
 *
 * Copies go to a `w/` folder beside the originals, named <name>-<width>.webp
 * and <name>-<width>.avif. Existing copies newer than their original are
 * skipped. The script warns about any copy over 150 KB (action plan D2).
 * Uses sharp, which Next.js installs with itself.
 *
 * Copies are cached by browsers for a year (next.config.ts), so never replace
 * a photo in place under the same name: add it under a new name, or move the
 * set to a new folder version (photos/v3/) as was done for v2.
 */
import { mkdir, readdir, stat } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";

/** Keep in step with SETS in src/lib/imageLoader.ts. */
const SETS = [
  { dir: "public/assets/photos/v2", widths: [640, 1080, 1920], avifQuality: 50 },
  // brochure pages carry small text, so they keep a 1600px copy and a higher AVIF quality
  { dir: "public/assets/resources/v3", widths: [480, 960, 1600], avifQuality: 62 },
  // logos show at up to ~190px wide, so 400 and 600 cover 2x and 3x screens (the 1024px PNGs stay for schema and email)
  { dir: "public/assets/logos", widths: [400, 600], avifQuality: 70 },
];

const LIMIT = 150 * 1024;
let made = 0;
let kept = 0;
const heavy = [];
for (const { dir, widths, avifQuality } of SETS) {
  const out = join(dir, "w");
  await mkdir(out, { recursive: true });
  const files = (await readdir(dir)).filter((f) => /\.(jpe?g|png)$/i.test(f));
  for (const file of files) {
    const src = join(dir, file);
    const srcTime = (await stat(src)).mtimeMs;
    const { width: full } = await sharp(src).metadata();
    for (const w of widths) {
      for (const format of ["webp", "avif"]) {
        const dest = join(out, `${parse(file).name}-${w}.${format}`);
        const done = await stat(dest).then((s) => s.mtimeMs >= srcTime, () => false);
        if (done) {
          kept++;
        } else {
          // step the quality down (to a floor) until the copy fits under 150 KB
          for (let q = format === "webp" ? 74 : avifQuality; ; q -= 4) {
            const img = sharp(src).resize({ width: Math.min(w, full ?? w), withoutEnlargement: true });
            const { size } = await (format === "webp" ? img.webp({ quality: q, effort: 5 }) : img.avif({ quality: q, effort: 4 })).toFile(dest);
            if (size <= LIMIT || q <= 50) break;
          }
          made++;
        }
        const { size } = await stat(dest);
        if (size > LIMIT) heavy.push(`${dest} (${Math.round(size / 1024)} KB)`);
      }
    }
  }
}
console.log(`resize-images: ${made} written, ${kept} already up to date`);
if (heavy.length) console.warn(`Over 150 KB:\n  ${heavy.join("\n  ")}`);
