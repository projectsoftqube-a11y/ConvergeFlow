import type { GuidePage } from "./types";

const page: GuidePage = {
  route: "/dental-billing-services/",
  label: "Dental billing services",
  kind: "service",
  seo: {
    title: "Dental Billing Services for US Practices | ConvergeFlow",
    description:
      "Outsourced dental billing for US practices and DSOs: benefits verified, CDT claims prepared, payments posted and denials worked, with results in Open Dental.",
  },
  hero: {
    eyebrow: "Dental billing services",
    title: "Outsourced dental billing,",
    accent: "owned end to end.",
    lead: "A managed dental billing service for US practices, groups and DSOs: benefits verified before treatment, CDT claims prepared and followed, payments posted and every balance worked to a documented close.",
  },
  service: { name: "Dental billing services", serviceType: "Dental billing" },
  related: ["/open-dental-billing-services/", "/dental-insurance-verification-services/", "/services/dental-coding/", "/industries/dso/"],
  updated: "2026-12-11",
  body: `
**Quick answer:** Dental billing services take over the insurance work of a dental practice: verifying benefits before treatment, coding and preparing CDT claims, submitting them electronically, posting payments, working denials and following unpaid balances until each account closes. A managed service gives that work to a team with named owners and reporting, not just software or one biller.

## What does a dental billing service cover?

A dental billing service runs the insurance work that sits between the schedule and a closed patient account. In a managed model, the practice chooses which stages are in scope, and each stage has a named owner, a documented status and evidence that the work was done. The full cycle looks like this.

| Stage | What the billing team does | What it leaves behind |
| --- | --- | --- |
| Benefits verification | Checks coverage and benefit details before the visit | Payer reference, date, portal capture |
| Coding and claim prep | Matches CDT codes, teeth, surfaces and attachments to the chart | A claim that reflects the record |
| Submission | Scrubs and sends the claim electronically | Batch, claim ID, acknowledgments |
| Payment posting | Posts remittances and matches deposits | Traceable payments and adjustments |
| Denials | Finds the cause, then corrects, reconsiders or appeals | A documented decision |
| Accounts receivable (A/R) | Works unpaid claims and bills verified patient amounts | Closed accounts |

### Verification before treatment

Active coverage is only the first answer. A useful dental check also records the annual maximum used and remaining, deductibles, coverage by category, frequency limits and service history, waiting periods and plan clauses such as the [missing tooth clause](/glossary/missing-tooth-clause/). Our page on [dental insurance verification services](/dental-insurance-verification-services/) sets out what a full breakdown includes.

### CDT coding and claim preparation

Dental procedures are reported with CDT (Current Dental Terminology) codes, the Code on Dental Procedures and Nomenclature that the American Dental Association (ADA) maintains and [updates every year](https://www.ada.org/publications/cdt). The code must come from the edition in effect on the date of service and match what the chart documents. Many codes also need a tooth number, surfaces, or a quadrant or arch. Periodontal scaling and root planing, for example, is reported per quadrant as D4341 (four or more teeth) or D4342 (one to three teeth), and payers commonly ask for periodontal charting and radiographs to support it. Crowns, buildups and implants often need a narrative and images. Missing anatomy and missing attachments are among the most common reasons a dental claim stalls, which is why [dental coding and claim preparation](/services/dental-coding/) checks them before release.

### Claim submission

Electronic dental claims travel as the HIPAA standard [X12 837D](/glossary/x12-837-claim/) transaction, usually through a clearinghouse. The paper equivalent is the [ADA Dental Claim Form](https://www.ada.org/publications/cdt/ada-dental-claim-form). Before release, each claim is scrubbed for subscriber details, the provider's National Provider Identifier (NPI), codes, anatomy and attachments. After release, acknowledgment and rejection reports are read as they arrive, and a rejected claim is fixed at the source and resent. See [claims submission and status follow-up](/services/claims-submission/).

### Payment posting

Payers explain each payment on an [electronic remittance advice](/glossary/electronic-remittance-advice/) (ERA) or a paper explanation of benefits (EOB). Posting means applying each line to the right procedure, recording [contractual adjustments](/glossary/contractual-adjustment/) under the fee schedule, matching the remittance to the electronic funds transfer (EFT) or check deposit, and passing the primary result to any secondary plan before the patient is billed.

### Denials and A/R follow-up

A denied or underpaid claim is read against the claim and the chart, classified by root cause, then corrected, reconsidered or appealed before the payer's deadline. Unpaid claims are worked from an [accounts receivable aging](/glossary/accounts-receivable-aging/) report, oldest and largest first, with every payer contact documented. The most frequent causes are covered in [dental claim denial reasons](/resources/dental-claim-denial-reasons/).

### Patient balances

The patient is billed only once insurance has finished: primary and secondary results posted, adjustments applied, and the remaining [patient responsibility](/glossary/patient-responsibility/) confirmed. Credits are reconciled and refunds identified, so the ledger reflects what actually happened.

## How is outsourced dental billing different from software or a single biller?

Software gives your team better tools. A single biller, in-house or freelance, gives you a person. A managed service gives you a team that owns agreed work, with the evidence and reporting to show it.

| Question | Billing software | A single biller | Managed service |
| --- | --- | --- | --- |
| Who does the work? | Your staff | One person | A team with named owners |
| What happens during leave or turnover? | Work waits | Work waits | Coverage continues |
| Who handles portal changes and exceptions? | Your staff | The biller, if available | Specialists |
| How do you see progress? | Dashboards you check | Conversations | Daily queues and weekly reviews |
| What evidence is kept? | Whatever staff save | Varies | Captures, references, timestamps |

None of these is wrong for every practice. A stable, well-trained in-house team with good software can run billing well. The managed model suits practices where billing competes with the front desk, depends on one person, or has a backlog no one has time to clear. Our comparison of [in-house vs outsourced dental billing](/resources/in-house-vs-outsourced-dental-billing/) walks through the trade-offs.

## Who is a managed dental billing service for?

- **Single-location practices.** Usually where the office manager or front desk does billing between patients, and verification or follow-up slips on busy days.
- **Multi-location groups.** Where each office bills its own way and nobody sees the whole picture. One standard and one report make locations comparable.
- **Dental service organizations (DSOs).** Where some work sits at each location and some with a central team. The split is agreed and written down before work starts; see [revenue cycle support for DSOs and groups](/industries/dso/).
- **Specialty practices.** Specialties bring their own rules, from orthodontic installment billing to periodontal documentation. See the detail for [orthodontic billing](/dental-billing-services/orthodontics/), [periodontics and endodontics billing](/dental-billing-services/periodontics-endodontics/), [oral surgery billing](/dental-billing-services/oral-surgery/) and [pediatric dentistry billing](/dental-billing-services/pediatric-dentistry/). Specialty scope is confirmed during scoping.

## What does the practice stay responsible for?

Outsourcing the billing does not move clinical or patient decisions out of the practice. The practice keeps:

- Complete, signed clinical notes, charting and radiographs, because a claim can only reflect what the record shows.
- Treatment decisions and the conversation with the patient at the desk.
- Fee schedules, payer contracts and the decision to join or leave a network.
- Approving system and portal access, and the policy for write-offs and small balances.
- Timely answers when a record is unclear. When documentation does not support a code, the billing team asks the dentist rather than guessing.

## How is outsourced dental billing priced?

ConvergeFlow offers two pricing models: dedicated staffing billed hourly, or a percentage of collections. Hourly staffing suits practices that want defined capacity for set stages. A percentage of collections ties the fee to what is collected within the agreed scope. Either way, the price, the stages in scope and what counts toward collections are set out in a written proposal. See [how pricing works](/pricing/), or use the [billing cost calculator](/tools/billing-cost-calculator/) to estimate what billing costs your practice today.

When you compare quotes from any dental billing company, check what the fee covers: which stages, which payers, old A/R at launch, secondary claims, patient statements and reporting. A low rate on a narrow scope can leave the hardest work with your staff.

## How do you evaluate a dental billing company?

Ask each candidate the same questions and compare the written answers.

1. **Who owns my account?** A named person, with cover when they are away, not a shared inbox.
2. **Do you work in our practice system?** Results should land where your staff already look, not in a separate portal they have to remember to check.
3. **What evidence do you keep?** For a verification, a portal capture or call reference with the date. For a claim, the batch, claim ID and acknowledgment.
4. **How will we see progress?** Ask for a sample daily queue and weekly report, and how measures such as [days in accounts receivable](/glossary/days-in-accounts-receivable/) and [clean claim rate](/glossary/clean-claim-rate/) are defined.
5. **How is our data protected?** The company should sign a [business associate agreement](/glossary/business-associate-agreement/) before any patient data is shared and explain how payer credentials are stored.
6. **What happens if we leave?** Data should be returned or deleted at the end of the agreement, with a clear handover.
7. **What do you promise?** Be wary of guaranteed collections or a promise to eliminate denials. Payment always depends on payer adjudication.

Commonly cited benchmarks, such as days in A/R under 30 to 40 and a clean claim rate of 95% or higher, help frame the conversation, but targets should be set from your own baseline. Our guide to [choosing a revenue cycle management (RCM) partner](/resources/how-to-choose-rcm-partner/) has a longer checklist.

## What happens during onboarding?

1. **Agree scope and owners.** Which stages the team owns, which the practice keeps, and who escalates to whom.
2. **Prepare practice inputs.** Clinical records, provider details, fee schedules, payer contracts and a route for quick clarifications.
3. **Set up approved access.** The practice approves access to its system and payer portals; payer credentials are kept in an encrypted vault with role-based access.
4. **Map payers.** Each carrier is routed to the right workflow, so verification and follow-up run consistently.
5. **Confirm launch criteria.** Work queues, escalation contacts, reporting cadence and acceptance criteria are agreed together.

No fixed timeline is promised; the pace depends on the stages in scope, your system and the number of payers. Many practices begin with a [free revenue cycle assessment](/assessment/), a review of how billing works today with a written summary of what to fix first. The page on [how the service works](/how-it-works/) covers the day-to-day rhythm after launch.

## How do results get back into Open Dental?

For Open Dental practices, AI agents check eligibility and benefits across payer portals ahead of appointments, capture a screenshot or PDF of what the payer showed with the payer reference and date, and write the result back into Open Dental. Specialists review the results and own every exception, such as portal changes, multi-factor authentication (MFA) prompts or unclear records. Your staff see the answer where they already work. Exactly what is written, and where, is confirmed with your practice during setup. Read more about [Open Dental billing services](/open-dental-billing-services/).

In other practice management systems, specialists work through the user access your practice approves, and the system is confirmed during scoping.

## Frequently asked questions

**What is included in dental billing services?**
Benefits verification, CDT coding and claim preparation, claim submission and status follow-up, payment posting, denial management, A/R follow-up and patient balances. You choose the stages in scope, and each has a named owner and a documented status.

**Is outsourced dental billing safe for patient data?**
It should be. A billing company that handles protected health information acts as your HIPAA [business associate](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/index.html) and should sign an agreement before any data is shared. Ask how access, credentials, encryption and audit logs are handled; see [security and data handling](/technology/security/).

**Will we lose control of our billing?**
You should gain visibility, not lose it. Daily queues show holds, rejections and unposted receipts, weekly reviews cover denial causes and aging, and every item has an owner.

**Can we outsource just one stage?**
Yes. Many practices start with verification or old A/R and add stages once the working model is proven.

**Do you guarantee collections?**
No. Targets are set from your baseline and agreed scope, and final payment always depends on payer adjudication.

**Which practice management systems do you work in?**
Automated checks and write-back start with Open Dental. In other systems, specialists work through the access your practice approves, confirmed during scoping.
`,
  cta: {
    title: "See your dental billing,",
    accent: "stage by stage.",
    body: "We'll review how your claims move today and show you which stages a managed team would own first.",
    actions: [
      { label: "Get a free assessment", href: "/assessment/" },
      { label: "Request a Demo", href: "/demo/" },
    ],
  },
};

export default page;
