import { ToolPage } from "@/components/tools/ToolPage";
import { ChecklistGate } from "@/components/tools/ChecklistTools";
import { metadataFor } from "@/components/site/SitePage";

const route = "/tools/verification-checklist/";
const seo = {
  title: "Dental Insurance Verification Checklist (Printable)",
  description: "A printable dental insurance verification checklist: the ten items to confirm before every appointment and the evidence to keep for each check.",
};

export const metadata = metadataFor(seo, route);

const body = `
## What the checklist covers

The ten items a complete dental verification confirms, with space to record each answer: eligibility on the date of service, effective dates, plan type and network, annual maximum, deductible, coverage by category, frequency limits and history, waiting periods, plan clauses such as the [missing tooth clause](/glossary/missing-tooth-clause/), and [coordination of benefits](/glossary/coordination-of-benefits/). It also lists the evidence to keep for every check.

## How to use it

Complete it before every appointment, ideally two business days ahead, and again when a patient reports a new plan. The article [dental insurance verification: what to check before every appointment](/resources/dental-insurance-verification-checklist/) explains each item and why it matters.

## Prefer not to do this by hand?

ConvergeFlow's [dental insurance verification services](/dental-insurance-verification-services/) run these checks across payer portals ahead of each visit, keep the payer reference and a screenshot or PDF as proof, and write the result back to your practice system.

## Frequently asked questions

**Is the checklist free?**
Yes. Enter your details and we'll email you the link to the printable version.

**Does a completed verification guarantee payment?**
No. It is a statement of benefits on that date. Final payment depends on the payer's review of the claim.
`;

export default function Page() {
  return (
    <ToolPage
      route={route}
      label="Verification checklist"
      seo={seo}
      hero={{ eyebrow: "Free download", title: "Dental insurance verification", accent: "checklist.", lead: "The ten things to confirm before every appointment, and the evidence to keep, on one printable page." }}
      related="/services/eligibility-verification/"
      body={body}
    >
      <ChecklistGate />
    </ToolPage>
  );
}
