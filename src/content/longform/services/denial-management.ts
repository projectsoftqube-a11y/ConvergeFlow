/** In-depth section for /services/denial-management/ (SEO action plan X1). */
export const heading = { eyebrow: "In depth", title: "Work the cause,", accent: "not just the claim." };

const body = `
## Where do denials actually come from?

A denial is a payer decision made after adjudication, reported on the remittance with a group code, a [claim adjustment reason code](/glossary/claim-adjustment-reason-code/) and often a remark code. The code says what the payer concluded, rarely which step in the practice let the problem through. Answering that second question is what stops the same denial returning next month.

Most denials trace to a short list of upstream causes, which turns a long denial report into a few fixes, each with an owner.

| Category | Typical payer signal | Where it usually starts |
| --- | --- | --- |
| Eligibility and coverage | CARC 27, coverage terminated | Registration and benefits checks |
| Authorization | CARC 197, authorization absent | Prior authorization |
| Missing information | CO-16 with a remark code | Claim preparation and attachments |
| Coding and bundling | CO-97, included in another service | Coding review |
| Medical necessity | CO-50, not deemed necessary | Documentation |
| Duplicate | CO-18, exact duplicate | Claim status follow-up |
| Timely filing | CO-29, time limit expired | Submission and follow-up |
| Benefit limits | Frequency, maximum or waiting period | Benefits verification |

X12 maintains the [claim adjustment reason code list](https://x12.org/codes/claim-adjustment-reason-codes) behind these meanings. Dental denials lean heavily toward the last row: frequency limits, missing tooth clauses and annual maximums, covered in the guide to [common dental claim denial reasons](/resources/dental-claim-denial-reasons/).

## Corrected claim, reconsideration or appeal: how do you choose?

The choice comes down to one question: was the claim wrong, or was the payer's decision wrong?

- **The claim was wrong.** A missing modifier, a wrong tooth number, an outdated member ID or a missing NPI. Send a corrected claim; appealing a data error spends an appeal level on something a correction would fix.
- **The decision may change with more information.** The payer did not have the radiograph, the operative note or the authorization reference. Many payers offer a reconsideration or reopening step that is simpler than a formal appeal.
- **The decision itself is disputed.** The documentation supports the service and the payer still says no, for example on medical necessity. File a formal appeal with a letter that answers the payer's stated reason, backed by the records and the payer's own coverage policy.

Two denials should rarely be appealed as a first step. A CO-18 duplicate usually means the original claim is still in process or already paid, so the first action is a status check. A CO-29 timely filing denial is reversed only with proof the claim was received in time, such as a payer acceptance report. The [guide to appealing a denied claim](/resources/how-to-appeal-denied-claim/) walks through writing the appeal letter itself.

## How do appeal levels and deadlines work?

Most payers have more than one level of review. A first-level appeal goes back to the payer; if the denial is upheld, a second level may follow. For some health plans, an independent external review is available once internal appeals are exhausted. Each level has its own deadline, usually counted from the previous decision.

Medicare fee-for-service sets out five levels on the [CMS Medicare appeals page](https://www.cms.gov/medicare/appeals-grievances/fee-for-service):

1. **Redetermination** by the Medicare Administrative Contractor, within 120 days of receiving the initial determination.
2. **Reconsideration** by a Qualified Independent Contractor, within 180 days of receiving the redetermination.
3. **Hearing** before an Administrative Law Judge, within 60 days, if the amount in dispute meets a threshold adjusted each year.
4. **Review** by the Medicare Appeals Council, within 60 days.
5. **Judicial review** in federal district court, within 60 days, subject to its own threshold.

Commercial and dental payers set their own levels and deadlines in contracts, provider manuals or plan documents, and they differ from payer to payer. Record each denial's deadline from the payer's own documents on the day it arrives, then file well before it.

## A worked example: three denials on one remittance

A primary care practice's remittance includes three denied lines.

1. **CO-97 on an office visit.** The patient had a minor procedure and a separately documented problem-oriented visit on the same day. The visit was billed without modifier 25, which reports a significant, separately identifiable evaluation and management service on the same day as a procedure. The coder confirms the note supports it. Path: a corrected claim with the [modifier](/glossary/modifier/) added, replacing the original. Root cause: coding.
2. **CO-50 on a diagnostic test.** The payer did not deem the service medically necessary. The record documents symptoms and prior results that meet the payer's published coverage policy, but none of it went with the claim. Path: a first-level appeal with the records and a letter tied to that policy. Root cause: documentation not sent.
3. **CO-18 on a follow-up visit.** A staff member resubmitted a claim that had shown no status for a week. A status check shows the original was already paid. Path: no appeal; the duplicate is closed. Root cause: resubmitting instead of checking claim status.

Each line gets an owner, a deadline and a logged outcome. Whether the payer reverses the first two is its decision; only the second needed an appeal.

## How should denials be tracked and reported?

A denial log shows patterns only if each entry records the date received, payer, CARC and RARC, root cause category, the path chosen, the deadline, the owner, the date filed and the outcome.

From that log, three views matter in a weekly review:

- **Denial rate.** Denied claims divided by claims adjudicated in the same period. A commonly cited target for the [denial rate](/glossary/denial-rate/) is under 5%.
- **Denials by root cause and payer.** Counts and dollars, so the fix goes where the money is. A cause that repeats every week belongs upstream, in [eligibility and benefits verification](/services/eligibility-verification/), authorization or coding.
- **Open denials against deadlines.** Every denial not yet filed, sorted by days left. A missed deadline is the one loss that has nothing to do with the payer.

ConvergeFlow reviews denial causes weekly with each practice. Fees follow one of two models, dedicated staffing billed hourly or a percentage of collections, explained on the [pricing page](/pricing/). A [free revenue cycle assessment](/assessment/) reviews how the practice's revenue cycle works today and summarizes what to fix first.
`;

export default body;
