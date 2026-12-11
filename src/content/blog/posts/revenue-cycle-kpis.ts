/* Post body from the ConvergeFlow blog pack (Markdown, without its H1 and publishing table). */
const body = `
**Quick answer:** The six revenue cycle KPIs every practice should track are days in accounts receivable, clean claim rate, denial rate, net collection rate, percentage of receivables over 90 days, and verification completion before the visit. Together they show how fast the practice is paid, how much it loses to errors, and where the delays begin.

## What is a revenue cycle KPI?

A revenue cycle key performance indicator (KPI) is a number that measures one step in the path from appointment to payment. Tracked monthly, these numbers show problems while they are still small.

The six measures fall into two groups. **Leading indicators**, such as verification completion and clean claim rate, move first and warn you early. **Lagging indicators**, such as days in accounts receivable, net collection rate and receivables over 90 days, show the result weeks or months later. A practice that watches only the lagging numbers finds problems after the money is already late.

## Which KPIs matter most?

| KPI | What it tells you | How to calculate it | Commonly cited target |
| --- | --- | --- | --- |
| Days in accounts receivable (AR) | How long it takes to be paid | Total AR divided by average daily charges | Under 30 to 40 days |
| Clean claim rate | Share of claims accepted without correction | Claims accepted on first submission divided by claims submitted | 95% or higher |
| Denial rate | Share of claims the payer refuses | Denied claims divided by claims processed | Under 5% |
| Net collection rate | How much of what you are owed you collect | Payments divided by charges after contractual adjustments | 95% or higher |
| AR over 90 days | How much money is stuck | AR older than 90 days divided by total AR | Under 15 to 20% |
| Verification completed before visit | Whether the front end is working | Appointments verified in advance divided by total appointments | As close to 100% as possible |

Targets vary by specialty and payer mix. Your own trend, month over month, matters more than any single benchmark.

## How do you calculate each KPI?

The formulas are simple; the definitions are where practices go wrong. The examples below use illustrative round figures.

### Days in accounts receivable

Divide total AR by average daily charges. To get average daily charges, add up charges for the last 90 days and divide by 90. Charges of $540,000 over 90 days give average daily charges of $6,000. With total AR of $180,000, days in AR is 180,000 divided by 6,000, which is 30 days. Use the same basis, gross charges or charges net of contractual adjustments, every month. The [days in AR calculator](/tools/days-in-ar-calculator/) does the arithmetic, and the glossary entry for [days in accounts receivable](/glossary/days-in-accounts-receivable/) covers the variations.

### Clean claim rate

Divide the claims accepted on first submission by the claims submitted in the same period. If 1,000 claims went out and 940 passed clearinghouse and payer edits without correction, the clean claim rate is 94%. Rejections count against this measure even though they are not denials. A low rate usually traces back to registration data, missing fields or missing attachments, which [claim scrubbing](/glossary/claim-scrubbing/) is designed to catch before submission.

### Denial rate

Divide denied claims by claims processed. If payers processed 900 claims and denied 40, the denial rate is about 4.4%. Decide whether you count whole claims or individual lines, and keep to it; a claim with one denied line out of five counts differently under each method. Track the dollar value of denials alongside the count, because a few large denials can matter more than many small ones. The [denial rate](/glossary/denial-rate/) entry explains the common variations.

### Net collection rate

Divide payments by charges minus [contractual adjustments](/glossary/contractual-adjustment/). If charges were $100,000 and contractual adjustments were $30,000, the collectible amount is $70,000. Payments of $66,500 give a net collection rate of 95%. Use a period long enough for payments to catch up with charges, such as a rolling 12 months. Write-offs for timely filing, unworked denials or small balances are not contractual adjustments. Adding them to that line hides real losses and makes the rate look better than it is.

### AR over 90 days

Divide AR older than 90 days by total AR. With $27,000 over 90 days out of $180,000 in total, the result is 15%. Split insurance AR from patient AR, because they are worked differently and age for different reasons. An [accounts receivable aging](/glossary/accounts-receivable-aging/) report gives you the buckets: 0 to 30, 31 to 60, 61 to 90, and over 90 days.

### Verification completed before visit

Divide the appointments verified in advance by total appointments. If 380 of 400 scheduled visits were verified before the patient arrived, the rate is 95%. Define what counts as verified: an eligibility check that only confirms active coverage is not the same as a full benefit breakdown. Our [dental insurance verification checklist](/resources/dental-insurance-verification-checklist/) sets out what a complete check includes.

## How do you read these numbers together?

- **High days in AR with a good clean claim rate** points to weak follow-up on unpaid claims.
- **A low clean claim rate** points to data entry, coding or attachment problems before submission.
- **A high denial rate with one repeating reason** points to a single broken step, often verification.
- **A low net collection rate** means money is being written off that could have been collected.
- **Rising AR over 90 days with a steady denial rate** points to claims and patient balances that nobody is chasing.

One number rarely tells the whole story. If days in AR rise while the clean claim rate holds, the problem is after submission, and structured [accounts receivable follow-up](/services/ar-management/) is usually where to look. If both fall together, start at the front desk.

## How do you set targets for your own practice?

Start from your baseline, not from a benchmark table. Pull the last six to twelve months of each KPI, using one fixed definition, and note the range as well as the average. Then set a target a step better than your recent best, rather than jumping straight to a published figure.

Adjust for payer mix and specialty. A practice with many plans that pay slowly, or with large patient balances, will run more days in AR than one paid mostly by fast electronic payers, even if both bill well. Practices that rely on prior authorization or heavy documentation, such as oral surgery or behavioral health, can see more denials that start before the visit.

Set targets per payer as well as overall. A single payer with a high denial rate can be the cause of most of the practice's follow-up work, and a payer-level target makes that visible.

## Which other measures are worth adding?

Once the six core KPIs are stable, a few more help explain them. The [first-pass resolution rate](/glossary/first-pass-resolution-rate/) counts claims paid on the first submission, so it reflects both clean submission and denials. Cost to collect compares billing costs, including staff, software and fees, with the money collected. The time from payment to posting shows whether payments reach the ledger promptly, which matters because unposted payments make AR look higher than it is.

## What are the most common measurement mistakes?

- **Changing definitions mid-year.** A new formula looks like a change in performance.
- **Counting rejections as denials.** It inflates the denial rate and hides front-end problems.
- **Mixing gross and net figures.** Compare like with like across months and locations.
- **Treating write-offs as progress.** Writing off old balances lowers days in AR and AR over 90 days without collecting anything.
- **Reporting only averages.** A healthy practice-wide number can hide one payer, provider or location that is struggling.
- **Ignoring patient balances.** Insurance AR may look fine while patient AR grows.

## How often should a practice review KPIs?

Review work queues daily, trends weekly, and the six KPIs monthly. Compare each location and each payer separately; averages hide the outliers that need attention.

| Cadence | What to review |
| --- | --- |
| Daily | Unverified appointments, unsent claims, rejections, unposted payments |
| Weekly | Denial trends, claims with no response, high-value open claims |
| Monthly | The six KPIs by location and payer, against your baseline |
| Yearly | Targets, payer mix and fee schedules |

Groups with several sites need the same definitions at every location, or comparisons mean little. Our article on [revenue cycle management for DSOs and multi-location groups](/resources/rcm-for-dsos-multi-location-groups/) covers how to standardize them. If you have never set a baseline, ConvergeFlow's [free revenue cycle assessment](/assessment/) reviews how your revenue cycle works today and gives you a written summary of what to fix first.

## Sources

- [HFMA](https://www.hfma.org/): the Healthcare Financial Management Association, which publishes standard revenue cycle measures and definitions.
- [MGMA](https://www.mgma.com/): the Medical Group Management Association, which publishes benchmarking for medical practice operations and finances.
- [CMS, electronic billing and EDI transactions](https://www.cms.gov/medicare/billing/electronicbillingeditrans): the electronic claim and remittance transactions most of this data comes from.
- [X12, claim adjustment reason codes](https://x12.org/codes/claim-adjustment-reason-codes): the standard codes used to group denials and adjustments by reason.

## Frequently asked questions

**What is a good number for days in AR?**
Many practices aim for under 30 to 40 days. Dental practices with mostly electronic claims often run lower.

**What is the difference between gross and net collection rate?**
Gross collection rate compares payments with full charges. Net collection rate compares payments with what payers have agreed to pay, so it is the fairer measure of billing performance.

**What is first-pass acceptance?**
It is another name for clean claim rate: the share of claims accepted the first time they are sent. It is not the same as first-pass resolution, which counts claims paid on the first submission and so also reflects denials.

**Where do these numbers come from?**
Your practice management system and clearinghouse reports hold the data. A billing partner should report them to you on a set schedule.

**Do write-offs change these numbers?**
Yes. Writing off balances lowers AR, so days in AR and AR over 90 days improve without any money being collected. Track write-offs by reason next to the KPIs so you can tell real progress from clean-up.

## How ConvergeFlow helps

ConvergeFlow is a managed revenue cycle service for dental and medical practices. We agree measures against your baseline, review queues daily and trends weekly, and report on the numbers that matter to your practice. [Get a free revenue cycle assessment](/assessment/).
`;

export default body;
