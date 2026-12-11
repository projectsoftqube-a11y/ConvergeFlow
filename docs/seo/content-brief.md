# ConvergeFlow content brief (SEO action plan, December 2026)

Every page written for convergeflow.si follows this brief. It exists so new
copy stays accurate, consistent and safe to publish without inventing facts.

## 1. Who ConvergeFlow is (the only company facts you may state)

- A **managed revenue cycle management (RCM) service** for **dental and medical
  practices, DSOs and multi-location groups in the United States**.
- **AI agents do the portal work; specialists own the outcome.** Agents check
  eligibility and benefits across payer portals ahead of appointments, capture a
  screenshot or PDF of what the payer showed with the payer reference and date,
  and write the result back to the practice system. Specialists review results
  and own every exception (portal changes, MFA prompts, unclear records,
  appeals).
- **Systems:** automated checks and write-back start with **Open Dental**
  (always two words, "Open Dental", never "OpenDental"). In other practice
  management and EHR systems, specialists work through the user access the
  practice approves; other systems are confirmed during scoping.
- **Stages offered:** patient registration, eligibility and benefits
  verification, prior authorization and predetermination, dental coding (CDT)
  and claim preparation, medical coding (CPT, ICD-10-CM, HCPCS Level II) and
  charge entry, claims submission and status follow-up, payment posting and
  reconciliation, denial management and appeals, A/R follow-up and reporting.
  Practices choose the stages in scope.
- **How it works:** scope, owners, escalation contacts and reporting are agreed
  before work starts; daily queue reviews and weekly trend reviews; every
  handoff has a named owner and a documented status; evidence (portal captures,
  payer references, timestamps, submission proof) is kept for every step.
- **Security (as published on the site):** works as the practice's HIPAA
  business associate and signs a Business Associate Agreement before any
  patient data is shared; data encrypted in transit and at rest; payer
  credentials in an encrypted vault with role-based access; audit logs;
  minimum-necessary PHI; data returned or deleted at the end of the agreement.
  **No SOC 2 report or certification is claimed. Never add one.**
- **Pricing:** two models, dedicated staffing billed hourly or a percentage of
  collections, set in a written proposal. **No figures.** Never publish a
  ConvergeFlow price, percentage or range.
- **Offers:** a free revenue cycle assessment at `/assessment/` (a review of how
  the practice's revenue cycle works today, with a written summary of what to
  fix first; no turnaround time is promised) and a demo at `/demo/`.
- **Specialty workflows:** dental: orthodontics, periodontics and
  prosthodontics, medical crossover; medical: primary care, pediatrics,
  behavioral health, PT/OT, dermatology, orthopedics. Specialty scope is
  confirmed during scoping.
- **Not offered publicly (do not claim):** credentialing, payer contract
  negotiation, patient collections agency work, hospital or inpatient billing.
- **Never state:** a street address or city (not yet approved), that the team is
  "US-based" or where staff are located, client names, client counts, years in
  business, founding date, staff numbers, results, percentages achieved,
  testimonials, awards, "Open Dental authorized vendor" or any partnership.
  Market language is fine: "for US practices", "across the United States".
- **Outcomes:** final payment always depends on payer adjudication. Never promise
  to eliminate denials, guarantee payment, or improve a metric by an amount.

## 2. Voice and style

- Plain, specific, accountable. Short sentences. Explain the mechanism, not the
  marketing. Write for a practice owner, office manager or billing lead.
- US English and US healthcare terms. Spell out an acronym on first use.
- No em dashes; use commas, colons or full stops. No exclamation marks.
- No filler ("in today's fast-paced world", "let's dive in", "game-changer").
- Real, correct codes only (CDT, CPT, ICD-10-CM, HCPCS, CARC/RARC, X12). If you
  are not certain a code and its description are exact, leave the code out.
- Benchmarks only as "commonly cited" ranges, and only ones widely published
  (e.g. days in A/R under 30 to 40, clean claim rate 95%+, denial rate under 5%).
  Never invent statistics, surveys or study results.
