import type { GlossaryTerm } from "./types";

/**
 * The revenue cycle glossary: one entry per /glossary/<slug>/ page. Bodies use
 * the blog's Markdown subset (see docs/seo/content-brief.md): a plain
 * definition paragraph, then "Why it matters to a practice", an optional
 * "How it is calculated" and an "Example".
 */
export const TERMS: GlossaryTerm[] = [
  {
    slug: "clean-claim-rate",
    term: "Clean claim rate",
    short:
      "The percentage of claims accepted the first time they are submitted, with no correction, resubmission or request for more information needed.",
    body: `
The clean claim rate is the percentage of claims that pass every edit and are accepted the first time they are submitted, with no correction, resubmission or request for more information. It measures the quality of the work done before a claim leaves the practice: patient and insurance data, coding, provider details and attachments.

## Why it matters to a practice

Every claim that bounces back costs staff time and delays payment. A rejected claim has not entered the payer's adjudication system, so the timely filing clock keeps running until it is fixed and sent again. A low rate usually points to a few repeating problems, such as outdated insurance details or a missing tooth number, that can be found and fixed. A rate of 95% or higher is commonly cited as a target.

Definitions vary. Some practices count acceptance at the clearinghouse, others acceptance by the payer, and some leave out claims held for attachments. Pick one definition and keep it, so the trend means something. The clean claim rate is not the same as the [first-pass resolution rate](/glossary/first-pass-resolution-rate/), which counts claims resolved on the first submission.

## How it is calculated

Clean claim rate = claims accepted on first submission, divided by total claims submitted, times 100, for the same period.

## Example

A dental office sends 500 claims in a month. Twenty-five are rejected for errors such as an invalid subscriber ID or a missing tooth number and must be corrected. The clean claim rate is 475 divided by 500, or 95%.

See how it fits with other measures in [revenue cycle KPIs](/resources/revenue-cycle-kpis/), and how claims are checked before they go out in [claims submission](/services/claims-submission/).
`,
    related: ["first-pass-resolution-rate", "claim-scrubbing", "denial-rate"],
    links: ["/services/claims-submission/", "/resources/revenue-cycle-kpis/"],
  },
  {
    slug: "days-in-accounts-receivable",
    term: "Days in accounts receivable (days in A/R)",
    short:
      "The average number of days a practice takes to collect payment after providing a service, found by dividing total A/R by average daily charges.",
    body: `
Days in accounts receivable (A/R) is the average number of days between providing a service and collecting payment for it. It turns the practice's total unpaid balance into a single measure of speed: how many days of charges are still waiting to be collected.

## Why it matters to a practice

Days in A/R is one of the first numbers to check when cash feels tight. A rising figure can mean claims are going out late, denials are not being worked, or patient balances are being left to age. Under 30 to 40 days is a commonly cited target, though the right number depends on specialty, payer mix and how much is billed to patients. Dental practices with mostly electronic claims often run lower.

Read it alongside [accounts receivable aging](/glossary/accounts-receivable-aging/), which shows where the unpaid balance is stuck.

## How it is calculated

1. Add up gross charges for a recent period, often the last 90 days.
2. Divide by the number of days in that period to get average daily charges.
3. Divide total A/R today by average daily charges.

Some practices use net charges, after contractual adjustments, for both figures. Either method works if it is used consistently.

## Example

A practice has $180,000 in total A/R. Its gross charges over the last 90 days were $540,000, or $6,000 a day. Days in A/R = $180,000 divided by $6,000, or 30 days.

Try your own numbers with the [days in A/R calculator](/tools/days-in-ar-calculator/), compare it with other measures in [revenue cycle KPIs](/resources/revenue-cycle-kpis/), or see how [A/R management](/services/ar-management/) works through aging balances.
`,
    related: ["accounts-receivable-aging", "net-collection-rate", "clean-claim-rate"],
    links: ["/tools/days-in-ar-calculator/", "/services/ar-management/", "/resources/revenue-cycle-kpis/"],
  },
  {
    slug: "net-collection-rate",
    term: "Net collection rate",
    short:
      "The percentage of collectible revenue a practice actually collects: payments divided by charges minus contractual adjustments for the same period.",
    body: `
The net collection rate, sometimes called the adjusted collection rate, is the percentage of the money a practice is entitled to collect that it actually collects. It compares payments with charges after removing contractual adjustments, the amounts the practice agreed to write off under its payer contracts.

## Why it matters to a practice

The gross collection rate compares payments with full charges, so it mostly reflects the fee schedule. The net rate removes the contractual write-offs and shows what is lost to denials that were never worked, timely filing misses, small balances written off and patient balances left uncollected. A net collection rate of 95% or higher is commonly cited as a target. A falling rate often means money is being adjusted off that could have been collected.

## How it is calculated

Net collection rate = payments, divided by (charges minus contractual adjustments), times 100, for the same period. Some practices subtract refunds from payments. Many use a longer period, such as the last 6 or 12 months, so payments have time to catch up with charges.

## Example

Over a quarter, a practice billed $100,000. Contractual adjustments were $35,000, leaving $65,000 collectible. It collected $62,400 from payers and patients. The net collection rate is $62,400 divided by $65,000, or 96%.

The result is only as good as the posting behind it. If denials are written off as [contractual adjustments](/glossary/contractual-adjustment/), the rate looks better than it is. Accurate [payment posting](/services/payment-posting/) keeps the two apart. More measures are compared in [revenue cycle KPIs](/resources/revenue-cycle-kpis/).
`,
    related: ["contractual-adjustment", "allowed-amount", "days-in-accounts-receivable"],
    links: ["/services/payment-posting/", "/resources/revenue-cycle-kpis/"],
  },
  {
    slug: "denial-rate",
    term: "Denial rate",
    short:
      "The percentage of claims a payer adjudicates and then refuses to pay, tracked by claim count or by dollar value over a set period such as a month.",
    body: `
The denial rate is the percentage of processed claims that payers refuse to pay. A denial happens after the payer has received and adjudicated a claim and decided not to pay it, or a line on it, for a stated reason. It is different from a rejection, which happens before adjudication when a claim fails format or data checks and is returned for correction.

## Why it matters to a practice

Each denial means rework: reading the reason, fixing the cause, resubmitting or appealing, and waiting again. Some denied claims are never worked and quietly become lost revenue. A denial rate under 5% is commonly cited as a target. The reason codes on the remittance matter more than the rate itself, because they show which step failed, such as eligibility, authorization, coding or timely filing.

Practices define the rate differently. Some count denied claims, others denied dollars, and some include partial denials of single lines. Track the definition you choose consistently, and break it down by payer and by [claim adjustment reason code](/glossary/claim-adjustment-reason-code/).

## How it is calculated

Denial rate = claims denied, divided by claims adjudicated, times 100, for the same period.

## Example

In a month, payers adjudicate 1,000 of a practice's claims and deny 60. The denial rate is 6%. Forty of the 60 carry the same reason, missing prior authorization, which points to one step to fix rather than 60 separate problems.

Common causes are covered in [dental claim denial reasons](/resources/dental-claim-denial-reasons/), and how denials are worked in [denial management](/services/denial-management/).
`,
    related: ["claim-adjustment-reason-code", "clean-claim-rate", "first-pass-resolution-rate"],
    links: ["/services/denial-management/", "/resources/dental-claim-denial-reasons/"],
  },
  {
    slug: "first-pass-resolution-rate",
    term: "First-pass resolution rate (FPRR)",
    short:
      "The percentage of claims fully resolved on their first submission, paid or correctly adjudicated, without rework, a corrected claim or an appeal.",
    body: `
The first-pass resolution rate (FPRR) is the percentage of claims that are fully resolved the first time they are submitted, with no correction, resubmission, phone call or appeal. Where the [clean claim rate](/glossary/clean-claim-rate/) stops at acceptance, first-pass resolution follows the claim through adjudication to payment.

## Why it matters to a practice

A claim can be accepted cleanly and still be denied for eligibility, authorization, frequency or coding reasons. FPRR captures both front-end errors and denials, so it is a closer measure of how much work each claim really takes. Every claim that misses the first pass needs someone to touch it again, and that time adds up across a month.

Definitions differ. Some practices count only claims paid on first submission. Others count any claim correctly adjudicated on the first pass, including one applied in full to the patient's deductible. State the definition when comparing numbers with a billing partner or between locations.

## How it is calculated

FPRR = claims resolved on first submission, divided by total claims adjudicated, times 100, for the same period.

## Example

A medical practice has 400 claims adjudicated in a month. Of these, 352 were resolved without any rework. The other 48 needed a corrected claim, a call or an appeal. The first-pass resolution rate is 352 divided by 400, or 88%.

Better first-pass results start with careful [claims submission](/services/claims-submission/) and continue with quick follow-up through [denial management](/services/denial-management/).
`,
    related: ["clean-claim-rate", "denial-rate", "claim-scrubbing"],
    links: ["/services/claims-submission/", "/services/denial-management/"],
  },
  {
    slug: "electronic-remittance-advice",
    term: "Electronic remittance advice (ERA)",
    short:
      "The electronic statement a payer sends with a payment, showing for each claim what was billed, allowed, paid, adjusted and left to the patient.",
    body: `
An electronic remittance advice (ERA) is the electronic version of a payer's explanation of a payment. It is sent as an [X12 835](/glossary/x12-835-remittance/) transaction and lists every claim and service line covered by the payment: the amount billed, the allowed amount, the amount paid, each adjustment with its reason code, and what is left as patient responsibility.

## Why it matters to a practice

ERAs let practice management systems post payments automatically instead of staff keying them in from paper. Each adjustment carries a group code and a [claim adjustment reason code](/glossary/claim-adjustment-reason-code/), so staff can tell a contractual write-off from a denial that needs work. Practices usually enroll for ERA with each payer, often together with electronic funds transfer (EFT), and match each ERA to its deposit by the trace number.

HIPAA adopted the 835 as the standard for health care payment and remittance advice. The Centers for Medicare & Medicaid Services (CMS) explains the standard transactions on its [electronic billing and EDI page](https://www.cms.gov/medicare/billing/electronicbillingeditrans).

## Example

One ERA covers a single deposit for 25 claims. One service line shows:

| Item | Amount |
| --- | --- |
| Billed | $250 |
| Allowed | $180 |
| CO-45, charge over the contracted fee | $70 |
| PR-2, coinsurance | $36 |
| Paid | $144 |

The $70 is written off under the contract, and the $36 moves to the patient's balance.

How ERA and EFT fit together is explained in [ERA, EFT and payment posting explained](/resources/era-eft-payment-posting-explained/), and how the work is done in [payment posting](/services/payment-posting/).
`,
    related: ["x12-835-remittance", "electronic-funds-transfer", "claim-adjustment-reason-code", "explanation-of-benefits"],
    links: ["/services/payment-posting/", "/resources/era-eft-payment-posting-explained/"],
  },
  {
    slug: "explanation-of-benefits",
    term: "Explanation of benefits (EOB)",
    short:
      "A statement from a health or dental plan showing how a claim was processed: the charge, allowed amount, plan payment and what the patient may owe.",
    body: `
An explanation of benefits (EOB) is a statement from a health or dental plan that shows how a claim was processed. It lists the services, the amount charged, the allowed amount, what the plan paid, any amounts not covered and the portion the patient may owe. Patients receive EOBs for their own claims. Practices receive provider EOBs, on paper or as a PDF from the payer portal, which can list several patients and claims paid together.

An EOB is not a bill. The statement the practice sends the patient is the bill.

## Why it matters to a practice

When a payer does not send an [electronic remittance advice](/glossary/electronic-remittance-advice/), staff post the payment from the EOB by hand, which leaves more room for error. Some dental payers still send paper or portal EOBs rather than ERAs. The primary plan's EOB is also needed to bill a secondary plan under [coordination of benefits](/glossary/coordination-of-benefits/), and it is the document patients bring when they question a balance.

## Example

A patient has a crown. The EOB shows:

| Item | Amount |
| --- | --- |
| Charged | $1,200 |
| Allowed | $900 |
| Plan paid (50%) | $450 |
| Patient may owe | $450 |

If the dentist is in network, the $300 difference between the charge and the allowed amount is written off. The patient owes $450, not $750.

Posting from EOBs and ERAs is covered in [ERA, EFT and payment posting explained](/resources/era-eft-payment-posting-explained/) and [payment posting](/services/payment-posting/).
`,
    related: ["electronic-remittance-advice", "patient-responsibility", "allowed-amount", "coordination-of-benefits"],
    links: ["/services/payment-posting/", "/resources/era-eft-payment-posting-explained/"],
  },
  {
    slug: "electronic-funds-transfer",
    term: "Electronic funds transfer (EFT)",
    short:
      "A health plan's direct deposit of claim payments into a practice's bank account over the ACH network, matched to its remittance by a trace number.",
    body: `
Electronic funds transfer (EFT) is the direct deposit of a claim payment from a health plan into the practice's bank account through the Automated Clearing House (ACH) network. It replaces the paper check. HIPAA adopted a standard format for health care EFT, which carries a reassociation trace number that also appears on the matching [electronic remittance advice](/glossary/electronic-remittance-advice/) (ERA).

## Why it matters to a practice

EFT gets money into the account faster than a mailed check and removes the work of depositing checks. The trace number lets staff match each deposit to its ERA, so every dollar in the bank can be tied to specific claims. Deposits that cannot be matched are a common reconciliation problem when ERA and EFT enrollment are not set up together.

Practices usually enroll for EFT with each payer separately. Some payers pay by virtual credit card by default, which can carry card processing fees, and practices can usually ask for ACH EFT instead. The Centers for Medicare & Medicaid Services (CMS) summarizes the EFT and ERA standards under [administrative simplification](https://www.cms.gov/medicare/regulations-guidance/administrative-simplification).

## Example

A bank statement shows a deposit of $3,412.50 from a dental payer, with a trace number. The ERA carrying the same trace number lists 14 claims whose payments add up to $3,412.50. Staff post the ERA and mark the deposit as reconciled. If the totals differ, the gap is investigated before the day is closed.

The full process is explained in [ERA, EFT and payment posting explained](/resources/era-eft-payment-posting-explained/). ConvergeFlow's [payment posting and reconciliation](/services/payment-posting/) works from both.
`,
    related: ["electronic-remittance-advice", "x12-835-remittance", "explanation-of-benefits"],
    links: ["/services/payment-posting/", "/resources/era-eft-payment-posting-explained/"],
  },
  {
    slug: "coordination-of-benefits",
    term: "Coordination of benefits (COB)",
    short:
      "The rules that decide which plan pays first when a patient has more than one health or dental plan, and how the secondary plan pays what is left.",
    body: `
Coordination of benefits (COB) is the set of rules that decides the order in which plans pay when a patient is covered by more than one health or dental plan. The primary plan processes the claim first. The secondary plan then considers what is left under its own rules, and together the plans should not pay more than the total charge.

## Why it matters to a practice

Billing the wrong plan first is a common cause of denials, and payers often hold claims until the patient confirms whether they have other coverage. The order of payment follows set rules, but the details differ by plan and by state:

- A plan that covers the patient as an employee is usually primary over one that covers them as a dependent.
- For a child covered by both parents, many plans follow the birthday rule: the plan of the parent whose birthday (month and day, not year) falls earlier in the calendar year pays first.
- Medicare has its own secondary payer rules.

On many dental plans, a non-duplication clause means the secondary plan pays only up to what it would have paid as primary, which can be nothing if the primary plan already paid that much.

## Example

A child is covered by both parents' dental plans. The mother's birthday is in March and the father's is in July, so under the birthday rule the mother's plan is primary. The claim goes to her plan first. The payment details from its [explanation of benefits](/glossary/explanation-of-benefits/) then go with the claim to the father's plan.

Confirming every plan, and the order they pay in, before the visit is part of [eligibility verification](/services/eligibility-verification/).
`,
    related: ["explanation-of-benefits", "patient-responsibility", "x12-270-271-eligibility"],
    links: ["/services/eligibility-verification/", "/dental-insurance-verification-services/"],
  },
  {
    slug: "predetermination",
    term: "Predetermination (pretreatment estimate)",
    short:
      "A dental plan's estimate, requested before treatment, of what it would pay for the proposed procedures, which on many plans is not a guarantee of payment.",
    body: `
A predetermination, also called a pretreatment estimate or pre-estimate, is a request a dental office sends to a patient's plan before treatment, listing the proposed procedures. The plan replies with an estimate of what it would pay, based on the patient's coverage, the benefits already used and the plan's limits when it reviews the request. The [ADA dental claim form](https://www.ada.org/publications/cdt/ada-dental-claim-form) is used for these requests as well as for claims.

## Why it matters to a practice

On many plans, a predetermination is optional but useful for larger treatment such as crowns, bridges, implants and periodontal therapy. It shows how the plan will apply its rules, including [frequency limitations](/glossary/frequency-limitation/), alternate benefits and the [missing tooth clause](/glossary/missing-tooth-clause/), before the patient commits. Some plans require one for treatment above a set dollar amount.

A predetermination is an estimate, not a promise. Final payment depends on eligibility on the date of service and on how much of the annual maximum remains when the claim is processed. In medical billing the closer term is [prior authorization](/glossary/prior-authorization/), which is often a condition of coverage rather than an estimate.

## Example

A dentist recommends a crown on a lower molar. The predetermination comes back showing the crown covered at 50% after the deductible, subject to the remaining annual maximum. The office shares the estimate with the patient, schedules the visit, and verifies benefits again before the appointment, because other claims may have used part of the maximum in the meantime.

See the [prior authorization guide](/resources/prior-authorization-guide/) and ConvergeFlow's [prior authorization and predetermination](/services/prior-authorization/) service.
`,
    related: ["prior-authorization", "annual-maximum", "missing-tooth-clause", "frequency-limitation"],
    links: ["/services/prior-authorization/", "/resources/prior-authorization-guide/", "/dental-insurance-verification-services/"],
  },
  {
    slug: "prior-authorization",
    term: "Prior authorization",
    short:
      "Approval a health plan requires before certain services, procedures or drugs are provided, as a condition of covering them, also called preauthorization.",
    body: `
Prior authorization, also called preauthorization or precertification, is approval a health plan requires before it will cover certain services. Payers commonly require it for advanced imaging, some surgeries and procedures, specialty drugs and courses of therapy. The request includes the diagnosis, the planned service and supporting clinical notes. An approval usually comes with a reference number, a date range and sometimes a limit on units or visits.

## Why it matters to a practice

A service that needed authorization and did not have it is usually denied, and the practice often cannot bill an in-network patient for it. Approval is also not a guarantee of payment: the patient must still be eligible on the date of service, and the claim must match what was approved. Requirements differ by payer, plan and service, and payers change their lists.

The CMS [Interoperability and Prior Authorization final rule (CMS-0057-F)](https://www.cms.gov/cms-interoperability-and-prior-authorization-final-rule-cms-0057-f) sets decision timeframes and electronic prior authorization requirements for certain payers, including Medicare Advantage and Medicaid programs.

In dental billing, the more common step is a [predetermination](/glossary/predetermination/), which is usually an estimate rather than a requirement.

## Example

A physician orders an MRI of the knee for a patient with a commercial plan. Staff check the plan's requirements, submit the request with the visit notes, and receive an approval number valid for a set date range. The scan is booked inside that range, and the approval number goes on the claim.

Learn more in the [prior authorization guide](/resources/prior-authorization-guide/) and ConvergeFlow's [prior authorization](/services/prior-authorization/) service.
`,
    related: ["predetermination", "x12-270-271-eligibility", "denial-rate"],
    links: ["/services/prior-authorization/", "/resources/prior-authorization-guide/"],
  },
  {
    slug: "downcoding",
    term: "Downcoding",
    short:
      "When a payer processes a claim under a lower-level or lower-cost code than the one billed, or a provider bills a lower code than the record supports.",
    body: `
Downcoding has two meanings. Most often it describes a payer changing a billed procedure code to a less complex or lower-cost code when it processes the claim, and paying the lower rate. It is also used, along with undercoding, for a provider choosing a lower code than the documentation supports, sometimes out of caution about audits. Both reduce payment for work that was done.

## Why it matters to a practice

Payer downcoding is easy to miss because the claim is paid, just for less. It shows on the remittance as a different code or a lower allowed amount, and without a check against the fee schedule the difference is often posted as a write-off. Provider downcoding is a compliance problem as well as a revenue one, because the claim does not match the record.

In dental billing, downcoding is related to, but not the same as, an alternate benefit. Under an alternate benefit provision, which appears on many dental plans, the plan pays the benefit for a less costly procedure while the code billed stays the same, and the patient may owe the difference.

## Example

A medical practice bills an established-patient office visit as CPT 99214. The payer processes it as 99213 and pays the lower rate. Staff compare the payment with the fee schedule, review the note, and appeal with the documentation that supports the higher level.

In dental, a two-surface posterior composite filling (D2392) may be paid at the rate for a two-surface amalgam (D2150) under an alternate benefit.

Coding reviews in [medical coding](/services/medical-coding/) and [dental coding](/services/dental-coding/) help catch both kinds.
`,
    related: ["upcoding", "cpt-codes", "cdt-codes", "allowed-amount"],
    links: ["/services/medical-coding/", "/services/dental-coding/"],
  },
  {
    slug: "upcoding",
    term: "Upcoding",
    short:
      "Billing a code for a more complex or more expensive service than was provided or documented, which exposes a practice to repayment demands and fraud liability.",
    body: `
Upcoding is billing a procedure or service code that describes a more complex, longer or more expensive service than the one actually performed or documented. It can be deliberate, or the result of poor documentation or coding habits. Either way, the claim does not match the record.

## Why it matters to a practice

Upcoded claims are overpayments. Payers find them through audits and data analysis, and they can demand repayment, sometimes across many claims after reviewing a sample. Knowing or repeated upcoding can lead to liability under federal and state fraud laws and exclusion from government programs. The HHS Office of Inspector General (OIG) publishes [compliance guidance](https://www.oig.hhs.gov/compliance/compliance-guidance/) that treats coding and billing as a risk area for practices.

The protection is the same as for [downcoding](/glossary/downcoding/): code from the documentation, and audit a sample of claims regularly.

## Example

- **Medical.** An office visit whose note supports a low level of medical decision-making (CPT 99213) is billed as 99215, the highest established-patient level.
- **Dental.** A visit where an adult prophylaxis (D1110) was performed is billed as periodontal scaling and root planing, four or more teeth per quadrant (D4341), with no periodontal charting or diagnosis in the record to support it.

In both cases the claim may pay at first and then be taken back when it is reviewed. A related pattern is [unbundling](/glossary/unbundling/), billing parts of a service separately to raise the total.

Accurate code selection is the core of [medical coding](/services/medical-coding/) and [dental coding](/services/dental-coding/).
`,
    related: ["downcoding", "unbundling", "cpt-codes"],
    links: ["/services/medical-coding/", "/services/dental-coding/"],
  },
  {
    slug: "unbundling",
    term: "Unbundling",
    short:
      "Billing separately for parts of a procedure that should be reported under one comprehensive code, or for a service already included in another code.",
    body: `
Unbundling is billing separately for services that should be reported together under one comprehensive code, or billing a service that is already considered part of another procedure on the same claim. The result is a higher total payment than the coding rules allow. It is sometimes called fragmentation.

## Why it matters to a practice

Payers run code-pair edits on every claim. For Medicare, CMS publishes the [National Correct Coding Initiative (NCCI) edits](https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits), which list procedure pairs that should not be billed together for the same patient on the same day unless a [modifier](/glossary/modifier/) applies and the documentation supports it. Many commercial payers use NCCI or their own bundling rules, so the same claim can pass with one payer and be denied by another.

Unbundled lines are usually denied or paid at zero. A repeated pattern can be treated as an overpayment, like [upcoding](/glossary/upcoding/). Adding a modifier only to get past an edit carries the same risk.

## Example

- **Dental.** CDT has a code for local anesthesia given apart from an operative or surgical procedure (D9210). Billing it for the anesthetic used during a filling is unbundling, because the anesthesia is part of the filling.
- **Medical.** Billing a simple wound closure separately from a surgical procedure whose code already includes it.

Code-pair checks are part of [claim scrubbing](/glossary/claim-scrubbing/) before submission. Common dental examples are in [CDT coding mistakes](/resources/cdt-coding-mistakes/), and edits are applied in [medical coding](/services/medical-coding/).
`,
    related: ["modifier", "upcoding", "claim-scrubbing", "cdt-codes"],
    links: ["/services/medical-coding/", "/resources/cdt-coding-mistakes/", "/services/dental-coding/"],
  },
  {
    slug: "claim-adjustment-reason-code",
    term: "Claim adjustment reason code (CARC)",
    short:
      "A standard code on a remittance, paired with a group code, that explains why a claim or service line was paid differently from the amount billed.",
    body: `
A claim adjustment reason code (CARC) is a standard code on an [electronic remittance advice](/glossary/electronic-remittance-advice/) that explains why a payer paid a claim or service line differently from what was billed. Each adjustment pairs a group code, which says who is responsible for the amount, with a reason code, which says why. The code list is published by [X12](https://x12.org/codes/claim-adjustment-reason-codes) and updated several times a year.

## Why it matters to a practice

The CARC is the starting point for every denial and underpayment. It tells staff whether an amount should be written off, billed to the patient, corrected and resubmitted, or appealed. Grouping denials by reason code shows which step in the revenue cycle is failing. Some codes are broad, so the [remittance advice remark code](/glossary/remittance-advice-remark-code/) that comes with them often adds the detail needed.

| Group code | Meaning |
| --- | --- |
| CO | Contractual obligation, not billable to the patient |
| PR | Patient responsibility |
| OA | Other adjustment |
| PI | Payer-initiated reduction |

## Example

- **CO-45** means the charge exceeds the contracted fee or fee schedule. It is a normal write-off.
- **PR-1** is the deductible amount, moved to the patient's balance.
- **CO-29** means the time limit for filing has expired.
- **CO-197** means precertification or authorization was absent.

A month of remittances showing many CO-197 adjustments points to the authorization step, not to coding. How to act on each code is covered in [how to appeal a denied claim](/resources/how-to-appeal-denied-claim/) and [denial management](/services/denial-management/).
`,
    related: ["remittance-advice-remark-code", "electronic-remittance-advice", "x12-835-remittance", "denial-rate"],
    links: ["/services/denial-management/", "/resources/how-to-appeal-denied-claim/"],
  },
  {
    slug: "remittance-advice-remark-code",
    term: "Remittance advice remark code (RARC)",
    short:
      "A supplemental code on a remittance that adds detail to an adjustment reason code, such as what information is missing or what the provider should do next.",
    body: `
A remittance advice remark code (RARC) is a code on a remittance that gives more detail about an adjustment than the [claim adjustment reason code](/glossary/claim-adjustment-reason-code/) (CARC) alone. Some RARCs explain what is missing or invalid on a claim. Others are informational alerts, such as a note about appeal rights. RARCs begin with M, MA or N. The list is published by [X12](https://x12.org/codes/remittance-advice-remark-codes) and updated several times a year.

## Why it matters to a practice

Many reason codes are broad. CARC 16, for example, says only that the claim lacks information or has billing errors. The remark codes that come with it say which information, so staff can correct the right field instead of guessing. Reading the CARC and RARC together is the fastest way to decide whether a claim needs a correction, a new claim, an appeal or a patient bill.

RARCs appear on the [X12 835 remittance](/glossary/x12-835-remittance/) at the claim or service-line level, and on paper remittances as printed codes and messages. How a payer uses a particular remark code can vary, so payer policy still matters.

## Example

A claim comes back with CO-16 and remark code MA130. Together they say the claim was unprocessable because information was missing or invalid, that it has no appeal rights, and that a new claim with complete and correct information should be sent. Other remark codes on the same line identify the field to fix. Staff correct it and submit a new claim rather than an appeal, keeping an eye on the timely filing limit.

Working codes like these is part of [denial management](/services/denial-management/), and appeals are covered in [how to appeal a denied claim](/resources/how-to-appeal-denied-claim/).
`,
    related: ["claim-adjustment-reason-code", "x12-835-remittance", "timely-filing-limit"],
    links: ["/services/denial-management/", "/resources/how-to-appeal-denied-claim/"],
  },
  {
    slug: "x12-837-claim",
    term: "X12 837 claim",
    short:
      "The HIPAA standard electronic claim transaction, in professional (837P), institutional (837I) and dental (837D) versions, sent from provider to payer.",
    body: `
The X12 837 is the HIPAA standard electronic transaction for submitting health care claims and encounter information. A practice management or electronic health record (EHR) system builds the 837 file from the claim data, and a [clearinghouse](/glossary/clearinghouse/) usually checks it and routes it to the payer. HIPAA requires version 5010 of the X12 standards for these transactions.

It comes in three versions, each the electronic counterpart of a paper claim form:

| Version | Used for | Paper equivalent |
| --- | --- | --- |
| 837P | Professional services | CMS-1500 |
| 837I | Institutional services | UB-04 |
| 837D | Dental services | ADA dental claim form |

## Why it matters to a practice

Most claims travel as 837 files, so the quality of the data entered at registration and coding decides whether a claim is accepted. After submission, the practice receives acknowledgments: a 999 confirms the file could be read, and a 277CA reports whether each claim was accepted or rejected. A rejected claim never reached adjudication and has to be fixed and sent again.

## Example

At the end of the day, a dental office sends a batch of 40 claims as 837D transactions. The clearinghouse rejects two, one for an invalid subscriber ID and one for a missing tooth number. The other 38 go to the payers, and the 277CA reports confirm they were accepted.

The Centers for Medicare & Medicaid Services explains the standard transactions on its [electronic billing and EDI page](https://www.cms.gov/medicare/billing/electronicbillingeditrans). Submission and follow-up are covered in [claims submission](/services/claims-submission/).
`,
    related: ["clearinghouse", "x12-835-remittance", "claim-scrubbing", "x12-276-277-claim-status"],
    links: ["/services/claims-submission/"],
  },
  {
    slug: "x12-835-remittance",
    term: "X12 835 remittance",
    short:
      "The HIPAA standard electronic transaction for health care claim payment and remittance advice, the file behind every electronic remittance advice (ERA).",
    body: `
The X12 835, the health care claim payment and remittance advice transaction, is the HIPAA standard file a payer sends to explain a payment. It is the file behind an [electronic remittance advice](/glossary/electronic-remittance-advice/) (ERA). One 835 can cover many claims paid by a single check or [electronic funds transfer](/glossary/electronic-funds-transfer/). The standard is developed by [X12](https://x12.org/).

The file is organized in segments. Some of the most useful:

| Segment | What it carries |
| --- | --- |
| BPR | Payment amount, method and date |
| TRN | Trace number that ties the 835 to the deposit |
| CLP | Claim-level payment details |
| SVC | Service-line payment details |
| CAS | Adjustments, with group and reason codes |
| LQ | Remark codes for a service line |

## Why it matters to a practice

Practice management systems read the 835 to post payments automatically. Auto-posting is only as accurate as the system's rules for each adjustment. A CO-45 should become a contractual write-off, a PR-1 should move to the patient balance, and a denial should go to a work queue rather than be written off. The posting rules are worth checking when a practice changes systems or payers start using new codes.

## Example

A practice imports an 835 with a $2,180 payment. The TRN matches a $2,180 deposit in the bank. The system posts 12 claims automatically and routes two denied lines, each with reason code CO-197 for missing authorization, to the denial queue for follow-up.

See [ERA, EFT and payment posting explained](/resources/era-eft-payment-posting-explained/) and [payment posting](/services/payment-posting/).
`,
    related: ["electronic-remittance-advice", "electronic-funds-transfer", "claim-adjustment-reason-code", "remittance-advice-remark-code"],
    links: ["/services/payment-posting/", "/resources/era-eft-payment-posting-explained/"],
  },
  {
    slug: "x12-270-271-eligibility",
    term: "X12 270/271 eligibility inquiry and response",
    short:
      "The HIPAA standard transactions for checking coverage electronically: a 270 asks a payer about a patient's eligibility and benefits, and a 271 answers.",
    body: `
The X12 270 and 271 are the HIPAA standard transactions for electronic eligibility checks. The practice system, usually through a [clearinghouse](/glossary/clearinghouse/), sends a 270 inquiry to the payer with the patient and subscriber details. The payer returns a 271 response showing whether coverage is active and, depending on the payer, plan dates, deductibles, copays, coinsurance and benefits by service type.

## Why it matters to a practice

A 270/271 check can run automatically for every scheduled patient, and it catches the most basic problem: coverage that has ended or changed. CAQH CORE [operating rules](https://www.caqh.org/core) set minimum content for eligibility responses, but the detail returned still varies widely by payer.

Dental is where the gap shows most. A 271 often confirms active coverage but leaves out details that decide whether a procedure is paid: [frequency limitations](/glossary/frequency-limitation/) and service history, waiting periods, the missing tooth clause and the remaining annual maximum. Staff then check the payer portal or call. Information on [coordination of benefits](/glossary/coordination-of-benefits/) in a 271 can also be out of date.

## Example

The night before a hygiene day, the office runs 270 inquiries for 30 patients. Twenty-eight responses show active coverage. Two show coverage that ended last month, so the office contacts those patients for new insurance details before they arrive. For the active patients, staff still check the portal for the dates of the last cleaning and bitewings.

ConvergeFlow's AI agents check eligibility and benefits across payer portals ahead of appointments and keep a capture of what the payer showed, as part of [eligibility verification](/services/eligibility-verification/). See also the [dental insurance verification checklist](/resources/dental-insurance-verification-checklist/).
`,
    related: ["coordination-of-benefits", "frequency-limitation", "clearinghouse"],
    links: ["/services/eligibility-verification/", "/resources/dental-insurance-verification-checklist/", "/dental-insurance-verification-services/"],
  },
  {
    slug: "x12-276-277-claim-status",
    term: "X12 276/277 claim status inquiry and response",
    short:
      "The HIPAA standard transactions for checking claim status electronically: a 276 asks a payer where a claim stands and a 277 answers with status codes.",
    body: `
The X12 276 and 277 are the HIPAA standard transactions for checking the status of a submitted claim. The practice, usually through its [clearinghouse](/glossary/clearinghouse/), sends a 276 inquiry identifying the claim. The payer returns a 277 response with claim status category and status codes that say whether the claim was received, is pending, needs more information, or has been finalized as paid or denied.

A related transaction, the 277CA, is the claim acknowledgment that payers and clearinghouses return after an [X12 837 claim](/glossary/x12-837-claim/) is submitted, reporting whether it was accepted into their system.

## Why it matters to a practice

Claims with no response after the payer's normal processing time are the first to chase in [accounts receivable aging](/glossary/accounts-receivable-aging/). An automated 276/277 check shows which were never received, which are pending for records, and which were paid with a remittance the practice never posted. That is faster than calling about each claim, though complex cases still need a call or a portal check with a reference number.

## Example

A claim is 35 days old with no remittance. A 276 inquiry returns a 277 showing the claim pending, waiting for medical records requested from the provider. Staff find the request in the payer portal, send the records, and note the date and reference so the claim is followed up again in two weeks. Without the check, the request could have gone unanswered past the payer's deadline.

Claim follow-up is part of [claims submission](/services/claims-submission/) and [A/R management](/services/ar-management/).
`,
    related: ["x12-837-claim", "clearinghouse", "accounts-receivable-aging", "timely-filing-limit"],
    links: ["/services/claims-submission/", "/services/ar-management/"],
  },
  {
    slug: "cdt-codes",
    term: "CDT codes (Code on Dental Procedures and Nomenclature)",
    short:
      "The HIPAA standard code set for dental procedures, maintained by the American Dental Association and updated every year, with each code starting with D.",
    body: `
The Code on Dental Procedures and Nomenclature (CDT) is the code set used to report dental procedures on claims and in patient records. It is maintained by the [American Dental Association (ADA)](https://www.ada.org/publications/cdt) and is the HIPAA standard for dental procedure codes. Each code is a D followed by four digits, with a set description. The ADA updates CDT every year, and each new version takes effect on January 1.

Codes are grouped by category of service, including diagnostic, preventive, restorative, endodontics, periodontics, prosthodontics, oral and maxillofacial surgery, orthodontics and adjunctive general services.

## Why it matters to a practice

Dental plans set benefits by CDT code: coverage percentages, [frequency limitations](/glossary/frequency-limitation/), age limits and waiting periods all attach to codes. A code that does not match the chart note, tooth number or surface leads to denials, downcoding or a request for records. Using deleted codes after a new version takes effect causes rejections, so the code set in the practice system needs updating each year.

## Example

| Code | Description |
| --- | --- |
| D0120 | Periodic oral evaluation, established patient |
| D0274 | Bitewings, four radiographic images |
| D1110 | Prophylaxis, adult |
| D2740 | Crown, porcelain/ceramic |

A routine recall visit for an adult might be billed with D0120, D0274 and D1110. Whether the plan pays for D0274 depends on when bitewings were last taken.

Common errors are covered in [CDT coding mistakes](/resources/cdt-coding-mistakes/), how CDT compares with medical code sets in [CPT, ICD-10, HCPCS and CDT explained](/resources/cpt-icd-10-hcpcs-cdt-explained/), and the service in [dental coding](/services/dental-coding/).
`,
    related: ["cpt-codes", "icd-10-cm", "frequency-limitation", "hcpcs-level-ii"],
    links: ["/services/dental-coding/", "/resources/cdt-coding-mistakes/", "/resources/cpt-icd-10-hcpcs-cdt-explained/"],
  },
  {
    slug: "cpt-codes",
    term: "CPT codes (Current Procedural Terminology)",
    short:
      "The five-character codes, maintained by the American Medical Association, that describe medical, surgical and diagnostic services on US claims.",
    body: `
Current Procedural Terminology (CPT) is the code set used to report medical, surgical and diagnostic services. It is maintained by the [American Medical Association (AMA)](https://www.ama-assn.org/practice-management/cpt), whose CPT Editorial Panel reviews changes, and it is the HIPAA standard for physician and other professional services. CPT is also Level I of the Healthcare Common Procedure Coding System (HCPCS).

CPT has three categories:

- **Category I.** Five-digit codes for established services and procedures.
- **Category II.** Optional tracking codes for performance measurement, four digits followed by F.
- **Category III.** Temporary codes for emerging technology, four digits followed by T.

The code set is updated every year, with changes taking effect on January 1.

## Why it matters to a practice

The CPT code on a claim decides what the payer pays, together with any [modifier](/glossary/modifier/), the units, and the [ICD-10-CM](/glossary/icd-10-cm/) diagnosis codes that show why the service was needed. Office visit levels, time-based therapy codes and psychotherapy codes each have their own documentation rules, so code selection takes care.

## Example

| Code | Description |
| --- | --- |
| 99213 | Office or other outpatient visit, established patient, low medical decision-making |
| 90834 | Psychotherapy, 45 minutes with patient |
| 97110 | Therapeutic exercise, each 15 minutes |

A physical therapy visit with 30 minutes of therapeutic exercise would typically be billed as 97110 with two units, subject to the payer's timing rules.

See [CPT, ICD-10, HCPCS and CDT explained](/resources/cpt-icd-10-hcpcs-cdt-explained/) and [medical coding](/services/medical-coding/).
`,
    related: ["icd-10-cm", "hcpcs-level-ii", "modifier", "cdt-codes"],
    links: ["/services/medical-coding/", "/resources/cpt-icd-10-hcpcs-cdt-explained/"],
  },
  {
    slug: "icd-10-cm",
    term: "ICD-10-CM",
    short:
      "The US diagnosis code set, the International Classification of Diseases, 10th Revision, Clinical Modification, used on claims to show why care was given.",
    body: `
The International Classification of Diseases, 10th Revision, Clinical Modification (ICD-10-CM) is the code set used in the United States to report diagnoses, symptoms and reasons for encounters. It is maintained by the [CDC's National Center for Health Statistics](https://www.cdc.gov/nchs/icd/icd-10-cm/index.html), and under HIPAA it is the standard diagnosis code set in all care settings. Codes have three to seven characters and start with a letter. The code set is updated every year, with the new version taking effect on October 1.

ICD-10-CM is separate from ICD-10-PCS, which hospitals use for inpatient procedures. Physician and dental offices report procedures with CPT, HCPCS or CDT codes and diagnoses with ICD-10-CM.

## Why it matters to a practice

On a medical claim, the diagnosis code explains why the procedure was done. If it does not support the service, the payer can deny the claim for lack of medical necessity. Codes must also be complete: a code missing a required character, such as the seventh character many injury codes need, is invalid. Dental offices need ICD-10-CM codes when billing medical plans, and some dental plans ask for diagnosis codes for certain procedures.

## Example

| Code | Description |
| --- | --- |
| E11.9 | Type 2 diabetes mellitus without complications |
| I10 | Essential (primary) hypertension |
| J02.9 | Acute pharyngitis, unspecified |

A follow-up visit to manage blood pressure might be billed with an office visit CPT code and I10 as the diagnosis.

See [CPT, ICD-10, HCPCS and CDT explained](/resources/cpt-icd-10-hcpcs-cdt-explained/) and [medical coding](/services/medical-coding/).
`,
    related: ["cpt-codes", "hcpcs-level-ii", "cdt-codes"],
    links: ["/services/medical-coding/", "/resources/cpt-icd-10-hcpcs-cdt-explained/"],
  },
  {
    slug: "hcpcs-level-ii",
    term: "HCPCS Level II",
    short:
      "The CMS code set for supplies, equipment, drugs and services not in CPT, such as injected drugs and ambulance services, each a letter plus four digits.",
    body: `
The Healthcare Common Procedure Coding System (HCPCS) has two levels. Level I is CPT, maintained by the American Medical Association. Level II, maintained by the [Centers for Medicare & Medicaid Services (CMS)](https://www.cms.gov/medicare/coding-billing/healthcare-common-procedure-system), covers products, supplies and services that CPT does not, such as durable medical equipment, prosthetics, orthotics, ambulance services and drugs given in the office. Each Level II code is one letter followed by four digits, and CMS updates the set quarterly.

Some ranges are known by their letter. J codes cover many injected drugs, E codes cover durable medical equipment, and G codes cover professional services that Medicare defines and CPT does not. The D codes are the American Dental Association's CDT dental codes.

## Why it matters to a practice

Level II codes matter most for Medicare and Medicaid, but commercial payers use many of them too. Drug codes are billed in units based on the dose in the code description, so a wrong unit count is a common reason for underpayment or denial. Level II also includes modifiers, such as RT and LT for the right and left side.

## Example

J1100 is an injection of dexamethasone sodium phosphate, 1 mg. If a patient receives 10 mg, the claim reports J1100 with 10 units, along with the CPT code for giving the injection. Reporting one unit would pay for only 1 mg.

G0438 is the initial Medicare annual wellness visit, a service Medicare defines that has no matching CPT code.

See [CPT, ICD-10, HCPCS and CDT explained](/resources/cpt-icd-10-hcpcs-cdt-explained/) and [medical coding](/services/medical-coding/).
`,
    related: ["cpt-codes", "icd-10-cm", "modifier", "cdt-codes"],
    links: ["/services/medical-coding/", "/resources/cpt-icd-10-hcpcs-cdt-explained/"],
  },
  {
    slug: "modifier",
    term: "Modifier",
    short:
      "A two-character code added to a CPT or HCPCS code to show that a specific circumstance applies to the service without changing the code's definition.",
    body: `
A modifier is a two-character code, made of numbers or letters, added to a CPT or HCPCS procedure code. It tells the payer that a specific circumstance applies, such as a separate service on the same day, a procedure on one side of the body, or the professional component only, without changing what the code means. CPT modifiers are defined by the American Medical Association, and HCPCS Level II modifiers by CMS.

## Why it matters to a practice

Modifiers change how a claim is paid. A missing modifier can cause a denial, for example when an office visit and a minor procedure on the same day trigger a bundling edit. A wrong one can cause an overpayment. Modifiers 25 and 59 in particular draw payer and auditor attention when used to get past edits without documentation to support them. Payers differ on which modifiers they accept and in what order.

Dental claims on the ADA form generally do not use modifiers. Tooth number, surface and area of the mouth carry that detail instead.

| Modifier | Meaning |
| --- | --- |
| 25 | Significant, separately identifiable evaluation and management (E/M) service on the same day as a procedure |
| 59 | Distinct procedural service |
| 26 | Professional component |
| RT, LT | Right side, left side |
| 95 | Synchronous telemedicine service |

## Example

A patient has a visit to manage blood pressure and diabetes, and during it the physician also removes a skin tag. The office visit is billed with modifier 25 because the E/M service is significant and separate from the procedure. The note must document both.

CMS discusses modifier use alongside its [NCCI edits](https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits). Modifiers are reviewed as part of [medical coding](/services/medical-coding/).
`,
    related: ["unbundling", "cpt-codes", "hcpcs-level-ii", "downcoding"],
    links: ["/services/medical-coding/", "/resources/cpt-icd-10-hcpcs-cdt-explained/"],
  },
  {
    slug: "timely-filing-limit",
    term: "Timely filing limit",
    short:
      "The deadline, usually counted from the date of service, by which a payer must receive a claim, after which the claim is usually denied as filed too late.",
    body: `
A timely filing limit is the deadline by which a payer must receive a claim, usually counted from the date of service. Each payer sets its own, and provider contracts can change it. Medicare's limit is 12 months from the date of service. Commercial plans often set limits from 90 days to a year, and Medicaid limits vary by state. Separate deadlines usually apply to corrected claims and to appeals.

## Why it matters to a practice

A claim filed late is denied, often with reason code CO-29, and in-network contracts usually stop the practice from billing the patient for it. The money is simply lost. A common cause is not a slow first submission but a claim that was rejected, or never acknowledged, and then left alone. A rejected claim was never received, so the clock keeps running.

Keep proof of timely filing. A clearinghouse acceptance report or payer acknowledgment dated inside the window can support an appeal of a timely filing denial.

## Example

A visit on March 3 is billed to a commercial plan with a 90-day limit. The claim is rejected for a wrong subscriber ID, and the rejection is missed. On June 15 a follow-up call finds no claim on file, and the June 1 deadline has passed. Had the rejection been worked within a few days, the claim could have been corrected and sent in time.

Watching rejections and older balances is part of [claims submission](/services/claims-submission/) and [A/R management](/services/ar-management/). See also [accounts receivable aging](/glossary/accounts-receivable-aging/).
`,
    related: ["claim-adjustment-reason-code", "accounts-receivable-aging", "x12-276-277-claim-status", "clearinghouse"],
    links: ["/services/claims-submission/", "/services/ar-management/"],
  },
  {
    slug: "contractual-adjustment",
    term: "Contractual adjustment",
    short:
      "The write-off of the difference between a practice's full fee and the allowed amount in its contract with a payer, which cannot be billed to the patient.",
    body: `
A contractual adjustment is the amount a practice writes off because of its contract with a payer: the difference between the practice's full fee and the [allowed amount](/glossary/allowed-amount/) the payer has agreed to. In-network providers accept the allowed amount as payment in full for covered services, so the difference cannot be billed to the patient. On an electronic remittance it usually appears with group code CO and reason code 45.

## Why it matters to a practice

Contractual adjustments are expected under the contract. Other write-offs are not. Denials, timely filing misses, small balances and courtesy discounts should be posted with their own adjustment types, not lumped in with contractual adjustments. When they are mixed, reports hide real losses and the [net collection rate](/glossary/net-collection-rate/) looks better than it is.

Contractual adjustments are also a check on payment accuracy. If an adjustment is larger than the fee schedule says it should be, the payer may have underpaid.

## Example

| Item | Amount |
| --- | --- |
| Practice fee | $200 |
| Allowed amount | $140 |
| Contractual adjustment | $60 |
| Plan paid | $112 |
| Patient coinsurance | $28 |

The $60 is written off, and the $28 is billed to the patient. If the claim had instead been denied for missing information, posting the full $200 as a contractual adjustment would hide a claim that should be corrected and resubmitted.

See [ERA, EFT and payment posting explained](/resources/era-eft-payment-posting-explained/) and [payment posting](/services/payment-posting/).
`,
    related: ["allowed-amount", "net-collection-rate", "claim-adjustment-reason-code"],
    links: ["/services/payment-posting/", "/resources/era-eft-payment-posting-explained/"],
  },
  {
    slug: "allowed-amount",
    term: "Allowed amount",
    short:
      "The most a health or dental plan recognizes for a covered service, equal to the plan's payment plus the patient's share and set by contract or fee schedule.",
    body: `
The allowed amount is the maximum a plan recognizes for a covered service. It is the total of what the plan pays and what the patient owes as cost sharing. For an in-network provider it comes from the payer's contracted fee schedule. For out-of-network care, the plan sets it by its own method, often called usual, customary and reasonable (UCR). Dental plans may call it the maximum plan allowance or maximum allowable charge.

## Why it matters to a practice

Patient estimates, payment posting and underpayment checks all depend on the allowed amount. In network, anything charged above it is a [contractual adjustment](/glossary/contractual-adjustment/). Out of network, the patient may owe the difference between the charge and what the plan pays, subject to the plan, state law and, for certain medical services, the federal [No Surprises Act](https://www.cms.gov/nosurprises).

Comparing the allowed amount on each remittance with the contracted fee schedule is how underpayments are found. Payers update fee schedules, and errors happen.

## Example

A crown is billed at $1,200. The in-network allowed amount is $850, and the plan covers crowns at 50%.

- Plan pays: $425
- Patient pays: $425
- Contractual adjustment: $350

If the patient has already used most of the [annual maximum](/glossary/annual-maximum/), the plan pays less and the patient's share of the $850 rises.

Knowing the allowed amount before the visit is part of [eligibility verification](/services/eligibility-verification/), and checking it afterward is part of [payment posting](/services/payment-posting/).
`,
    related: ["contractual-adjustment", "patient-responsibility", "explanation-of-benefits", "annual-maximum"],
    links: ["/services/payment-posting/", "/services/eligibility-verification/"],
  },
  {
    slug: "patient-responsibility",
    term: "Patient responsibility",
    short:
      "The part of a medical or dental bill the patient owes after insurance: deductible, copay, coinsurance, non-covered services and amounts over plan limits.",
    body: `
Patient responsibility is the portion of a bill the patient owes rather than the plan. It usually includes the deductible, copayment and coinsurance on covered services, plus services the plan does not cover and, on dental plans, amounts over the [annual maximum](/glossary/annual-maximum/). On an electronic remittance these amounts carry group code PR, for example PR-1 for the deductible, PR-2 for coinsurance and PR-3 for a copayment.

## Why it matters to a practice

Patient balances are easier to collect at the visit than weeks after it. An accurate estimate at check-in, built from verified benefits and the [allowed amount](/glossary/allowed-amount/), lets the practice collect the patient's share up front and avoid surprise statements. If the estimate is wrong, the practice either sends a bill later or owes a refund. For uninsured or self-pay patients, federal good faith estimate rules may also apply to scheduled services.

When a patient has two plans, the patient responsibility on the primary [explanation of benefits](/glossary/explanation-of-benefits/) is not final until the secondary plan has processed the claim.

## Example

A visit has an allowed amount of $180. The patient has $50 of the deductible left and 20% coinsurance.

- Deductible: $50
- Coinsurance: 20% of the remaining $130, or $26
- Patient responsibility: $76
- Plan pays: $104

Collecting $76 at the visit closes the account once the claim pays as expected.

Verified benefits make estimates reliable. See [eligibility verification](/services/eligibility-verification/) and [patient registration](/services/patient-registration/).
`,
    related: ["allowed-amount", "coordination-of-benefits", "annual-maximum", "explanation-of-benefits"],
    links: ["/services/eligibility-verification/", "/services/patient-registration/"],
  },
  {
    slug: "clearinghouse",
    term: "Clearinghouse",
    short:
      "A company that receives claims from a practice's system, checks and formats them, routes them to payers, and returns rejections, reports and remittances.",
    body: `
A clearinghouse is the intermediary between a practice's billing system and the payers it bills. It receives claims, usually as [X12 837](/glossary/x12-837-claim/) files, checks them against format rules and payer-specific edits, sends them on to each payer, and returns acknowledgments and rejections. Most clearinghouses also deliver electronic remittances and handle eligibility and claim status transactions. Under HIPAA, a health care clearinghouse is a covered entity, and it often also acts as a business associate of the practices it serves.

## Why it matters to a practice

One connection to a clearinghouse replaces separate connections to many payers. Its front-end edits are also a first round of [claim scrubbing](/glossary/claim-scrubbing/): a claim with an invalid member ID or payer ID is stopped before the payer sees it.

The catch is that rejections must be worked. A rejected claim was never received by the payer, and it stays rejected until someone fixes it and sends it again, while the [timely filing limit](/glossary/timely-filing-limit/) keeps running. Clearinghouse reports should be checked every business day.

## Example

A practice sends 120 claims in the morning. By the afternoon, the clearinghouse report shows 116 accepted and four rejected: two sent to a payer ID the plan no longer uses, one missing the referring provider and one with a subscriber date of birth that does not match the payer's records. Staff correct and resend all four the same day.

Sending claims through a clearinghouse and working its reports are covered in [claims submission](/services/claims-submission/).
`,
    related: ["x12-837-claim", "claim-scrubbing", "clean-claim-rate", "timely-filing-limit"],
    links: ["/services/claims-submission/"],
  },
  {
    slug: "claim-scrubbing",
    term: "Claim scrubbing",
    short:
      "Checking a claim for errors before it is submitted, against coding rules, payer requirements and patient data, so problems are fixed before the payer sees them.",
    body: `
Claim scrubbing is the review of a claim for errors before it is submitted. Software in the practice system or clearinghouse runs the claim through a set of edits, and staff fix whatever is flagged. The goal is a claim the payer can accept and pay on the first pass.

Typical checks include:

- Required fields, such as patient, subscriber, payer and provider identifiers
- Code validity: current CDT, CPT, HCPCS and ICD-10-CM codes with every required character
- Code pairs and modifiers, including the CMS NCCI edits for Medicare
- Consistency between diagnosis and procedure, and age and sex edits
- Payer-specific rules, such as attachments, tooth numbers or authorization numbers

## Why it matters to a practice

Fixing an error before submission takes minutes. Fixing it after a rejection or denial takes another submission, another wait and sometimes an appeal. Scrubbing is the main lever on the [clean claim rate](/glossary/clean-claim-rate/).

Scrubbing has limits. It cannot tell whether coverage is active, whether a service is within a plan's frequency limits, or whether the chart supports the code. Those depend on verification and documentation done earlier.

## Example

Before a batch goes out, the scrubber flags a medical claim with an ankle sprain diagnosis code missing its seventh character, and a dental claim for a crown with no tooth number. Both are corrected in a few minutes. Without the check, the first would have been rejected and the second rejected or denied.

Errors that scrubbing can catch are covered in [dental claim denial reasons](/resources/dental-claim-denial-reasons/), and the process in [claims submission](/services/claims-submission/).
`,
    related: ["clean-claim-rate", "clearinghouse", "unbundling", "first-pass-resolution-rate"],
    links: ["/services/claims-submission/", "/resources/dental-claim-denial-reasons/"],
  },
  {
    slug: "credentialing",
    term: "Credentialing",
    short:
      "The process a health or dental plan uses to verify a provider's license, training, work history and insurance before admitting the provider to its network.",
    body: `
Credentialing is the process a health or dental plan uses to verify a provider's qualifications before admitting them to its network. The plan checks items such as professional licenses, education and training, board certification, malpractice insurance and claims history, work history, Drug Enforcement Administration (DEA) registration where relevant, and any sanctions or exclusions. Providers are recredentialed on a regular cycle, commonly every three years.

Credentialing is often paired with payer enrollment, the step that links the provider to the practice's contract and billing details so claims can be paid. For Medicare, providers enroll through the CMS [provider enrollment](https://www.cms.gov/medicare/enrollment-renewal/providers-suppliers) process.

## Why it matters to a practice

A provider who is not credentialed and enrolled with a plan may have claims denied or processed as out of network, even when the practice itself is in network. Credentialing can take months, so a new provider's start date and the plans they can see patients under should be planned together. Many commercial plans draw on the provider's [CAQH ProView](/glossary/caqh-proview/) profile, which must be kept current.

Details differ by payer. Some plans pay claims back to a retroactive effective date, while others pay only from the approval date.

## Example

A dental group hires an associate dentist who starts in June. Applications to the group's plans go out in March. By the start date, four plans have approved the associate and one is still pending. The front desk schedules that plan's patients with another dentist until approval arrives, so their claims are not denied.

For multi-location groups, provider credentialing is one of the items covered in [revenue cycle management for DSOs and multi-location groups](/resources/rcm-for-dsos-multi-location-groups/).
`,
    related: ["caqh-proview", "npi", "denial-rate"],
    links: ["/resources/rcm-for-dsos-multi-location-groups/", "/services/denial-management/"],
  },
  {
    slug: "caqh-proview",
    term: "CAQH ProView",
    short:
      "An online platform where providers enter their professional data once and authorize health plans to use it for credentialing and provider directories.",
    body: `
CAQH ProView is an online service run by CAQH, a nonprofit alliance of health plans and trade associations, where providers enter and maintain their professional and practice information in a single profile. Participating health plans, with the provider's authorization, draw on that profile for [credentialing](/glossary/credentialing/), recredentialing and provider directories, instead of each plan collecting the same data on its own forms. See [CAQH ProView](https://www.caqh.org/solutions/caqh-proview) for details.

The profile holds items such as licenses, education, work history, malpractice coverage, practice locations and the provider's [National Provider Identifier (NPI)](/glossary/npi/). Providers must re-attest that the information is accurate every 120 days and upload renewed documents as old ones expire.

## Why it matters to a practice

A lapsed attestation or an expired document can stall a credentialing application or a recredentialing cycle. If recredentialing is not completed, the provider can be dropped from a plan's network and claims can be denied. An out-of-date practice address can also leave the provider listed at the wrong location in plan directories, sending patients to the wrong office.

## Example

A physician's malpractice certificate renews in January, but the new certificate is not uploaded. Two months later, a plan starts recredentialing and finds an expired document. The file is held until the practice uploads the new certificate and re-attests. A shared calendar of attestation and expiration dates for every provider avoids the delay.

Keeping provider data consistent across offices is one of the topics in [revenue cycle management for DSOs and multi-location groups](/resources/rcm-for-dsos-multi-location-groups/).
`,
    related: ["credentialing", "npi"],
    links: ["/resources/rcm-for-dsos-multi-location-groups/"],
  },
  {
    slug: "npi",
    term: "National Provider Identifier (NPI)",
    short:
      "The unique 10-digit number HIPAA requires to identify health care providers, issued through NPPES to individuals (Type 1) and organizations (Type 2).",
    body: `
The National Provider Identifier (NPI) is a unique 10-digit number that identifies a health care provider in HIPAA standard transactions, including claims, eligibility checks and remittances. It is issued free through the [National Plan and Provider Enumeration System (NPPES)](https://nppes.cms.hhs.gov/) and does not change when a provider moves or changes employers. The number carries no information about the provider, and its last digit is a check digit.

There are two types:

- **Type 1.** Individual providers, such as a dentist, physician or therapist.
- **Type 2.** Organizations, such as a group practice, clinic or incorporated practice.

## Why it matters to a practice

Claims report a billing provider, usually the practice's Type 2 NPI, and a rendering provider, the Type 1 NPI of the person who did the work. A wrong or missing NPI, or one that the payer has not linked to the right taxonomy, address or tax ID, causes rejections and denials. Providers are required to update their NPPES record within 30 days of a change, such as a new practice address.

## Example

A group dental practice bills under its Type 2 NPI. A new associate's first claims are rejected because the associate's Type 1 NPI was entered as the billing provider instead of the group's. Once the fields are corrected, the claims are accepted. One payer still denies them until the associate is enrolled under the group, which is a [credentialing](/glossary/credentialing/) issue, not a data-entry one.

Provider identifiers are checked before claims go out as part of [claims submission](/services/claims-submission/).
`,
    related: ["credentialing", "caqh-proview", "x12-837-claim"],
    links: ["/services/claims-submission/"],
  },
  {
    slug: "business-associate-agreement",
    term: "Business associate agreement (BAA)",
    short:
      "The contract HIPAA requires between a covered entity, such as a practice, and a vendor that creates, receives or handles protected health information for it.",
    body: `
A business associate agreement (BAA) is the contract HIPAA requires between a covered entity, such as a medical or dental practice, and a business associate: a person or company that creates, receives, maintains or transmits protected health information (PHI) on the practice's behalf. Billing companies, revenue cycle services, IT and cloud vendors, and many software providers are business associates.

Under [HHS guidance on business associates](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/index.html), the agreement must, among other things:

- Limit how the business associate may use and disclose PHI
- Require safeguards for electronic PHI under the HIPAA Security Rule
- Require reporting of breaches and other improper uses or disclosures
- Pass the same obligations to any subcontractor that handles the PHI
- Require PHI to be returned or destroyed when the agreement ends, where feasible

## Why it matters to a practice

Sharing PHI with a vendor without a BAA in place is a HIPAA compliance failure for the practice, even if nothing goes wrong. The BAA also sets expectations about access, breach notice and what happens to the data at the end. Practices should sign it before any patient data is shared and keep it with the vendor contract.

## Example

A practice hires an outside service to work its insurance claims. Before giving portal access or sending a patient list, the practice signs a BAA with the service. ConvergeFlow works as the practice's HIPAA business associate and signs a BAA before any patient data is shared, as described on its [security page](/technology/security/).
`,
    related: ["clearinghouse", "npi"],
    links: ["/technology/security/"],
  },
  {
    slug: "missing-tooth-clause",
    term: "Missing tooth clause",
    short:
      "A dental plan provision that excludes coverage for replacing a tooth that was missing or extracted before the patient's coverage under that plan began.",
    body: `
A missing tooth clause is a dental plan provision that excludes benefits for replacing a tooth that was already missing, or was extracted, before the patient's coverage under that plan began. On many plans it applies to the usual ways of replacing teeth: fixed bridges, implants and removable partial or complete dentures. The patient can still have the treatment. The plan simply does not pay for it.

Not every plan has one. Some plans drop the clause after a period of continuous coverage, some apply it only to certain replacements, and some may waive it with proof of prior coverage. The wording differs by plan, so the plan's own language decides.

## Why it matters to a practice

Tooth replacement is expensive, and a denial after delivery puts the whole fee on the patient and strains the relationship. Asking about the clause during verification, and confirming the extraction date in the chart, lets the office give an accurate estimate. A [predetermination](/glossary/predetermination/) can confirm how the plan will treat the case before the patient commits.

## Example

A patient lost a lower molar three years ago and joined a new employer's dental plan in January. In May, the dentist plans an implant and crown. The plan has a missing tooth clause, so it will not pay to replace a tooth lost before the January effective date. The office learns this during verification and gives the patient a self-pay estimate and options before treatment starts.

The ADA publishes [dental insurance resources](https://www.ada.org/resources/practice/dental-insurance) on how dental benefit plans work. The clause is on the [dental insurance verification checklist](/resources/dental-insurance-verification-checklist/), and checking it is part of [dental insurance verification services](/dental-insurance-verification-services/).
`,
    related: ["waiting-period", "predetermination", "annual-maximum"],
    links: ["/dental-insurance-verification-services/", "/resources/dental-insurance-verification-checklist/"],
  },
  {
    slug: "frequency-limitation",
    term: "Frequency limitation",
    short:
      "A plan rule that limits how often a service is covered, such as two dental cleanings a year or one set of bitewing X-rays every 12 months.",
    body: `
A frequency limitation is a plan rule that limits how often a service is covered. Dental plans use them widely. On many plans, routine exams and cleanings are covered twice a year, bitewing radiographs once a year, a full-mouth series once every three to five years, and a crown on the same tooth once every five to seven years. Medical plans have frequency limits too, for services such as screenings and preventive visits.

The wording matters as much as the number:

- **Twice per calendar or benefit year.** The two visits can fall any time in that year.
- **Once every six months.** The second visit must be at least six months after the first, sometimes counted to the day.
- **Shared limits.** Some plans count different codes, such as a periodic and a comprehensive exam, against the same limit.

## Why it matters to a practice

A service performed before the plan's frequency allows is denied, and the patient usually owes the full fee. Visits at another office count too, so the practice needs the service history from the payer, not just its own records. Electronic eligibility responses often leave this history out.

## Example

A new patient had a cleaning at another office on February 10. Her plan allows one cleaning every six months, and her first visit is booked for July 15. Verification shows the earlier cleaning, so the office moves the cleaning to after August 10, or tells the patient in advance that it will not be covered.

Frequency checks are part of the [dental insurance verification checklist](/resources/dental-insurance-verification-checklist/), the [verification checklist tool](/tools/verification-checklist/) and [dental insurance verification services](/dental-insurance-verification-services/).
`,
    related: ["waiting-period", "annual-maximum", "x12-270-271-eligibility", "cdt-codes"],
    links: ["/dental-insurance-verification-services/", "/resources/dental-insurance-verification-checklist/", "/tools/verification-checklist/"],
  },
  {
    slug: "waiting-period",
    term: "Waiting period",
    short:
      "The time after a dental plan's coverage starts before certain services are covered, often longer for major work such as crowns than for basic care.",
    body: `
A waiting period is the time a patient must be covered by a plan before certain services are eligible for benefits. On many dental plans, preventive care is covered right away, while basic services such as fillings, and major services such as crowns, bridges and dentures, are covered only after a set period. A plan might, for example, cover basic services after six months and major services after 12 months, but the lengths vary by plan.

Waiting periods are often more common on individual dental plans than on employer group plans, and some plans waive them when the patient can show prior continuous coverage. Orthodontic benefits, where a plan offers them, can have their own waiting period.

## Why it matters to a practice

A claim for a service still inside its waiting period is denied, and the patient owes the fee. New patients on new plans carry the most risk, because the plan's effective date may be recent. Verification should record the coverage start date and the waiting period for each category of service, not only whether the plan is active.

## Example

A patient's individual dental plan started on March 1, with a 12-month waiting period for major services. In September, the dentist recommends a crown. Verification shows the crown would not be covered until March 1 of the next year. With the dentist's advice, the patient decides whether to go ahead now and pay, or to wait, and the office records the decision.

Related plan limits include the [missing tooth clause](/glossary/missing-tooth-clause/) and the [annual maximum](/glossary/annual-maximum/). Waiting periods are on the [dental insurance verification checklist](/resources/dental-insurance-verification-checklist/) and checked in [dental insurance verification services](/dental-insurance-verification-services/).
`,
    related: ["missing-tooth-clause", "annual-maximum", "frequency-limitation"],
    links: ["/dental-insurance-verification-services/", "/resources/dental-insurance-verification-checklist/"],
  },
  {
    slug: "annual-maximum",
    term: "Annual maximum",
    short:
      "The most a dental plan will pay toward a patient's care in one benefit year, after which the patient pays for further treatment until the limit resets.",
    body: `
The annual maximum is the most a dental plan will pay for a patient's care in a benefit year. Once the plan has paid that amount, the patient pays the full cost of further treatment until the maximum resets. The benefit year may be the calendar year or a plan year that starts in another month. Annual maximums of $1,000 to $2,000 are commonly cited as typical, though the amount varies by plan.

On many plans, the rules around it differ:

- Preventive services may or may not count toward the maximum.
- Orthodontic benefits usually have a separate lifetime maximum.
- Unused amounts usually do not carry over, though some plans offer a rollover feature.

Medical plans that follow the Affordable Care Act generally cannot set annual dollar limits on essential health benefits, so the term is mainly a dental one.

## Why it matters to a practice

Treatment estimates depend on the remaining maximum, not the total. Claims from other offices and earlier visits reduce it, and it changes as claims are processed. Staging large treatment across two benefit years can make better use of the plan, a choice the patient makes once they understand the numbers.

## Example

A patient's plan has a $1,500 annual maximum, and $1,100 has been used this year. A crown would normally bring a $600 payment from the plan. With only $400 left, the plan pays $400, and the patient owes an extra $200 on top of the usual coinsurance.

Checking the remaining maximum before treatment is part of [dental insurance verification services](/dental-insurance-verification-services/) and [eligibility verification](/services/eligibility-verification/).
`,
    related: ["patient-responsibility", "predetermination", "waiting-period", "frequency-limitation"],
    links: ["/dental-insurance-verification-services/", "/services/eligibility-verification/"],
  },
  {
    slug: "accounts-receivable-aging",
    term: "Accounts receivable aging (A/R aging)",
    short:
      "A report that groups a practice's unpaid balances by age, usually in 30-day buckets, to show how long money has been owed and by which payers or patients.",
    body: `
Accounts receivable (A/R) aging is a report that sorts unpaid balances by how long they have been outstanding, usually in 30-day buckets: 0 to 30, 31 to 60, 61 to 90, 91 to 120 and over 120 days. It is normally split between insurance and patient balances and broken down by payer, so the practice can see who owes what and for how long.

Systems age balances differently. Some count from the date of service, others from the date the claim was submitted or the last statement was sent. Know which one a report uses before comparing it with a benchmark or another location.

## Why it matters to a practice

The older a balance gets, the harder it is to collect. Insurance claims approach timely filing and appeal deadlines, and patient balances lose priority to newer bills. A commonly cited target is to keep A/R over 90 days under 15 to 20% of the total. Aging shows where follow-up is falling behind, which [days in accounts receivable](/glossary/days-in-accounts-receivable/) alone cannot.

## Example

| Age | Insurance | Patient |
| --- | --- | --- |
| 0 to 30 days | $62,000 | $8,000 |
| 31 to 60 days | $18,000 | $5,000 |
| 61 to 90 days | $9,000 | $3,000 |
| Over 90 days | $15,000 | $6,000 |

Total A/R is $126,000, and $21,000 of it, about 17%, is over 90 days. If most of the insurance amount over 90 days sits with one payer, the next step is a claim status check on that payer's oldest claims.

See [revenue cycle KPIs](/resources/revenue-cycle-kpis/), the [days in A/R calculator](/tools/days-in-ar-calculator/) and [A/R management](/services/ar-management/).
`,
    related: ["days-in-accounts-receivable", "timely-filing-limit", "x12-276-277-claim-status"],
    links: ["/services/ar-management/", "/resources/revenue-cycle-kpis/", "/tools/days-in-ar-calculator/"],
  },
];
