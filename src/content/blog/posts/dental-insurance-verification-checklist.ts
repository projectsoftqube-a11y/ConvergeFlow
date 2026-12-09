/* Post body from the ConvergeFlow blog pack (Markdown, without its H1 and publishing table). */
const body = `
**Quick answer:** Dental insurance verification is the process of confirming a patient's active coverage and benefit details with the payer before treatment. A complete check covers ten items: eligibility, effective dates, plan type and network, annual maximum, deductible, coverage percentages, frequency limits, waiting periods, plan clauses, and coordination of benefits. It should be finished at least two business days before the appointment.

## Why does dental insurance verification matter?

Most front-end claim denials start with information that was wrong or missing on the day of the visit. When coverage is verified in advance, the practice can quote an accurate patient portion, collect at the time of service, and send a claim that is paid the first time.

Skipping verification moves the problem downstream. The claim is denied weeks later, the patient receives a surprise bill, and staff spend time on phone calls that a ten-minute check would have avoided.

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

Record the date, the payer reference number, and who performed the check. This is the proof the practice needs if a payer later disputes the benefit.

## When should verification be done?

Verify new patients when the appointment is booked. Verify existing patients two to five business days before each visit, and again at the start of a new benefit year, since most dental plans reset maximums and deductibles in January.

Same-day additions need a fast path. Keep a short list of payer portals and phone lines for urgent checks.

## Should verification be manual or automated?

Manual verification means logging in to each payer portal or calling the payer, then typing results into the practice management system. It is accurate when done well, but slow: a full breakdown can take 10 to 20 minutes per patient.

Automated verification uses software to pull eligibility through a clearinghouse or directly from payer portals on a schedule. Automation handles volume; people handle exceptions such as mismatched member IDs or plans that need a phone call. The strongest setups use both.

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

ConvergeFlow is a managed revenue cycle service for dental and medical practices. Our team verifies coverage ahead of each appointment, keeps the payer reference and proof for every check, and writes the results into your practice system, starting with OpenDental. To see how it works for your practice, [get a free revenue cycle assessment](/assessment/).
`;

export default body;
