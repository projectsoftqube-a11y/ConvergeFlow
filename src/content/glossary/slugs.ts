/**
 * Glossary slugs only (no definitions), safe for modules that ship to the
 * browser. src/content/glossary/index.ts checks at build time that the terms
 * file defines exactly these, so links to /glossary/<slug>/ never break.
 */
export const GLOSSARY_SLUGS = [
  "clean-claim-rate",
  "days-in-accounts-receivable",
  "net-collection-rate",
  "denial-rate",
  "first-pass-resolution-rate",
  "electronic-remittance-advice",
  "explanation-of-benefits",
  "electronic-funds-transfer",
  "coordination-of-benefits",
  "predetermination",
  "prior-authorization",
  "downcoding",
  "upcoding",
  "unbundling",
  "claim-adjustment-reason-code",
  "remittance-advice-remark-code",
  "x12-837-claim",
  "x12-835-remittance",
  "x12-270-271-eligibility",
  "x12-276-277-claim-status",
  "cdt-codes",
  "cpt-codes",
  "icd-10-cm",
  "hcpcs-level-ii",
  "modifier",
  "timely-filing-limit",
  "contractual-adjustment",
  "allowed-amount",
  "patient-responsibility",
  "clearinghouse",
  "claim-scrubbing",
  "credentialing",
  "caqh-proview",
  "npi",
  "business-associate-agreement",
  "missing-tooth-clause",
  "frequency-limitation",
  "waiting-period",
  "annual-maximum",
  "accounts-receivable-aging",
];

export const glossaryRoute = (slug: string) => `/glossary/${slug}/`;

/** The free tools (built as their own routes). */
export const TOOL_ROUTES = ["/tools/days-in-ar-calculator/", "/tools/billing-cost-calculator/", "/tools/verification-checklist/"];
