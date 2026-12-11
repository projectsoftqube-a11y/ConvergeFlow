/** In-depth section for /industries/medical/ (SEO action plan X2). */
export const heading = { eyebrow: "In depth", title: "Outpatient medical billing,", accent: "rule by rule." };

const body = `
## How does payer mix shape medical billing?

Every outpatient practice across the United States bills a different blend of payers, and each payer type keeps its rules in a different place. Our [medical billing services](/medical-billing-services/) page covers the stages a managed team can own.

- **Commercial plans.** Rules come from the plan and the practice's contract. Fee schedules, authorization lists, medical policies and the [timely filing limit](/glossary/timely-filing-limit/) differ by payer, and sometimes by plan product.
- **Medicare.** Traditional Medicare claims go to a Medicare Administrative Contractor and follow national rules, including the [Medicare physician fee schedule](https://www.cms.gov/medicare/payment/fee-schedules/physician). The filing limit is 12 months from the date of service. Medicare Advantage plans are run by private insurers with their own authorization and policy rules.
- **Medicaid.** Programs are run state by state, and many states deliver Medicaid through managed care organizations, each with its own portal, authorization list and claim requirements.

Patients move between these during a year, which is why coverage is verified ahead of each visit, not only at registration.

## What makes a prior authorization hold up?

Whether a service needs authorization depends on the payer, the plan, the service code and sometimes the site of care. An approval is specific: an authorization number, the approved codes and units, a date range, and the servicing provider and location. The claim has to match all of them. A visit that slips past the end date, or a therapy course that runs more visits than approved, can deny even though an authorization exists. Open authorizations need tracking for expiry and remaining visits, not just a number on file.

Federal rules now set timelines for some payers. Under the [CMS interoperability and prior authorization final rule](https://www.cms.gov/cms-interoperability-and-prior-authorization-final-rule-cms-0057-f), impacted payers, including Medicare Advantage organizations and state Medicaid programs, must send decisions within 72 hours for expedited requests and seven calendar days for standard ones, and give a specific reason for a denial. Most employer-sponsored plans are outside its scope. Our [prior authorization services](/services/prior-authorization/) page covers the workflow.

## How do CPT, ICD-10-CM and modifiers fit together?

A Current Procedural Terminology ([CPT](/glossary/cpt-codes/)) code says what was done. An [ICD-10-CM](/glossary/icd-10-cm/) diagnosis code says why. On the CMS-1500, or its electronic equivalent, each service line points to up to four diagnoses from the claim's list, and payers test that link. A diagnosis that does not support the service is a common reason a claim that looks clean still denies.

A [modifier](/glossary/modifier/) adds information without changing the code:

- **25.** A significant, separately identifiable evaluation and management (E/M) service on the same day as a procedure or preventive visit.
- **59 and the X modifiers (XE, XP, XS, XU).** A distinct procedure that would otherwise be bundled under the [National Correct Coding Initiative (NCCI) edits](https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits).
- **26 and TC.** The professional and technical components of a service such as imaging, billed separately.

Every modifier needs documentation behind it. Adding 25 or 59 only to get past an edit is the pattern auditors look for. The code sets also move: the AMA updates CPT each January, the annual ICD-10-CM update takes effect on October 1, and HCPCS Level II changes quarterly. Our [medical coding services](/services/medical-coding/) page explains coding review and provider queries.

## What is charge lag, and why does it matter?

Charge lag is the time between the date of service and the day the charge is entered. Every day of lag adds a day to accounts receivable, and a long lag pushes claims toward commercial filing limits. Common causes: unsigned notes, coding queries waiting on a provider, encounters never reconciled to the schedule, or charges held for a missing referral. The fix is a daily reconciliation of the schedule against charges entered, with every held encounter carrying a reason and an owner. The [days in A/R calculator](/tools/days-in-ar-calculator/) gives you a baseline to track against.

## Which denial patterns repeat in medical practices?

Every denial arrives with a [claim adjustment reason code](/glossary/claim-adjustment-reason-code/) (CARC). It points to where the claim broke, usually a step before submission.

| Pattern | Typical CARC | Fix upstream |
| --- | --- | --- |
| Coverage ended | 27 | Verify before every visit |
| Another payer is primary | 22 | Confirm payer order at check-in |
| Authorization missing | 197 | Track dates, units and location |
| Diagnosis does not support service | 11 | Check linkage at coding |
| Service bundled into another | 97 | Apply edits, document modifiers |
| Missing or invalid claim data | 16 | Scrub before release |
| Filed too late | 29 | Watch charge lag and filing limits |

Tracking these by payer shows which upstream step to fix. Our [denial management services](/services/denial-management/) and [guide to appealing a denied claim](/resources/how-to-appeal-denied-claim/) cover the rest.

## How do specialties and multi-location groups change the work?

The rules shift by specialty. Medicare counts timed therapy minutes in 15-minute units, so physical and occupational therapy billing depends on accurate minute totals. Surgical procedures carry global periods of 0, 10 or 90 days, during which related follow-up visits are not paid separately, which matters in orthopedics and dermatology. Psychotherapy codes are chosen by session time, so behavioral health notes need the time documented. Primary care often bills a preventive and a problem visit together, which holds up only with modifier 25 and documentation for each.

Multi-location medical groups add a layer. Each claim carries a billing provider, a rendering provider's [NPI](/glossary/npi/) and the service location, and each must match what the payer has on file. Payer enrollment for every provider at every location is a prerequisite the group manages. After that, one team works to one standard, with reporting cut by location, payer and provider. Our article on [revenue cycle for multi-location groups](/resources/rcm-for-dsos-multi-location-groups/) goes further.

To see how this applies to your payer mix and specialties, start with a [free revenue cycle assessment](/assessment/), or compare the two [pricing models](/pricing/).
`;

export default body;
