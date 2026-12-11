/**
 * The small Markdown subset the blog pack uses: `##` headings, paragraphs,
 * `-` and `1.` lists, pipe tables, and inline **bold** and [links](/route/)
 * (left in place for <Rich>). Three parts are lifted out for the page to lay
 * out on their own: the "Quick answer" paragraph, the FAQ (a bold question
 * line followed by its answer) and the closing "How ConvergeFlow helps".
 */
import type { Article, ArticleSection, Block } from "@/content/blog/types";
import type { Faq } from "@/content/site/types";

const FAQ_TITLE = "Frequently asked questions";
const HELPS_TITLE = "How ConvergeFlow helps";
const QUICK = /^\*\*Quick answer:\*\*\s*/;

/** "Why does verification matter?" -> "why-does-verification-matter" */
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const cells = (line: string) =>
  line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());

function block(lines: string[]): Block {
  if (lines.every((l) => l.startsWith("|"))) {
    const [head, , ...rows] = lines;
    return { kind: "table", head: cells(head), rows: rows.map(cells) };
  }
  if (lines.every((l) => /^- /.test(l))) return { kind: "ul", items: lines.map((l) => l.slice(2).trim()) };
  if (lines.every((l) => /^\d+\. /.test(l))) return { kind: "ol", items: lines.map((l) => l.replace(/^\d+\.\s+/, "").trim()) };
  return { kind: "p", text: lines.map((l) => l.trim()).join(" ") };
}

/** "**How long…?**\nAnswer" -> { q, a } */
function faqOf(lines: string[]): Faq | null {
  const m = /^\*\*(.+)\*\*$/.exec(lines[0]?.trim() ?? "");
  if (!m || lines.length < 2) return null;
  return { q: m[1], a: lines.slice(1).join(" ").trim() };
}

/** Plain text of inline Markdown, for counts and structured data. */
export const plainText = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");

export function parseArticle(md: string): Article {
  const chunks = md
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((c) => c.split("\n").filter((l) => l.trim()))
    .filter((c) => c.length);

  let quick: string | null = null;
  const intro: Block[] = [];
  const sections: ArticleSection[] = [];
  const faq: Faq[] = [];
  const helps: string[] = [];
  let current: ArticleSection | null = null;
  let words = 0;

  for (const lines of chunks) {
    words += lines.join(" ").split(/\s+/).filter((w) => /\w/.test(w) && !/^\|?-+\|?$/.test(w)).length;
    const first = lines[0];
    if (first.startsWith("## ")) {
      const title = first.slice(3).trim();
      current = { id: slugify(title), title, blocks: [] };
      sections.push(current);
      const rest = lines.slice(1);
      if (rest.length) current.blocks.push(block(rest));
      continue;
    }
    if (!current && QUICK.test(first)) {
      quick = lines.join(" ").replace(QUICK, "").trim();
      continue;
    }
    // anything before the first section (a glossary definition, a legal summary) leads the article
    if (!current) {
      intro.push(block(lines));
      continue;
    }
    if (current?.title === FAQ_TITLE) {
      const item = faqOf(lines);
      if (item) {
        faq.push(item);
        continue;
      }
    }
    if (current?.title === HELPS_TITLE) {
      helps.push(lines.join(" ").trim());
      continue;
    }
    if (current && first.startsWith("### ")) {
      const text = first.slice(4).trim();
      current.blocks.push({ kind: "h3", text, id: `${current.id}-${slugify(text)}` });
      const rest = lines.slice(1);
      if (rest.length) current.blocks.push(block(rest));
      continue;
    }
    if (current) current.blocks.push(block(lines));
  }

  return {
    quick,
    intro,
    sections: sections.filter((s) => s.title !== FAQ_TITLE && s.title !== HELPS_TITLE),
    faq,
    helps,
    words,
  };
}

/** A list item "**Read the denial.** Find the code…" as a step: its bold lead is the name. */
export function stepOf(item: string) {
  const m = /^\*\*(.+?)\*\*\s*(.*)$/.exec(item);
  if (!m) return { name: plainText(item), text: plainText(item) };
  const name = m[1].replace(/\.$/, "");
  const rest = m[2].trim();
  return { name, text: rest ? (/^[a-z]/.test(rest) ? `${name} ${rest}` : rest) : `${name}.` };
}
