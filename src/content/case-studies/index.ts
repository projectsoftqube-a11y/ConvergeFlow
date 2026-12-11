/**
 * Case studies (action plan B4, U3, P6). Empty until a client approves one.
 * Each entry becomes /case-studies/<slug>/ with Article schema; the index page
 * /case-studies/ appears once at least one is listed. Anonymised clients are
 * fine ("A 4-location group in Texas"); every number needs a recorded source
 * and the client's written approval before it goes here.
 */
export type CaseStudy = {
  slug: string;
  title: string;
  /** The client as published, named or anonymised. */
  client: string;
  practiceType: "Dental" | "Medical" | "DSO / group";
  summary: string;
  /** Before/after metrics with the period they cover. */
  metrics: { label: string; before: string; after: string; period: string }[];
  /** Markdown: the situation, what changed, the results (blog Markdown subset). */
  body: string;
  quote?: { text: string; person: string; role: string };
  /** ISO date published. */
  date: string;
  /** Recorded source of the numbers (internal note, not shown). */
  source: string;
};

export const CASE_STUDIES_PAGES: CaseStudy[] = [];

export const caseStudyRoute = (slug: string) => `/case-studies/${slug}/`;

export const getCaseStudy = (route: string) => CASE_STUDIES_PAGES.find((c) => caseStudyRoute(c.slug) === route);
