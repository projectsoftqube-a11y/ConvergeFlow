/** In-depth section for /services/patient-registration/ (SEO action plan X1). */
export const heading = { eyebrow: "In depth", title: "How registration errors", accent: "reach the claim." };

const body = `
## Which registration details does a claim depend on?

A claim is built from the registration record, not from the chart. The electronic claim (the X12 837) names the subscriber, the person who holds the policy, and, when the patient is a dependent, the patient as a separate person with their relationship to the subscriber. The payer matches those details against its own enrollment file before it looks at a single procedure. If the name, date of birth or member ID does not match what the plan holds, the claim can be rejected before processing, or denied with claim adjustment reason code (CARC) 31, the code for a patient who cannot be identified as the payer's insured (see the [X12 claim adjustment reason codes](https://x12.org/codes/claim-adjustment-reason-codes)).

Registration errors are made in seconds at check-in and surface weeks later. The most common ones:

| Registration detail | What goes wrong | Where it shows up |
| --- | --- | --- |
| Legal name | Nickname, or a name change the plan has not recorded | No match on the eligibility check |
| Date of birth | Transposed digits, or the subscriber's date entered for the patient | No match, or the wrong member returned |
| Member ID | Old card, missing prefix or dependent suffix | Rejection, or a denial for no coverage found |
| Subscriber relationship | Dependent registered as "self" | Claim filed under the wrong person |
| Payer | Card logo differs from the plan administrator | Claim sent to a payer that does not hold the policy |
| Provider and location | Visit linked to the wrong office or provider | Network or place of service mismatch |

The [X12 270/271 eligibility inquiry](/glossary/x12-270-271-eligibility/) uses the same identifiers as the claim, so it is where these errors show first: a check that returns no match is usually a registration problem, not a coverage problem. That is why registration review hands straight to [insurance eligibility verification](/services/eligibility-verification/).

## Worked example: a child registered as the subscriber

A nine-year-old is booked for a cleaning and exam. At check-in the parent hands over their own insurance card, and the new-patient form records the child with "Subscriber: self" and the parent's member ID. Nothing looks wrong: the ID is valid and the plan is active.

The payer's enrollment file lists the parent as subscriber and the child as a dependent, so an inquiry for the child as subscriber returns no match, or returns the parent. Sent unchanged, the claim describes a subscriber who does not exist under that ID and comes back rejected or denied.

The fix is a registration change, not a billing change:

1. Record the parent as the subscriber, with the legal name and date of birth the plan holds.
2. Record the child as the patient, with the relationship "child" and any dependent identifier from the card or the payer's response.
3. Ask whether the other parent also has coverage, and record the second plan now if so.
4. Rerun the eligibility check under the corrected record before the visit.

### When both parents have coverage

Step 3 matters because the claim has to reach two plans in the right order. Many plans follow the birthday rule for dependent children: the plan of the parent whose birthday (month and day, not year) falls earlier in the calendar year pays first. Divorce, custody orders and plan language can change that order, so it is confirmed with the plans rather than assumed. Getting [coordination of benefits](/glossary/coordination-of-benefits/) right at registration avoids a denial with CARC 22, which a payer uses when it believes another plan should pay first.

## How do duplicate patient records form?

Duplicates usually come from small, reasonable variations entered at different times:

- **Name variants.** "Bob" and "Robert", or a married name entered as a new patient instead of an update.
- **Returning patients.** Someone last seen years ago is searched by a new phone number, not found, and registered again.
- **Multiple locations.** A patient visits a second office in the same group, and that front desk creates a record instead of finding the existing one.
- **Data entry slips.** One transposed digit in a date of birth is enough for a search to miss the original.

A useful duplicate check compares several fields together: last name, date of birth, phone, address and member ID. One field alone produces too many false matches; three or four agreeing is a strong signal.

A split record hides history that payers count. If last year's bitewing radiographs sit on one record and this year's visit on another, nobody sees that the plan's [frequency limitation](/glossary/frequency-limitation/) is already used, and the claim is denied after the fact. For groups with several offices, this is a reason to hold registration to one standard everywhere, covered in the guide to [revenue cycle management for DSOs and multi-location groups](/resources/rcm-for-dsos-multi-location-groups/).

Merging changes clinical history, so how it is done is agreed with the practice. Possible duplicates are flagged with the fields that match and those that differ.

## When should a returning patient's details be confirmed again?

A record that was right last year can be wrong today. The usual triggers:

| Event | What to update |
| --- | --- |
| New plan year or open enrollment | Plan, group number, member ID, effective date |
| New employer or job loss | Payer, subscriber, coverage dates |
| Marriage, divorce or name change | Legal name, subscriber, second plan |
| Dependent reaching an age limit | Subscriber status, the patient's own coverage |
| New Medicare enrollment | Medicare Beneficiary Identifier and payer order |
| New address | Address, and the plan's service area or network |

Medical plans that cover dependents generally do so until age 26, while dental plans set their own dependent age limits, so the limit is read from the plan rather than assumed.

One question at check-in catches most of these: has your name, address, employer or insurance changed since your last visit? Then ask to see the current card. The [insurance verification checklist](/tools/verification-checklist/) lists what to capture. Registration review is one of the stages a practice can choose; how fees for it are set, either dedicated staffing billed hourly or a percentage of collections agreed in a written proposal, is explained on the [pricing page](/pricing/).
`;

export default body;
