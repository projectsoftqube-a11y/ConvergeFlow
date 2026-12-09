/**
 * Writes smaller WebP copies of the site's photos and brochure pages, which
 * src/lib/imageLoader.ts serves in place of the full-size originals (3840px
 * photos are ~450 KB each; a phone needs a fraction of that). Run after adding
 * or replacing a photo:
 *
 *   node scripts/resize-images.mjs
 *
 * Copies go to a `w/` folder beside the originals, named <name>-<width>.webp.
 * Existing copies newer than their original are skipped. Uses sharp, which
 * Next.js installs with itself.
 */
import { mkdir, readdir, stat } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";

/** Keep in step with SETS in src/lib/imageLoader.ts. */
const SETS = [
  { dir: "public/assets/photos/v2", widths: [640, 1080, 1920] },
  { dir: "public/assets/resources/v3", widths: [480, 960] },
];

let made = 0;
let kept = 0;
for (const { dir, widths } of SETS) {
  const out = join(dir, "w");
  await mkdir(out, { recursive: true });
  const files = (await readdir(dir)).filter((f) => /\.(jpe?g|png)$/i.test(f));
  for (const file of files) {
    const src = join(dir, file);
    const srcTime = (await stat(src)).mtimeMs;
    const { width: full } = await sharp(src).metadata();
    for (const w of widths) {
      const dest = join(out, `${parse(file).name}-${w}.webp`);
      const done = await stat(dest).then((s) => s.mtimeMs >= srcTime, () => false);
      if (done) {
        kept++;
        continue;
      }
      await sharp(src)
        .resize({ width: Math.min(w, full ?? w), withoutEnlargement: true })
        .webp({ quality: 74, effort: 5 })
        .toFile(dest);
      made++;
    }
  }
}
console.log(`resize-images: ${made} written, ${kept} already up to date`);
