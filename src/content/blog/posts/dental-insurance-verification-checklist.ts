/* Post body from the ConvergeFlow blog pack (Markdown, without its H1 and publishing table). */
const body = `
**Quick answer:** Dental insurance verification confirms a patient's active coverage and benefit details with the payer before treatment. A complete check covers ten items: eligibility, effective dates, plan type and network, annual maximum, deductible, coverage percentages, frequency limits, waiting periods, plan clauses, and coordination of benefits. It should be finished at least two business days before the appointment.

## Why does dental insurance verification matter?

Most front-end claim denials start with information that was wrong or missing on the day of the visit. When coverage is verified in advance, the practice can quote an accurate patient portion, collect at the time of service, and send a claim that is paid the first time.

Skipping verification moves the problem downstream. The claim is denied weeks later, the patient receives a surprise bill, and staff spend time on phone calls that a ten-minute check would have avoided.

It also shapes the patient conversation: an accurate estimate lets the patient plan, while an unexpected balance weeks later invites a dispute. Whether the work is done by the front desk or through [dental insurance verification services](/dental-insurance-verification-services/), the goal is an estimate the patient can trust and a claim that matches the plan.

## What should a dental verification include?

| # | Item to check | Why it matters |
| --- | --- | --- |
| 1 | Eligibility status | Confirms the policy is active on the date of service |
| 2 | Effective and termination dates | Catches new plans and lapsed coverage |
| 3 | Plan type and network status | PPO, HMO or indemnity changes what the practice can charge |
| 4 | Annual maximum, used and remaining | Sets the ceiling on what the plan will pay this year |
| 5 | Deductible, individual and family, met and remaining | Affects the patient portion on basic and major work |
| 6 | Coverage percentages by category | Preventive, basic, major and orthodontic are paid at different rates |
| 7 | Frequency limits | Exams, cleanings, bitewings and full-mouth X-rays have yearly or multi-year limits |
| 8 | Waiting periods | New plans often delay coverage for basic or major services |
| 9 | Plan clauses | Missing tooth clause, replacement rules for crowns and dentures, and downgrades such as composite to amalgam |
| 10 | Coordination of benefits | Identifies the primary and secondary plan when a patient has two |

Record the date, the payer reference number, and who performed the check. This is the proof the practice needs if a payer later disputes the benefit. You can work through the same ten items with our [dental verification checklist tool](/tools/verification-checklist/).

## How do you check each item?

### Eligibility, dates and plan type

Start with the identifiers. Confirm the subscriber's name, date of birth and member ID, the patient's relationship to the subscriber, and the group number. Many eligibility problems come from a misspelled dependent name or an old member ID after an employer changes carriers.

Then confirm the plan type. A preferred provider organization (PPO) plan pays from the practice's contracted fee schedule when the practice is in network. A dental health maintenance organization (DHMO) plan usually requires the patient to be assigned to a specific office and pays through a schedule of copayments. An indemnity plan pays a share of the practice's fee, often capped at a usual and customary amount. Confirm network status for the treating dentist as well as the practice.

Electronic checks use the [X12 270/271 eligibility transaction](/glossary/x12-270-271-eligibility/) and are quick for confirming active coverage. For dental plans, the response often leaves out service history, frequencies and clauses, so those usually come from the payer portal or a phone call.

### Maximums, deductibles and coverage percentages

Record the [annual maximum](/glossary/annual-maximum/), the amount used and the amount remaining, and whether the plan runs on a calendar year or a different benefit year. Record the deductible for the individual and the family, and which categories it applies to; many plans waive it for preventive care. Then record the percentage the plan pays for preventive, basic, major and orthodontic services, and any orthodontic lifetime maximum.

A worked example, with illustrative figures, shows why the remaining maximum matters. A patient needs a crown with an [allowed amount](/glossary/allowed-amount/) of $1,000. The plan pays major services at 50%, the $50 deductible has not been met, and $400 of the annual maximum remains.

- The deductible comes off first: $1,000 minus $50 leaves $950.
- The plan's share would be 50% of $950, which is $475.
- The remaining maximum caps the payment at $400.
- The patient's portion is $1,000 minus $400, which is $600.

An estimate that ignored the remaining maximum would have quoted $525, and the patient would have received a $75 bill after the claim was paid.

### Frequencies, history and waiting periods

Frequency limits are written in different ways, and the wording matters. "Two cleanings per calendar year" allows a January visit and a March visit. "One cleaning every six months" does not. Ask the payer for the exact rule and for the dates of the patient's last services, because the patient may have been seen at another office. The services most often limited are exams, adult prophylaxis (D1110), bitewings such as D0274, a full-mouth series of radiographs (D0210) or a panoramic image (D0330), and periodontal maintenance (D4910). Fluoride and sealants often carry age limits too; see [frequency limitation](/glossary/frequency-limitation/) for the common patterns.

A [waiting period](/glossary/waiting-period/) mostly applies to new plans and to basic and major services. Record the length and the date it ends, and ask whether the plan waives it for patients with proof of earlier coverage. A crown placed during a waiting period for major services will be denied, so schedule it after the end date or tell the patient the fee is theirs.

### Plan clauses and downgrades

Three clauses catch practices most often. A [missing tooth clause](/glossary/missing-tooth-clause/) excludes replacing a tooth that was lost before coverage began, which affects bridges, implants and partial dentures. A replacement rule limits how often a crown, bridge or denture can be replaced, for example once every five years. An alternate benefit, often called a downgrade, pays a posterior composite filling at the amalgam rate and leaves the difference to the patient. Note each clause in the patient's record so the treatment plan estimate reflects it.

### Coordination of benefits

When a patient has two plans, confirm which is primary before the visit. A subscriber's own plan is normally primary for that subscriber. For a child covered by both parents' plans, most plans follow the birthday rule: the plan of the parent whose birthday falls earlier in the calendar year pays first. Custody orders can change that order. Also ask how the secondary plan coordinates. Some pay up to their normal benefit, while a plan with a non-duplication clause pays only the difference, if any, between what the primary paid and what it would have paid as primary. See [coordination of benefits](/glossary/coordination-of-benefits/).

## When should verification be done?

Verify new patients when the appointment is booked. Verify existing patients two to five business days before each visit, and again at the start of a new benefit year, since most dental plans reset maximums and deductibles in January.

Same-day additions need a fast path. Keep a short list of payer portals and phone lines for urgent checks.

For crowns, implants, periodontal surgery and orthodontics, consider a [predetermination](/glossary/predetermination/), which asks the payer to estimate its payment before treatment. It is not a guarantee, but it surfaces clauses and frequency problems early. Our [prior authorization guide](/resources/prior-authorization-guide/) explains how a dental predetermination differs from a medical prior authorization.

## What proof should you keep?

A verification is only as useful as the record behind it. For every check, keep:

- The date and time, and who did it.
- The payer or call reference number, and the representative's name for calls.
- A screenshot or PDF of what the payer portal showed.
- The benefit details, in the patient's insurance fields in the practice management system, not a separate spreadsheet.

If the payer later processes the claim differently, this record is what a corrected claim or appeal is built on.

## Should verification be manual or automated?

Manual verification means logging in to each payer portal or calling the payer, then typing results into the practice management system. It is accurate when done well, but slow: a full breakdown can take 10 to 20 minutes per patient.

Automated verification uses software to pull eligibility through a clearinghouse or directly from payer portals on a schedule. Automation handles volume; people handle exceptions such as mismatched member IDs or plans that need a phone call. The strongest setups use both. Our article on [AI agents in revenue cycle management](/resources/ai-agents-revenue-cycle-management/) looks at how that split works in practice.

## What are the most common verification mistakes?

- **Verifying the subscriber, not the patient.** Dependents can have different eligibility, age limits and service history.
- **Reusing last year's breakdown.** Maximums, deductibles and sometimes the plan itself change at renewal.
- **Skipping service history.** Frequency denials are among the easiest to prevent.
- **No reference number.** Without it, a disputed benefit is your word against the payer's.

Our guide to [why dental claims get denied](/resources/dental-claim-denial-reasons/) maps each denial reason back to the step that prevents it. If you are not sure which of these steps is slipping in your office, ConvergeFlow's [free revenue cycle assessment](/assessment/) reviews how your revenue cycle works today and gives you a written summary of what to fix first.

## Sources

- [ADA, dental insurance resources](https://www.ada.org/resources/practice/dental-insurance): plan types, benefits and working with dental payers.
- [ADA, CDT code set](https://www.ada.org/publications/cdt): the procedure codes, such as D1110 and D0274, that dental benefits are applied to.
- [X12](https://x12.org/): the standards body behind the 270/271 electronic eligibility inquiry and response.
- [CAQH CORE](https://www.caqh.org/core): operating rules for electronic eligibility and benefit transactions.
- [CMS, administrative simplification](https://www.cms.gov/medicare/regulations-guidance/administrative-simplification): the HIPAA transaction standards, including the eligibility inquiry.

## Frequently asked questions

**How long does dental insurance verification take?**
A basic eligibility check takes a few minutes. A full benefit breakdown usually takes 10 to 20 minutes per patient when done manually.

**What is the difference between eligibility and benefits verification?**
Eligibility confirms that coverage is active. Benefits verification goes further and records what the plan pays, including maximums, deductibles, percentages and limits.

**How often should a practice re-verify a patient?**
Before every appointment, and always at the start of a new plan year or when the patient reports a job or insurance change.

**Does verification guarantee payment?**
No. A verification is a statement of benefits on that date. Final payment depends on the payer's review of the claim.

## How ConvergeFlow helps

ConvergeFlow is a managed revenue cycle service for dental and medical practices. Our team verifies coverage ahead of each appointment, keeps the payer reference and proof for every check, and writes the results into your practice system, starting with Open Dental. To see how it works for your practice, [get a free revenue cycle assessment](/assessment/).
`;

export default body;
