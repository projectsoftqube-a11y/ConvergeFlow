import { PUBLISHED_POSTS, postRoute } from "@/content/blog";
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

  const body = `# ConvergeFlow

> ConvergeFlow is a managed revenue cycle management (RCM) service for dental and medical practices in the US. AI agents do the payer-portal work; a specialist team owns verification, coding, claims, payments and follow-up, starting with OpenDental practices. Final payment always depends on payer adjudication; no reimbursement outcome is guaranteed.

## Services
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

## Articles
${articles}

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
