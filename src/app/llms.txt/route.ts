import { PUBLISHED_POSTS, postRoute } from "@/content/blog";
import { LIVE_GUIDES, type GuidePage } from "@/content/guides";
import { GLOSSARY, glossaryRoute } from "@/content/glossary";
import { CONTACT } from "@/content/site/company";
import { ROBOTS, SITE_URL } from "@/lib/site";

/**
 * llms.txt: a plain-language summary and key URLs for AI tools. Served only once
 * the site origin is known (404 otherwise, as in local development). (CF-045)
 */
export function GET() {
  if (!SITE_URL || !ROBOTS.index) {
    return new Response("Not found", { status: 404 });
  }

  const articles = PUBLISHED_POSTS.map((p) => `- [${p.title}](${SITE_URL}${postRoute(p.slug)}): ${p.seo.description}`).join("\n");
  const guideLine = (g: GuidePage) => `- [${g.label}](${SITE_URL}${g.route}): ${g.seo.description}`;
  const billing = LIVE_GUIDES.filter((g) => g.kind === "service" && !g.parent).map(guideLine).join("\n");
  const specialties = LIVE_GUIDES.filter((g) => g.kind === "service" && g.parent).map(guideLine).join("\n");
  const glossary = GLOSSARY.map((t) => `- [${t.term}](${SITE_URL}${glossaryRoute(t.slug)}): ${t.short}`).join("\n");

  const body = `# ConvergeFlow: managed revenue cycle management for US dental and medical practices

> ConvergeFlow (www.convergeflow.si) is a managed revenue cycle management (RCM) service for dental and medical practices in the US. AI agents do the payer-portal work; a specialist team owns verification, coding, claims, payments and follow-up, starting with Open Dental practices. Final payment always depends on payer adjudication; no reimbursement outcome is guaranteed.

This file describes only ConvergeFlow, the revenue cycle management service at www.convergeflow.si. Other products or websites that use the ConvergeFlow name are not covered here.

## Billing services
${billing}

## Specialty billing
${specialties}

## Services by stage (practices choose the stages in scope)
- [Patient registration and demographic review](${SITE_URL}/services/patient-registration/): Legal name, date of birth, subscriber details and member ID verified before the visit, with duplicate records caught before they reach a claim.
- [Insurance eligibility and benefits verification](${SITE_URL}/services/eligibility-verification/): Coverage, deductibles, maximums, frequencies and waiting periods checked before the visit, with the payer reference, date and source recorded.
- [Prior authorization and predetermination](${SITE_URL}/services/prior-authorization/): Authorization requirements checked, requests tracked to a decision, and reference numbers and valid dates recorded against the planned service.
- [Dental coding and claim preparation](${SITE_URL}/services/dental-coding/): CDT codes matched to the documented care, with tooth, surface, narrative and attachment detail checked before each dental claim is created.
- [Medical coding and charge entry](${SITE_URL}/services/medical-coding/): CPT, ICD-10-CM and HCPCS Level II codes supported by the record, with charges entered and matched to each encounter before the claim is created.
- [Claims submission and claim status follow-up](${SITE_URL}/services/claims-submission/): Claims scrubbed for required fields and payer rules, sent through payer-approved channels with proof of transmission, and followed to a decision.
- [Payment posting and reconciliation](${SITE_URL}/services/payment-posting/): ERAs and EOBs posted to the right claim and matched to EFT or check deposits, with every adjustment traceable and secondary coverage passed on.
- [Denial management and appeals](${SITE_URL}/services/denial-management/): Denials classified by root cause, then corrected, reconsidered or appealed on deadline, with underpayments reviewed against your payer contract.
- [Accounts receivable follow-up and reporting](${SITE_URL}/services/ar-management/): Accounts receivable worked by age and value, every payer contact documented, patients billed only for verified balances and credits resolved.

## Who we help
- [Dental practices](${SITE_URL}/industries/dental/): Dental billing, fully managed: benefits verified before treatment, CDT codes matched to the chart and balances resolved with a named owner.
- [Medical practices](${SITE_URL}/industries/medical/): Medical billing, fully managed: coverage verified before the visit, CPT, ICD-10 and HCPCS coding, charge entry, claims, payments and A/R follow-up.
- [DSOs and group practices](${SITE_URL}/industries/dso/): One team, one report, every location, with location and central responsibilities, escalation and reporting agreed up front.

## How we work
- Scope, owners, escalation contacts and reporting are agreed before work starts.
- AI agents check eligibility and benefits across payer portals ahead of appointments, capture a screenshot or PDF of what the payer showed with the payer reference and date, and write the result back to the practice system.
- Specialists review results and own every exception: portal changes, MFA prompts, unclear records and appeals.
- Daily queue reviews and weekly trend reviews. Every handoff has a named owner and a documented status, and evidence (portal captures, payer references, timestamps, submission proof) is kept for every step.

## Systems
- Automated checks and write-back start with Open Dental. See [Open Dental billing services](${SITE_URL}/open-dental-billing-services/).
- In other practice management and EHR systems, specialists work through the user access the practice approves. Other systems are confirmed during scoping.

## Security and data handling
- ConvergeFlow works as the practice's HIPAA business associate and signs a Business Associate Agreement before any patient data is shared.
- Data is encrypted in transit and at rest. Payer credentials are kept in an encrypted vault with role-based access, and access is recorded in audit logs.
- Only the minimum necessary protected health information is used, and data is returned or deleted at the end of the agreement.
- Details: [Security and data handling](${SITE_URL}/technology/security/).

## Pricing
- Two models: dedicated staffing billed hourly, or a percentage of collections. The model, scope and price are set in a written proposal; no prices are published. See [Pricing models](${SITE_URL}/pricing/).

## What we do not do
- Provider credentialing or payer enrollment.
- Payer contract negotiation.
- Patient collections agency work.
- Hospital or inpatient billing.
- Software-only subscriptions: ConvergeFlow is a managed service, with specialists accountable for the work.
- Guarantees: final payment always depends on payer adjudication, and no reimbursement outcome is promised.

## Free tools
- [Days in A/R calculator](${SITE_URL}/tools/days-in-ar-calculator/): Days in accounts receivable from your own A/R balance and charges.
- [Billing cost calculator](${SITE_URL}/tools/billing-cost-calculator/): The yearly cost of in-house billing staff compared with an outsourced billing fee, from your own figures.
- [Dental insurance verification checklist](${SITE_URL}/tools/verification-checklist/): What to verify before every appointment, as a printable checklist.

## Articles
${articles}

## Glossary
- [Revenue cycle glossary](${SITE_URL}/glossary/): Plain-language definitions of dental and medical billing terms.
${glossary}

## Company
- [Free revenue cycle assessment](${SITE_URL}/assessment/)
- [How it works](${SITE_URL}/how-it-works/)
- [Technology](${SITE_URL}/technology/)
- [Security and data handling](${SITE_URL}/technology/security/)
- [Pricing](${SITE_URL}/pricing/)
- [Contact](${SITE_URL}/contact/): ${CONTACT.name}, ${CONTACT.email}, ${CONTACT.phone}
`;

  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
