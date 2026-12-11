import type { GuidePage } from "./types";

const page: GuidePage = {
  route: "/dental-billing-services/orthodontics/",
  label: "Orthodontic billing",
  kind: "service",
  parent: "/dental-billing-services/",
  seo: {
    title: "Orthodontic Billing for Dental Practices | ConvergeFlow",
    description:
      "Orthodontic billing for dental practices: limited vs comprehensive codes, banding dates, lifetime maximums, installment claims and mid-treatment plan changes.",
  },
  hero: {
    eyebrow: "Dental billing · Orthodontics",
    title: "Orthodontic billing",
    accent: "that follows the whole case.",
    lead: "Orthodontic billing for US orthodontic and general dental practices: treatment codes, banding dates, lifetime maximums and installment claims tracked from the first payment to the last.",
  },
  service: { name: "Orthodontic billing", serviceType: "Dental billing for orthodontics" },
  related: ["/dental-billing-services/", "/services/dental-coding/", "/dental-insurance-verification-services/", "/services/ar-management/"],
  updated: "2026-12-11",
  body: `
**Quick answer:** Orthodontic billing follows the case, not the visit. The practice reports the treatment code with the banding date, total fee and months of treatment. Many plans then pay an initial amount followed by periodic installments, and payments stop when the lifetime maximum is used or coverage ends. Accurate dates, contracts and eligibility checks keep installments arriving.

## How are orthodontic treatment codes chosen?

Current Dental Terminology (CDT) codes orthodontic treatment by scope, limited or comprehensive, and by the stage of the patient's dentition rather than by age. Limited treatment has a narrow objective and does not involve the entire dentition. Comprehensive treatment addresses the whole dentition. CDT is maintained by the American Dental Association (ADA) and updated every January 1, so code from the edition in effect for the date of service ([ADA, CDT code set](https://www.ada.org/publications/cdt)).

| Code | What it reports | Billing notes |
| --- | --- | --- |
| D8010 | Limited orthodontic treatment of the primary dentition | Primary teeth only |
| D8020 | Limited orthodontic treatment of the transitional dentition | Primary teeth shedding, permanent teeth erupting |
| D8030 | Limited orthodontic treatment of the adolescent dentition | After primary teeth are lost, before growth ends |
| D8040 | Limited orthodontic treatment of the adult dentition | After growth affecting treatment has ended |
| D8070 | Comprehensive orthodontic treatment of the transitional dentition | Can apply to Phase I of a two-phase case |
| D8080 | Comprehensive orthodontic treatment of the adolescent dentition | Full treatment in a growing patient |
| D8090 | Comprehensive orthodontic treatment of the adult dentition | Many plans exclude adults; check the age limit |
| D8660 | Pre-orthodontic treatment examination to monitor growth and development | Plans differ on whether it is covered |
| D8670 | Periodic orthodontic treatment visit | Some payers need it to release installments |
| D8680 | Orthodontic retention (removal of appliances, construction and placement of retainers) | Some plans include it in the case fee |

### Two-phase treatment

A Phase I case in the transitional dentition and a Phase II case in the adolescent dentition are billed separately, each with its own code. Both phases usually draw on the same lifetime maximum, so Phase I can leave little for Phase II. Tell families that before the first contract is signed.

## How do lifetime maximums and age limits work?

- **Lifetime maximum.** Many plans set a separate orthodontic lifetime maximum, apart from the [annual maximum](/glossary/annual-maximum/). Once it is used it does not reset each benefit year.
- **Age limits.** Many plans cover orthodontics only for dependents under a set age. Some test the age on the banding date; others stop installments when the patient ages out mid-treatment.
- **Waiting periods.** Some plans apply an orthodontic [waiting period](/glossary/waiting-period/) from the coverage start date.
- **Treatment in progress.** Some plans exclude treatment that began before the patient's coverage started.

Each of these should be confirmed, with the payer reference and date, before the contract is signed. Our [dental insurance verification services](/dental-insurance-verification-services/) cover how those checks are recorded.

## How do plans pay over the course of treatment?

The claim for the treatment code tells the plan when treatment started and how long it should run. The ADA Dental Claim Form asks whether treatment is for orthodontics, the date the appliance was placed and the months of treatment ([ADA, dental claim form](https://www.ada.org/publications/cdt/ada-dental-claim-form)). Plans set their own schedules, but a common pattern is:

1. An initial payment after the banding date, often a share of the plan's total orthodontic benefit.
2. The rest divided into monthly or quarterly installments across the reported months of treatment.
3. Payments end when the benefit is paid out, treatment ends or coverage ends.

| Item | Illustrative example |
| --- | --- |
| Case fee | $6,000 |
| Plan coverage | 50% up to a $1,500 lifetime maximum |
| Plan's total benefit | $1,500, because 50% of the fee exceeds the maximum |
| Initial payment | $375 after banding |
| Installments | $1,125 spread across 24 months |

These numbers are illustrative only. Every plan sets its own percentages, maximums and schedule. Some payers pay installments automatically from the original claim; others need a periodic claim each month or quarter before they release the next payment.

## What happens when the contract or the insurance changes?

### Contract changes

Treatment runs longer, the fee changes, or a phase is added. Tell the payer the way it asks, usually with a revised claim or a letter giving the new fee and months of treatment. Otherwise installments keep following the original schedule and the balance drifts out of step with the ledger.

When a patient transfers in from another orthodontist, find out how much of the lifetime maximum the previous office already received. The plan pays only what remains, against the months of treatment left.

### Insurance changes mid-treatment

When coverage ends, installments from that plan usually stop. A new plan may exclude treatment in progress, or may pay a prorated share for the months that remain. Recheck eligibility before each installment claim, not only at banding.

### Coordination of benefits

When a patient has two plans with orthodontic coverage, each plan applies its own lifetime maximum, and the secondary pays under its [coordination of benefits](/glossary/coordination-of-benefits/) rules, often on its own installment schedule. For children covered by both parents, many plans use the birthday rule: the plan of the parent whose birthday falls earlier in the calendar year is primary. A custody order can change that order.

## How should installment claims be tracked?

Missed installments rarely produce a denial. They simply never arrive, so nobody notices unless someone is looking.

- Keep one record per case: banding date, case fee, months of treatment, plan benefit, paid to date and lifetime maximum remaining.
- Note which payers pay automatically and which need a claim each period.
- Post each installment against the case through [payment posting and reconciliation](/services/payment-posting/), not as a general credit.
- Work any late installment as aging A/R, the same way as an unpaid claim, through [A/R follow-up](/services/ar-management/).
- Close the case properly: final installment, retention and the debond date, with the payer told if treatment ended early.

If you are not sure how many installments are outstanding across your active cases, a [free revenue cycle assessment](/assessment/) starts with how your orthodontic billing works today.

## Frequently asked questions

**Does orthodontic coverage use the annual maximum?**
Usually not. Many plans set a separate lifetime orthodontic maximum, but plan designs vary, so confirm how this plan applies it.

**Which date matters most on an orthodontic claim?**
The date the appliance was placed. Plans use it to start the payment schedule, check eligibility and apply age limits.

**What happens if the patient loses coverage mid-treatment?**
Installments from that plan usually stop when coverage ends. The remaining balance moves to the patient, or to a new plan if it covers treatment already in progress.

**Should we bill D8670 for every adjustment visit?**
It depends on the payer. Some need a periodic visit claim to release each installment; others pay automatically from the original claim.

**How are two-phase cases billed?**
Each phase is billed with the code for its scope and dentition. Both phases usually draw on the same lifetime maximum, so check what remains before Phase II begins.
`,
  cta: {
    title: "Find the installments",
    accent: "nobody is chasing.",
    body: "We'll look at how your orthodontic cases are billed and tracked today, from the banding claim to the final installment.",
    actions: [
      { label: "Get a free assessment", href: "/assessment/" },
      { label: "Request a Demo", href: "/demo/" },
    ],
  },
};

export default page;
