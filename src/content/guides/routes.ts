/**
 * Long-form page routes and labels only (no body text), safe for modules that
 * ship to the browser (navigation, link checks). src/content/guides/index.ts
 * checks at build time that every page file matches this list, so the two
 * cannot drift. Drafts render at their URL but are noindex and never linked.
 */
export const GUIDE_ROUTES: { route: string; label: string; draft?: boolean; group: "money" | "specialty" | "compare" | "legal" }[] = [
  { route: "/dental-billing-services/", label: "Dental billing services", group: "money" },
  { route: "/medical-billing-services/", label: "Medical billing services", group: "money" },
  { route: "/open-dental-billing-services/", label: "Open Dental billing services", group: "money" },
  { route: "/dental-insurance-verification-services/", label: "Dental insurance verification services", group: "money" },
  { route: "/dental-billing-services/oral-surgery/", label: "Oral surgery billing", group: "specialty" },
  { route: "/dental-billing-services/orthodontics/", label: "Orthodontic billing", group: "specialty" },
  { route: "/dental-billing-services/pediatric-dentistry/", label: "Pediatric dental billing", group: "specialty" },
  { route: "/dental-billing-services/periodontics-endodontics/", label: "Periodontic and endodontic billing", group: "specialty" },
  { route: "/compare/", label: "Compare", draft: true, group: "compare" },
  { route: "/compare/eassist-alternative/", label: "eAssist alternative", draft: true, group: "compare" },
  { route: "/compare/dental-claim-support-vs-convergeflow/", label: "Dental Claim Support vs ConvergeFlow", draft: true, group: "compare" },
  { route: "/compare/medusind-alternative/", label: "Medusind alternative", draft: true, group: "compare" },
  { route: "/compare/best-dental-billing-companies/", label: "Best dental billing companies", draft: true, group: "compare" },
  { route: "/privacy-policy/", label: "Privacy policy", draft: true, group: "legal" },
  { route: "/terms/", label: "Terms of use", draft: true, group: "legal" },
];

/** Routes that are live: linked, in menus and the sitemap. */
export const LIVE_GUIDE_ROUTES = GUIDE_ROUTES.filter((g) => !g.draft).map((g) => g.route);
