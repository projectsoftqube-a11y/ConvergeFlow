/** One glossary entry: /glossary/<slug>/ with DefinedTerm schema. */
export type GlossaryTerm = {
  slug: string;
  /** The term as written, e.g. "Electronic remittance advice (ERA)". */
  term: string;
  /** One-sentence definition, 120-160 characters: the meta description, the card text and the schema description. */
  short: string;
  /**
   * 150-300 words of Markdown: what it is, why it matters to a practice, an
   * example, and how it connects to the revenue cycle. May use `##`/`###`,
   * lists, a small table and links to site routes and primary sources.
   */
  body: string;
  /** Other glossary slugs to cross-link (2-4). */
  related: string[];
  /** Site routes (services, articles, money pages) this term leads to (1-3). */
  links: string[];
};