- Each page should leave a careful reader knowing something useful even if they
  never hire ConvergeFlow.

## 3. Format (Markdown subset the site renders)

Content is stored as a TypeScript template literal, so the Markdown must not
contain backticks (`) or the sequence ${ anywhere.

- A first paragraph that starts `**Quick answer:**` (40 to 60 words) where the
  page type asks for one.
- `## Heading` for sections; every section heading on its own line with a blank
  line before and after. Write headings as the question or task a reader has
  ("How does dental coding work?" / "What to check before submission").
- `### Subheading` on its own line, blank lines around it.
- Paragraphs separated by one blank line. No line breaks inside a paragraph.
- Lists: `- item` or `1. item`, one per line, the whole list as one block. A
  list item may start with `**Lead.**` followed by text.
- Tables: pipe tables with a header row and a `| --- |` separator row. Keep them
  to 2-5 columns and short cells.
- Inline: `**bold**`, `[label](/route/)` for site links (trailing slash),
  `[label](https://...)` for external sources.
- FAQ: a section titled exactly `## Frequently asked questions`, then each
  question as its own paragraph `**Question?**` immediately followed on the next
  line by the answer (no blank line between question and answer; a blank line
  between pairs).
- No images, HTML, footnotes, blockquotes, nested lists or code blocks.

## 4. Internal links you may use

Use descriptive anchor text ("dental insurance verification services", not
"click here"). Only these routes exist (all end with a slash):

- Services: `/services/`, `/services/patient-registration/`,
  `/services/eligibility-verification/`, `/services/prior-authorization/`,
  `/services/dental-coding/`, `/services/medical-coding/`,
  `/services/claims-submission/`, `/services/payment-posting/`,
  `/services/denial-management/`, `/services/ar-management/`
- Money pages (new): `/dental-billing-services/`, `/medical-billing-services/`,
  `/open-dental-billing-services/`, `/dental-insurance-verification-services/`
- Dental specialties (new): `/dental-billing-services/oral-surgery/`,
  `/dental-billing-services/orthodontics/`,
  `/dental-billing-services/pediatric-dentistry/`,
  `/dental-billing-services/periodontics-endodontics/`
- Who we help: `/industries/dental/`, `/industries/medical/`, `/industries/dso/`
- Company: `/how-it-works/`, `/technology/`, `/technology/security/`,
  `/why-convergeflow/`, `/about/`, `/pricing/`, `/contact/`, `/demo/`,
  `/assessment/`, `/resources/`
- Tools (new): `/tools/days-in-ar-calculator/`, `/tools/billing-cost-calculator/`,
  `/tools/verification-checklist/`
- Articles: `/resources/how-to-choose-rcm-partner/`,
  `/resources/dental-insurance-verification-checklist/`,
  `/resources/dental-claim-denial-reasons/`,
  `/resources/in-house-vs-outsourced-dental-billing/`,
  `/resources/revenue-cycle-kpis/`, `/resources/how-to-appeal-denied-claim/`,
  `/resources/ai-agents-revenue-cycle-management/`,
  `/resources/cdt-coding-mistakes/`, `/resources/prior-authorization-guide/`,
  `/resources/cpt-icd-10-hcpcs-cdt-explained/`,
  `/resources/rcm-for-dsos-multi-location-groups/`,
  `/resources/era-eft-payment-posting-explained/`
- Glossary (new): `/glossary/` and `/glossary/<slug>/` for these slugs only:
  clean-claim-rate, days-in-accounts-receivable, net-collection-rate,
  denial-rate, first-pass-resolution-rate, electronic-remittance-advice,
  explanation-of-benefits, electronic-funds-transfer, coordination-of-benefits,
  predetermination, prior-authorization, downcoding, upcoding, unbundling,
  claim-adjustment-reason-code, remittance-advice-remark-code, x12-837-claim,
  x12-835-remittance, x12-270-271-eligibility, x12-276-277-claim-status,
  cdt-codes, cpt-codes, icd-10-cm, hcpcs-level-ii, modifier, timely-filing-limit,
  contractual-adjustment, allowed-amount, patient-responsibility, clearinghouse,
  claim-scrubbing, credentialing, caqh-proview, npi, business-associate-agreement,
  missing-tooth-clause, frequency-limitation, waiting-period, annual-maximum,
  accounts-receivable-aging

Never link to `/compare/`, `/privacy-policy/`, `/terms/` or `/case-studies/`
(not live yet).

## 5. Primary sources you may cite (checked December 2026)

- ADA, CDT code set: https://www.ada.org/publications/cdt
- ADA, dental claim form: https://www.ada.org/publications/cdt/ada-dental-claim-form
- ADA, dental insurance resources: https://www.ada.org/resources/practice/dental-insurance
- AMA, CPT: https://www.ama-assn.org/practice-management/cpt
- AMA, CPT overview and code approval: https://www.ama-assn.org/practice-management/cpt/cpt-overview-and-code-approval
- CMS, ICD-10: https://www.cms.gov/medicare/coding-billing/icd-10-codes
- CDC NCHS, ICD-10-CM: https://www.cdc.gov/nchs/icd/icd-10-cm/index.html
- CMS, HCPCS: https://www.cms.gov/medicare/coding-billing/healthcare-common-procedure-system
- CMS, NCCI edits: https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits
- CMS, place of service codes: https://www.cms.gov/medicare/coding-billing/place-of-service-codes
- CMS, physician fee schedule: https://www.cms.gov/medicare/payment/fee-schedules/physician
- CMS, Medicare fee-for-service appeals: https://www.cms.gov/medicare/appeals-grievances/fee-for-service
- CMS, electronic billing and EDI transactions: https://www.cms.gov/medicare/billing/electronicbillingeditrans
- CMS, administrative simplification: https://www.cms.gov/medicare/regulations-guidance/administrative-simplification
- CMS, interoperability and prior authorization final rule (CMS-0057-F): https://www.cms.gov/cms-interoperability-and-prior-authorization-final-rule-cms-0057-f
- CMS, Medicare provider enrollment: https://www.cms.gov/medicare/enrollment-renewal/providers-suppliers
- CMS, No Surprises Act: https://www.cms.gov/nosurprises
- CMS, CMS-1500 claim form (PDF): https://www.cms.gov/medicare/cms-forms/cms-forms/downloads/cms1500.pdf
- NPPES (NPI registry): https://nppes.cms.hhs.gov/
- NUCC: https://www.nucc.org/
- HHS, HIPAA business associates: https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/index.html
- HHS, sample BAA provisions: https://www.hhs.gov/hipaa/for-professionals/covered-entities/sample-business-associate-agreement-provisions/index.html
- HHS, minimum necessary requirement: https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/minimum-necessary-requirement/index.html
- HHS, HIPAA Security Rule: https://www.hhs.gov/hipaa/for-professionals/security/index.html
- HHS OIG, compliance guidance: https://www.oig.hhs.gov/compliance/compliance-guidance/
- CAQH ProView: https://www.caqh.org/solutions/caqh-proview
- CAQH CORE (operating rules): https://www.caqh.org/core
- X12: https://x12.org/
- X12, claim adjustment reason codes: https://x12.org/codes/claim-adjustment-reason-codes
- X12, remittance advice remark codes: https://x12.org/codes/remittance-advice-remark-codes
- Open Dental: https://www.opendental.com/ and manual https://www.opendental.com/manual/manual.html
- HFMA: https://www.hfma.org/  ·  MGMA: https://www.mgma.com/  ·  AAPC: https://www.aapc.com/

Cite a source only for what it actually covers (e.g. the ADA for what CDT is and
that it updates annually; X12 for the meaning of a CARC). Do not attribute a
statistic to a source unless you have read it there.
