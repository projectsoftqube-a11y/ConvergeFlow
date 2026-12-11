import type { GuidePage } from "./types";

const page: GuidePage = {
  route: "/open-dental-billing-services/",
  label: "Open Dental billing services",
  kind: "service",
  seo: {
    title: "Open Dental Billing Services, Fully Managed | ConvergeFlow",
    description:
      "Open Dental billing services for US practices: benefits verified and written back to Open Dental, claims followed and payments posted, with evidence kept.",
  },
  hero: {
    eyebrow: "Open Dental billing",
    title: "Billing work that lands",
    accent: "inside Open Dental.",
    lead: "For US dental practices that run Open Dental: benefits checked before appointments and written back with the payer reference, claims followed to a decision and payments posted, where your staff already work.",
  },
  service: { name: "Open Dental billing services", serviceType: "Dental billing for Open Dental practices" },
  related: ["/dental-billing-services/", "/dental-insurance-verification-services/", "/technology/", "/technology/security/"],
  updated: "2026-12-11",
  body: `
**Quick answer:** Open Dental billing services do a dental practice's insurance work inside its own Open Dental system. Benefits are checked before appointments and written back with the payer reference, claims are prepared and followed, and payments are posted, so staff see each answer where they already work instead of in a separate portal or spreadsheet.

## Why should billing work land inside Open Dental?

Open Dental is the practice management software where many dental teams schedule, chart, plan treatment and bill. Some people write it OpenDental; it is the same product, described at [opendental.com](https://www.opendental.com/). If that is where your team works, that is where billing results belong.

A verification that lives in a vendor portal, an email or a spreadsheet is a second place to look, and on a busy morning nobody looks. Treatment estimates are calculated from the benefit details stored on the patient's plan, so when a verification is not written back, the estimate the patient hears rests on old data. The same applies to claims: if follow-up notes sit outside the system, the next person to open the claim starts from zero.

Work that lands inside Open Dental is visible to the front desk, the treatment coordinator and the billing lead at the same time, in the record they already have open.

## What is written back to Open Dental?

For Open Dental practices, AI agents run eligibility and benefit checks ahead of appointments and write the result back into Open Dental. Depending on what is agreed at setup, that can include the following.

| Written back | What staff use it for |
| --- | --- |
| Eligibility status and effective dates | Confirming the plan is active for the visit |
| Annual maximum, deductible, coverage by category | Building the patient's estimate |
| Frequencies, service history, waiting periods | Knowing whether a procedure is payable now |
| A note with the payer reference, date and source | Answering questions and disputes later |
| Claim status from follow-up | Seeing where an open claim stands |

Behind each result sits a screenshot or PDF of what the payer showed, kept as evidence. Which fields are written, where they appear, which Open Dental versions are supported and how a failed write is reported are confirmed with your practice during setup, not assumed. The same breakdown is described in more detail on our [dental insurance verification services](/dental-insurance-verification-services/) page.

## How is access to Open Dental approved and secured?

ConvergeFlow works as the practice's HIPAA [business associate](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/index.html) and signs a [business associate agreement](/glossary/business-associate-agreement/) before any patient data is shared. Access then follows a few rules.

- **The practice approves it.** Access to Open Dental and to payer portals is granted by the practice, for the locations and stages in scope.
- **Minimum necessary.** Access is limited to the patient information the work needs, in line with the HIPAA [minimum necessary requirement](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/minimum-necessary-requirement/index.html).
- **Encrypted.** Data is encrypted in transit and at rest. Payer credentials are stored in an encrypted vault with role-based access.
- **Logged.** Audit logs are kept.
- **Ended cleanly.** At the end of the agreement, data is returned or deleted.

The [security and data handling](/technology/security/) page has the detail.

## What do the AI agents do, and what do specialists own?

AI agents do the repeatable portal work. They work through the schedule ahead of appointments, check eligibility and benefits across payer portals, capture a screenshot or PDF of each result with the payer reference and date, and write the result back to Open Dental.

Specialists own the outcome. They review results and handle every exception: a portal that changed, a multi-factor authentication (MFA) prompt, a member ID that does not match, a record that is unclear. Within the stages in scope, they also own coding review, claim preparation and follow-up, payment posting, denials and appeals. Final payment always depends on payer adjudication. Read more about [how the technology works](/technology/) and [AI agents in revenue cycle management](/resources/ai-agents-revenue-cycle-management/).

In practice, an exception follows a simple path. When an agent cannot finish a check, for example because a portal asks for a verification code or returns a member that does not match the appointment, the item moves to a specialist's queue with what the agent saw. The specialist resolves it, by the portal, a payer call or a question to your team, and the result is written back the same way. Anything still open before the visit stays visible in the daily queue with an owner, so the front desk is never left guessing.

## Where does Open Dental billing usually go wrong?

Most of these problems are not software faults. They come from data entered under time pressure, and they show up in any practice system. The [Open Dental manual](https://www.opendental.com/manual/manual.html) documents how insurance plans, benefits and claims are set up, and is worth reading alongside any vendor's process.

### Insurance plan setup

A claim and an estimate are only as good as the plan behind them: the right carrier and electronic payer ID, group number, subscriber, relationship and fee schedule. In Open Dental, as in many practice systems, one insurance plan record can be shared by several subscribers from the same employer group. That keeps records tidy when the plan is right and spreads an error when it is wrong. Another common problem is the same plan created twice under slightly different names, each with different benefits.

### Benefit and frequency data

Estimates depend on the annual maximum, deductible, coverage percentages and frequency limits stored on the plan, plus the patient's service history. If a plan allows one set of bitewings a year and the patient had them at another office in March, a set taken in June can be denied, and nothing in your own records shows why. Verification has to record history from the payer, not only from your chart. See [frequency limitations](/glossary/frequency-limitation/).

### Claim attachments

Crowns, buildups, scaling and root planing, implants and many surgical procedures commonly need radiographs, periodontal charting, photos or a narrative. Attachments are usually sent through an electronic attachment service connected to the clearinghouse, and each must be linked to the claim it supports. A missing or unreadable attachment is a frequent cause of a denial or a request for more information. See [common CDT coding mistakes](/resources/cdt-coding-mistakes/).

### ERA posting

Electronic remittances save keying, but they still need judgment. A single [electronic remittance advice](/glossary/electronic-remittance-advice/) (ERA) can cover many patients and claims, a payment can be split across procedures, and a payer can take back an earlier payment on a later remittance. Each line has to be posted to the right procedure, contractual adjustments booked against the right fee schedule, and the total matched to the electronic funds transfer (EFT) deposit. Unposted or misposted remittances distort patient balances and accounts receivable (A/R). See [ERA, EFT and payment posting explained](/resources/era-eft-payment-posting-explained/).

### Claims that go quiet

A claim can show as sent for weeks while the payer has no record of it, has pended it for information, or has paid it on a remittance nobody posted. Unanswered claims need a status check through the payer portal or the [X12 276/277 claim status](/glossary/x12-276-277-claim-status/) transaction, and the answer belongs on the claim in Open Dental so the next person does not repeat the call. Working them oldest and largest first keeps them from aging past the payer's filing limit.

## What should you confirm with any Open Dental billing vendor?

1. **How it connects.** Through which access, approved by whom, and limited to what.
2. **What it reads and writes.** The information read, the fields written back, and where staff will see them.
3. **Supported versions.** Which Open Dental versions are supported, and what happens after you update.
4. **Failure handling.** How a failed write or a portal error is reported, and who fixes it.
5. **Evidence.** Whether each result keeps a portal capture, payer reference and date.
6. **Exceptions.** Whether a named person owns MFA prompts, mismatched member IDs and unclear records.
7. **Reporting.** Whether daily queues show holds, rejections and unposted receipts, and how measures are defined.
8. **Data protection and exit.** A business associate agreement before any data, how credentials are stored, and what happens to data at the end.

## How do you get started?

Most practices start with a [free revenue cycle assessment](/assessment/): a review of how verification, claims and payments work in your Open Dental setup today, with a written summary of what to fix first. You choose the stages in scope, from verification alone to full [dental billing services](/dental-billing-services/). Pricing uses one of two models, dedicated staffing billed hourly or a percentage of collections, set in a written proposal; see [how pricing works](/pricing/).

## Frequently asked questions

**Is ConvergeFlow partnered with Open Dental?**
No. ConvergeFlow does not claim any partnership or certification with Open Dental. It works inside your practice's Open Dental system through the access your practice approves.

**Which versions of Open Dental do you support?**
Supported versions are confirmed with your practice during setup, along with the information read and written and how failures are handled.

**Will our team still need to log in to payer portals?**
For the checks in scope, agents run the portal work and specialists handle exceptions, so your team works from the results in Open Dental. How portal credentials and MFA are handled is agreed during access setup.

**Is this only for insurance verification?**
No. Verification is where automated checks and write-back start. Coding and claim preparation, submission and status follow-up, payment posting, denials and A/R can be added to the scope.

**What if some of our locations use another system?**
In other practice management systems, specialists work through the user access your practice approves. Systems are confirmed during scoping.

**Does a verified benefit guarantee payment?**
No. A verification records what the plan showed on that date. Final payment depends on payer adjudication, the treatment provided and the plan's rules.
`,
  cta: {
    title: "Results in Open Dental,",
    accent: "evidence behind every one.",
    body: "We'll walk through how a benefits check and a claim would move through your Open Dental setup.",
    actions: [
      { label: "Get a free assessment", href: "/assessment/" },
      { label: "Request a Demo", href: "/demo/" },
    ],
  },
};

export default page;
