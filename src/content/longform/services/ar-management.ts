/** In-depth section for /services/ar-management/ (SEO action plan X1). */
export const heading = { eyebrow: "In depth", title: "Working the aging report", accent: "until every balance resolves." };

const body = `
## How should an aging report be read?

An [accounts receivable aging](/glossary/accounts-receivable-aging/) report sorts every open balance by how long it has been outstanding. Before acting on it, check two settings. First, whether age is counted from the date of service or the date the claim was sent: counting from the date of service is stricter and exposes filing delays. Second, whether insurance and patient balances are split, because they need different work from different people.

| Bucket | What it usually means | Typical next action |
| --- | --- | --- |
| 0 to 30 days | Normal processing time | Confirm acceptance; clear rejections |
| 31 to 60 days | Should be decided by now | Status check; confirm attachments |
| 61 to 90 days | Something is stuck | Payer contact; fix and resubmit |
| 91 to 120 days | Deadlines are getting close | Escalate; check filing and appeal limits |
| Over 120 days | High risk of loss | Final review: recover, adjust or escalate |

A healthy report holds most of its dollars in the first two buckets. Balances beyond 90 days are harder to resolve, because payer filing and appeal deadlines start to run out and older patient balances are harder to explain.

## How do you decide what to work first?

Age alone is the wrong sort. A $40 balance at 100 days and a $4,000 balance at 45 days do not deserve the same attention, and neither compares with a claim one week from its [timely filing limit](/glossary/timely-filing-limit/). A practical order:

1. **Deadline risk first.** Anything close to a filing or appeal deadline, whatever its size.
2. **High value next.** Large balances in any bucket past 30 days.
3. **Payer patterns.** Groups of claims stuck with the same payer for the same reason, worked together with one contact or one fix.
4. **Small balances in batches.** Low-value items reviewed together on a schedule, so they are resolved rather than ignored.

### Payer follow-up cadence and documentation

Follow-up starts with the quickest check. An electronic [276/277 claim status](/glossary/x12-276-277-claim-status/) inquiry or a payer portal answers most questions, and a phone call handles the rest. Many states set prompt-pay rules for commercial insurers, with deadlines that vary by state, and any claim still pending past the payer's normal window gets a contact on a set schedule until it is decided.

Every contact is documented the same way: the date, the channel, who was spoken to, the call or reference number, what the payer said, the next action, its owner and the date to check again. A note that says only "called payer, in process" does not help the next person who opens the account.

## How are patient balances and credits handled?

### Patient balances and statements

A patient balance is billed only once it is verified: the primary and any secondary payer have decided, and the amount matches the patient responsibility adjustments on the remittance. Statements go out on a regular cycle and show the date of service, what insurance paid and what is owed, so a patient can follow the arithmetic. For uninsured or self-pay patients, the No Surprises Act requires a good faith estimate for scheduled care or on request, and CMS explains those rights on its [No Surprises Act page](https://www.cms.gov/nosurprises). Decisions about payment plans, hardship adjustments and outside collection agencies stay with the practice.

### Credit balances and refunds

A credit balance means more was received than is owed. Common causes are a duplicate payment, a secondary payer that paid more than expected, a patient prepayment larger than the final share, and a posting error. Each credit is reviewed before a refund is issued, because some disappear when a pending adjustment or payer takeback posts. Payer refunds follow the contract and the payer's refund process. Medicare has its own rule: an identified overpayment generally has to be reported and returned within 60 days. State unclaimed property rules may also apply to patient credits that are never collected.

## Which measures show whether A/R is healthy?

Measures only help when everyone uses the same definitions, for the same period. These are the most widely used, with their formulas.

| Measure | Formula |
| --- | --- |
| Days in A/R | Total A/R ÷ average daily gross charges |
| A/R over 90 days | A/R older than 90 days ÷ total A/R |
| Net collection rate | Payments ÷ (charges minus contractual adjustments) |
| Denial rate | Denied claims ÷ claims adjudicated |
| Clean claim rate | Claims accepted on first submission ÷ claims submitted |

Average daily charges are usually taken from the last 90 days. For [days in accounts receivable](/glossary/days-in-accounts-receivable/), under 30 to 40 days is a commonly cited range. The [net collection rate](/glossary/net-collection-rate/) shows how much of what the practice could collect it actually did, after contractual adjustments are taken out.

### A worked example

A practice has $180,000 in total A/R. Its gross charges over the last 90 days were $540,000, or $6,000 a day. Days in A/R is $180,000 ÷ $6,000, which is 30 days. Of the total, $27,000 is older than 90 days, so 15% of A/R is over 90 days. The first number looks healthy; the second shows where the work is. If most of that $27,000 sits with one payer, the next step is a payer-level review, not more calls on individual claims.

The [days in A/R calculator](/tools/days-in-ar-calculator/) runs the first calculation on your own figures, and the guide to [revenue cycle KPIs](/resources/revenue-cycle-kpis/) covers the other measures in more detail. Targets are best set from the practice's own baseline rather than borrowed from another practice.

ConvergeFlow agrees the measures and their definitions with each practice before work starts and reviews them weekly. Fees follow one of two models, dedicated staffing billed hourly or a percentage of collections, described on the [pricing page](/pricing/).
`;

export default body;
