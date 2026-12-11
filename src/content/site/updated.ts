/**
 * When each page's visible content last changed (sitemap lastmod, action plan
 * D5). Update a page's date only when its content genuinely changes, never on
 * every build. Pages not listed use DEFAULT_UPDATED.
 */
export const DEFAULT_UPDATED = "2026-12-09";

export const PAGE_UPDATED: Record<string, string> = {
  "/": "2026-12-11",
  "/services/": "2026-12-11",
  "/services/patient-registration/": "2026-12-11",
  "/services/eligibility-verification/": "2026-12-11",
  "/services/prior-authorization/": "2026-12-11",
  "/services/dental-coding/": "2026-12-11",
  "/services/medical-coding/": "2026-12-11",
  "/services/claims-submission/": "2026-12-11",
  "/services/payment-posting/": "2026-12-11",
  "/services/denial-management/": "2026-12-11",
  "/services/ar-management/": "2026-12-11",
  "/industries/dental/": "2026-12-11",
  "/industries/medical/": "2026-12-11",
  "/industries/dso/": "2026-12-11",
  "/technology/": "2026-12-11",
  "/about/": "2026-12-11",
  "/pricing/": "2026-12-11",
  "/contact/": "2026-12-11",
  "/demo/": "2026-12-11",
  "/assessment/": "2026-12-11",
  "/resources/": "2026-12-11",
  "/glossary/": "2026-12-11",
  "/tools/days-in-ar-calculator/": "2026-12-11",
  "/tools/billing-cost-calculator/": "2026-12-11",
  "/tools/verification-checklist/": "2026-12-11",
};

export const updatedFor = (route: string) => PAGE_UPDATED[route] ?? DEFAULT_UPDATED;
