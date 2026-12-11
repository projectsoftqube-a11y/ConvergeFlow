import type { GuidePage } from "./types";

const page: GuidePage = {
  route: "/medical-billing-services/",
  label: "Medical billing services",
  kind: "service",
  seo: {
    title: "Medical Billing Services for US Practices | ConvergeFlow",
    description:
      "Managed medical billing for US practices: eligibility, prior authorization, CPT and ICD-10-CM coding, 837P claims, ERA posting, denials and A/R follow-up.",
  },
  hero: {
    eyebrow: "Medical billing services",
    title: "Outsourced medical billing,",
    accent: "worked to a decision.",
    lead: "A managed medical billing service for US practices and multi-location groups: coverage and authorizations checked before the visit, codes supported by the record, and every claim followed until the payer decides.",
  },
  service: { name: "Medical billing services", serviceType: "Medical billing" },
  related: ["/services/medical-coding/", "/services/denial-management/", "/industries/medical/", "/resources/revenue-cycle-kpis/"],
  updated: "2026-12-11",
  body: `
**Quick answer:** Medical billing services handle the work between a scheduled visit and a reconciled account: eligibility and prior authorization, CPT, ICD-10-CM and HCPCS coding, charge entry, claim scrubbing and electronic submission, payment posting, denial work and A/R follow-up. A managed service assigns each stage to named specialists, keeps evidence for every step and reports on agreed measures.

## What does a managed medical billing service cover?

A managed medical billing service works the revenue cycle of an outpatient practice from the first coverage check to the last reconciled balance. The practice chooses the stages in scope, and each one has a named owner, a documented status and evidence that the work was done. The table shows each stage and the standard transaction or source it relies on.

| Stage | What the team checks | Transaction or source |
| --- | --- | --- |
| Eligibility and benefits | Coverage, plan type, deductible, copay, coinsurance, referral rules | X12 270/271 or payer portal |
| Prior authorization | Whether approval is needed, the decision, reference and valid dates | X12 278 or payer portal |
| Coding and charge entry | CPT, HCPCS, ICD-10-CM, modifiers, units, place of service | The encounter documentation |
| Scrubbing and submission | Required fields, code edits, payer rules | X12 837P (CMS-1500 on paper) |
| Acknowledgment and status | Accepted, rejected or pending | 999, 277CA, X12 276/277 |
| Payment posting | Paid amounts, adjustments, patient share, deposit match | X12 835 and EFT |
| Denials and A/R | Reason codes, deadlines, aging | CARC and RARC codes, aging report |

### Eligibility and benefits

Active coverage is only the first answer. What decides payment and the patient's share is the plan type and network status, the deductible met and remaining, copay and coinsurance, the out-of-pocket maximum, referral and authorization requirements, visit limits, and the payer order when a patient has two plans. Checks run before the visit through the [X12 270/271 eligibility](/glossary/x12-270-271-eligibility/) transaction or the payer portal, and are repeated when the service or the date changes. See [insurance eligibility verification](/services/eligibility-verification/).

### Prior authorization

When a plan requires approval, the request is prepared from the record, sent through the payer's channel and followed to a decision, with the reference number, approved units and valid dates recorded against the visit. A service performed outside the approved dates or units is exposed to denial even though an approval exists. The Centers for Medicare & Medicaid Services (CMS) [interoperability and prior authorization final rule](https://www.cms.gov/cms-interoperability-and-prior-authorization-final-rule-cms-0057-f) (CMS-0057-F) set decision timeframes, starting in 2026, for certain payers such as Medicare Advantage organizations, state Medicaid programs and the Children's Health Insurance Program (CHIP): 72 hours for expedited requests and seven calendar days for standard ones. Other plans follow their own rules, so every request still needs tracking. The [prior authorization guide](/resources/prior-authorization-guide/) covers the steps.

### Coding and charge entry

CPT (Current Procedural Terminology) codes describe what was done, ICD-10-CM (International Classification of Diseases, Tenth Revision, Clinical Modification) codes describe why, and HCPCS (Healthcare Common Procedure Coding System) Level II codes cover supplies, drugs, durable medical equipment and some services CPT does not. Each must come from the code set in effect on the date of service: the annual CPT update takes effect on January 1, the ICD-10-CM update on October 1, and HCPCS Level II is updated quarterly. A [modifier](/glossary/modifier/) tells the payer something the code alone cannot: 25 for a significant, separately identifiable visit on the same day as a procedure, 59 or one of the XE, XP, XS and XU modifiers for a distinct procedure, 26 and TC to split professional and technical components, RT and LT for side of the body. Coding follows the documentation, and when the note leaves a gap the provider is queried. Charge entry then checks units, dates, place of service and rendering provider, and reconciles encounters against charges so nothing goes unbilled. See [medical coding and charge entry](/services/medical-coding/) and [CPT, ICD-10-CM, HCPCS and CDT explained](/resources/cpt-icd-10-hcpcs-cdt-explained/).

### Scrubbing and 837P submission

Before release, each claim is [scrubbed](/glossary/claim-scrubbing/): required fields and National Provider Identifiers (NPIs), code pairs and units against the [National Correct Coding Initiative (NCCI) edits](https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits) that CMS publishes, and each payer's own rules. Professional claims go out as the [X12 837P](/glossary/x12-837-claim/) transaction through a [clearinghouse](/glossary/clearinghouse/); the CMS-1500 is the paper form. A 999 acknowledgment reports whether the file passed format checks, and a 277CA reports whether each claim was accepted for processing. A rejected claim never reached adjudication, so it is fixed at the source and resent rather than appealed. See [claims submission](/services/claims-submission/).

### ERA posting

Payers explain payment on the [X12 835](/glossary/x12-835-remittance/) electronic remittance advice (ERA). Each adjustment carries a group code (CO for contractual obligation, PR for patient responsibility, OA for other adjustments, PI for payer-initiated reductions) and a reason code. Posting applies each line to the right charge, books contractual adjustments, moves the patient's share to their balance and matches the remittance to the electronic funds transfer (EFT) deposit using the trace number both carry. Secondary claims go out once the primary result is posted. See [ERA, EFT and payment posting explained](/resources/era-eft-payment-posting-explained/).

### Denial work by reason code

Every denied line carries a [claim adjustment reason code](/glossary/claim-adjustment-reason-code/) (CARC) from the list [X12 maintains](https://x12.org/codes/claim-adjustment-reason-codes), often with a remittance advice remark code (RARC) that adds detail. Reading the code correctly is the first step to the right fix.

| CARC | What it means | Usual first step |
| --- | --- | --- |
| 16 | Missing information or a billing error | Correct and resubmit |
| 18 | Exact duplicate claim or service | Check the original claim's status |
| 22 | Another payer may be primary | Confirm payer order, bill the primary |
| 29 | Filing time limit has expired | Find proof of timely filing |
| 50 | Not medically necessary in the payer's view | Review the record, appeal with support |
| 197 | Authorization or precertification absent | Find the approval, or appeal |

Denials are classified by root cause so patterns reach the step that caused them. Appeals follow each payer's levels and deadlines; Medicare's [fee-for-service appeals process](https://www.cms.gov/medicare/appeals-grievances/fee-for-service) has five levels, starting with a redetermination by the Medicare Administrative Contractor. See [denial management](/services/denial-management/) and [how to appeal a denied claim](/resources/how-to-appeal-denied-claim/).

### A/R by age

Open accounts receivable (A/R) is worked from an [aging report](/glossary/accounts-receivable-aging/) in buckets of 0 to 30, 31 to 60, 61 to 90, 91 to 120 and over 120 days, by age and value, so the oldest and largest balances do not wait. Each payer contact is documented with the next action and its owner, and [timely filing limits](/glossary/timely-filing-limit/) are tracked; Medicare, for example, generally requires claims within 12 months of the date of service. Commonly cited benchmarks put days in A/R under 30 to 40 and the denial rate under 5%, but targets should start from your own baseline. The [days in A/R calculator](/tools/days-in-ar-calculator/) gives a quick read, and [revenue cycle KPIs](/resources/revenue-cycle-kpis/) explains the measures.

## What changes by specialty?

The cycle is the same in every outpatient specialty, but the rules that trip claims are not.

| Specialty | What to watch |
| --- | --- |
| Primary care and internal medicine | Preventive and problem visits on one day with modifier 25; Medicare annual wellness visits (G0438, G0439); chronic care management time |
| Pediatrics | Well-child visits by age; vaccine product and administration codes; Vaccines for Children program rules |
| Behavioral health | Time-based psychotherapy codes (90832, 90834, 90837); session limits; authorizations; telehealth place of service |
| Physical and occupational therapy | Timed units and Medicare's 8-minute rule; plan-of-care certification; GP and GO modifiers; KX above the therapy threshold |
| Dermatology | Biopsies and destructions with a visit; modifier 25; pathology; 0 and 10-day global periods |
| Orthopedics | 90-day global periods with modifiers 24, 57 and 79; injections with drug HCPCS codes; DME and orthotics |

Specialty scope is confirmed during scoping. The service is built for outpatient practices; hospital and inpatient billing are not in scope.

## How does it work for multi-location groups?

Every location adds variables: its own service address and place of service, sometimes a different billing NPI or tax ID, its own payer enrollments and front-desk habits. Each claim must name the right rendering provider, billing provider and service facility, and the [NPI](/glossary/npi/) on each must match what the payer has on file. A managed team applies one standard across locations, with named owners and escalation contacts for each, and reports by location and for the group on measures defined with you. See [medical practices and groups](/industries/medical/) and [RCM for multi-location groups](/resources/rcm-for-dsos-multi-location-groups/).

## What does the practice keep?

- Clinical documentation, and answers to coding queries.
- Patient care decisions and conversations at check-in and checkout.
- Payer contracts and fee schedules.
- Provider credentialing and payer enrollment, which are not part of the service.
- Approving system and portal access.

Payer contract negotiation and collections agency work are also outside the service.

## How is outsourced medical billing priced?

ConvergeFlow offers two pricing models: dedicated staffing billed hourly, or a percentage of collections. Both are set in a written proposal that names the stages, locations and payers in scope. When you compare quotes from any medical billing company, check what the fee covers: coding, prior authorization, old A/R at launch, secondary claims, patient statements and reporting. See [how pricing works](/pricing/), or estimate your current costs with the [billing cost calculator](/tools/billing-cost-calculator/).

## How do you choose a medical billing company?

1. **Who codes?** Ask how documentation gaps are raised with providers, and confirm codes follow the record, never the reimbursement.
2. **Where do they work?** In your electronic health record (EHR) or practice management system, through access you approve, or in a separate tool your staff must check.
3. **What evidence is kept?** Verifications, authorizations, submissions and appeals should each leave a record you can open.
4. **How are denials handled?** By root cause, with patterns fed back to the step that caused them.
5. **What is reported?** Which measures, how they are defined and how often.
6. **How is data protected?** A [business associate agreement](/glossary/business-associate-agreement/) before any data is shared, and a plan for data when the agreement ends.
7. **What is promised?** Guaranteed collections or zero denials are red flags. Payment depends on payer adjudication.

Our guide to [choosing a revenue cycle management (RCM) partner](/resources/how-to-choose-rcm-partner/) has a longer checklist.

## What happens during onboarding?

1. **Agree scope and owners.** Stages, locations, escalation contacts and what the practice keeps.
2. **Prepare inputs.** Provider details, payer contracts, fee schedules and a route for coding questions.
3. **Set up approved access.** Your system and payer portals, with credentials in an encrypted vault and role-based access.
4. **Map payers.** Each payer routed to the right workflow.
5. **Confirm launch criteria.** Queues, reporting cadence and acceptance criteria agreed together.

No fixed timeline is promised; pace depends on scope, systems and payer count. A good first step is a [free revenue cycle assessment](/assessment/): a review of how your revenue cycle works today, with a written summary of what to fix first.

## Frequently asked questions

**What is included in medical billing services?**
Eligibility and benefits, prior authorization, CPT, ICD-10-CM and HCPCS Level II coding, charge entry, claim submission and status follow-up, payment posting, denial management and A/R follow-up. You choose the stages in scope.

**Which specialties do you support?**
Specialty workflows cover primary care, pediatrics, behavioral health, physical and occupational therapy, dermatology and orthopedics. Your specialty and payer mix are confirmed during scoping.

**Do you work in our EHR?**
In practice management and EHR systems, specialists work through the user access your practice approves, so results land where your staff look. Your system is confirmed during scoping.

**Do you handle credentialing?**
No. Credentialing and payer enrollment are not part of the service. A provider who is not enrolled with a plan will be denied, so confirm enrollment before claims go out.

**Can we outsource only part of the cycle?**
Yes. Many groups start with one stage, such as denials or old A/R, and add stages once the model is working.

**Do you guarantee collections or a denial rate?**
No. Targets are set from your baseline and agreed scope, and final payment always depends on payer adjudication.
`,
  cta: {
    title: "From verified coverage",
    accent: "to a decision on every claim.",
    body: "Show us your specialty, payers and open A/R, and we'll map the stages a managed team would own.",
    actions: [
      { label: "Get a free assessment", href: "/assessment/" },
      { label: "Request a Demo", href: "/demo/" },
    ],
  },
};

export default page;
