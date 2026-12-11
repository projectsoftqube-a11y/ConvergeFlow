/**
 * SEO baseline: crawls every URL in a site's sitemap and records what search
 * engines and AI crawlers see (status, title, description, H1, schema types,
 * word counts, in-body links, caching, hreflang, og:locale). Run before and
 * after a release to compare:
 *
 *   node scripts/seo-baseline.mjs https://www.convergeflow.si docs/seo/baseline-YYYY-MM-DD
 *
 * Writes pages.json and pages.csv to the output folder.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const [origin = "https://www.convergeflow.si", out = `docs/seo/baseline-${new Date().toISOString().slice(0, 10)}`] = process.argv.slice(2);

const text = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
const words = (s) => (s.match(/[A-Za-z0-9][A-Za-z0-9'’-]*/g) || []).length;
const first = (re, s) => (re.exec(s)?.[1] ?? "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

const sitemap = await (await fetch(`${origin}/sitemap.xml`)).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const rows = [];
for (const url of urls) {
  const res = await fetch(url, { redirect: "manual" });
  const html = await res.text();
  const main = /<main[\s\S]*?<\/main>/i.exec(html)?.[0] ?? "";
  const types = new Set();
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      const nodes = data["@graph"] ?? [data];
      for (const n of nodes) [].concat(n["@type"] ?? []).forEach((t) => types.add(t));
    } catch {}
  }
  const internal = [...main.matchAll(/<a [^>]*href="(\/[^"#]*)/g)].length;
  rows.push({
    url: url.replace(origin, ""),
    status: res.status,
    cache: res.headers.get("cache-control"),
    title: first(/<title>([\s\S]*?)<\/title>/i, html),
    titleLength: first(/<title>([\s\S]*?)<\/title>/i, html).length,
    descriptionLength: (/<meta name="description" content="([^"]*)"/i.exec(html)?.[1] ?? "").length,
    h1: first(/<h1[^>]*>([\s\S]*?)<\/h1>/i, html),
    schema: [...types].join(" "),
    wordsPage: words(text(html)),
    wordsMain: words(text(main)),
    internalLinksInMain: internal,
    externalLinksInMain: [...main.matchAll(/<a [^>]*href="https?:\/\/(?!www\.convergeflow\.si)/g)].length,
    hreflang: (html.match(/hreflang=/g) || []).length,
    ogLocale: /property="og:locale"/.test(html),
    robots: /<meta name="robots" content="([^"]*)"/i.exec(html)?.[1] ?? "",
  });
  process.stdout.write(".");
}
await mkdir(out, { recursive: true });
await writeFile(join(out, "pages.json"), JSON.stringify({ origin, crawled: new Date().toISOString(), pages: rows }, null, 2));
const cols = Object.keys(rows[0]);
const csv = [cols.join(","), ...rows.map((r) => cols.map((c) => `"${String(r[c] ?? "").replace(/"/g, '""')}"`).join(","))].join("\n");
await writeFile(join(out, "pages.csv"), csv);
console.log(`\n${rows.length} pages written to ${out}`);
