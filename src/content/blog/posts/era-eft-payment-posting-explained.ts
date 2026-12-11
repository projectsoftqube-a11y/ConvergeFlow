/* Post body from the ConvergeFlow blog pack (Markdown, without its H1 and publishing table). Expanded December 2026 to the content brief (docs/seo/content-brief.md). */
const body = `
**Quick answer:** An ERA (electronic remittance advice) is the payer's electronic explanation of how a claim was paid. An EFT (electronic funds transfer) is the payment itself, sent to the practice's bank. Payment posting records each payment and adjustment against the right patient and claim, and reconciliation confirms that what was posted matches what reached the bank.

## What is the difference between an ERA and an EOB?

Both explain a payer's decision on a claim. An explanation of benefits is the paper or PDF version. An ERA is the electronic version, which practice software can read and post automatically.

One ERA usually covers many claims and matches one payment. For each claim line it lists the billed amount, the [allowed amount](/glossary/allowed-amount/), what the plan paid, and every adjustment with a reason code. Patients receive their own explanation of benefits from the plan, which is a different document from the practice's remittance, so a patient's copy is not a substitute for posting from the ERA. The glossary entries for [electronic remittance advice](/glossary/electronic-remittance-advice/) and [explanation of benefits](/glossary/explanation-of-benefits/) cover the terms in more detail.

## Which electronic transactions sit behind a claim?

| Transaction | Purpose |
| --- | --- |
| 270 / 271 | Eligibility question and the payer's answer |
| 837P | Professional (medical) claim |
| 837D | Dental claim |
| 999 / 277CA | Acknowledgments that a claim file was received and accepted or rejected |
| 276 / 277 | Claim status question and answer |
| 835 | Electronic remittance advice (ERA) |

These are X12 standards, and the core claim, eligibility, status and remittance transactions are adopted under the Health Insurance Portability and Accountability Act (HIPAA). The [835 remittance](/glossary/x12-835-remittance/) is the one payment posting depends on. Each 835 carries a trace number that also travels with the matching EFT, which is how a deposit is tied back to its remittance, a step known as reassociation.

## How does an EFT reach the practice?

Health care EFTs travel through the banking system's automated clearing house (ACH) network in a standard format, known as CCD+, that carries the trace number in an addenda record. The deposit appears on the bank statement as one amount, often covering many claims. If the bank does not pass the addenda information on to the practice, matching deposits to remittances turns into guesswork, so ask the bank to provide it. More on the term in the glossary entry for [electronic funds transfer](/glossary/electronic-funds-transfer/).

## How does payment posting work?

1. The ERA arrives through the clearinghouse or payer portal.
2. Payments, contractual adjustments and patient responsibility are posted to each claim line.
3. Denied or reduced lines are flagged for follow-up.
4. Any remaining balance is sent to a secondary plan or billed to the patient.
5. Posted totals are reconciled to the bank deposit.

Where no ERA exists, staff post manually from the paper explanation of benefits. Some dental payers still send paper or PDF explanations, so many dental offices post a mix of electronic and manual remittances.

### A worked example of one claim line

Here is an illustrative medical claim line for an established patient office visit (99213), with made-up amounts and the deductible already met:

| Item | Amount | How it is posted |
| --- | --- | --- |
| Billed charge | $180.00 | The practice's fee on the claim |
| Contractual adjustment (CO-45) | $70.00 | Written off; the contract limits the fee |
| Allowed amount | $110.00 | What the plan and patient owe together |
| Plan payment | $88.00 | Posted as an insurance payment |
| Patient coinsurance (PR-2) | $22.00 | Moved to the patient or a secondary plan |

The line balances: $88 paid, plus $22 patient responsibility, plus the $70 adjustment, equals the $180 charge. Group code CO marks an amount the provider is contractually obliged to write off. Group code PR marks [patient responsibility](/glossary/patient-responsibility/), such as a deductible (reason code 1), coinsurance (2) or copay (3). Posting an adjustment under the wrong group is how balances end up billed to patients who do not owe them, or written off when they should have been collected.

When a balance moves to a secondary plan, the secondary usually needs the primary's payment and adjustment detail. Electronic secondary claims carry it in the claim file; otherwise the primary's remittance or explanation of benefits goes with the claim. See [coordination of benefits](/glossary/coordination-of-benefits/) for how plans decide who pays first.

## Why does accurate posting matter?

Posting is where problems become visible. A payment lower than the contracted rate, a denial hidden inside a paid claim, or a balance wrongly written off will pass unnoticed if posting is rushed. Accurate posting also keeps patient statements correct.

- **Zero-pay lines.** A denied line can sit inside a paid claim with no payment and only an adjustment code.
- **Bundled lines.** Reason code 97 means the payer treats the service as included in another one it has already adjudicated.
- **Recoupments.** Provider-level adjustments in the 835 can take back an earlier overpayment, so the deposit is lower than the sum of the claims.
- **Interest.** Late-paid claims sometimes include interest, also reported as a provider-level adjustment.

Each of these needs a person to decide what happens next. Denied lines belong in a [denial management](/services/denial-management/) queue with an owner and a deadline, not in a write-off.

Remark codes add the detail. A [claim adjustment reason code](/glossary/claim-adjustment-reason-code/) says why an amount was adjusted; a [remittance advice remark code](/glossary/remittance-advice-remark-code/), where the payer includes one, explains further, for example that information was missing from the claim. Read both before deciding whether a line needs a corrected claim, an appeal or a patient statement.

## How do you catch underpayments?

Compare each payment with the payer's contracted fee for that code. Flag differences, group them by payer, and dispute patterns, not just single claims. Review adjustment codes monthly to confirm that write-offs are legitimate.

Compare the allowed amount, not just the payment. If the contract fee for 99213 is $110 and the ERA shows an allowed amount of $99, the $11 difference is not a contractual adjustment, even if the payer labels it CO-45. Load each payer's fee schedule into the practice management system so the expected amount is calculated at posting, and run a variance report each week. Common causes include an outdated fee schedule at the payer, the wrong place of service, a missing modifier, a multiple-procedure reduction applied in error, or the wrong provider or location on the claim. Dental offices do the same check against each preferred provider organization (PPO) fee schedule, code by code, for procedures such as D1110 or D2740. When a pattern appears, our guide on [how to appeal a denied claim](/resources/how-to-appeal-denied-claim/) covers the dispute process.

## What is reconciliation and how often should it happen?

Reconciliation proves that three totals agree: the payments posted in the practice system, the remittances received, and the deposits in the bank. Do it daily for electronic payments where volume allows, and close each month with a full check.

| Mismatch | Likely cause | What to do |
| --- | --- | --- |
| Deposit with no ERA | Remittance not received or not enrolled | Request the 835 from the payer or clearinghouse |
| ERA with no deposit | Zero-pay remittance, check or virtual card payment | Check the payment method and amount in the 835 |
| Deposit lower than claims total | Provider-level adjustment such as a recoupment | Find the adjustment in the 835 and post it |
| Posted total differs from ERA | Line posted to the wrong claim or patient | Correct the posting before statements go out |

Mismatches are easy to fix while they are a day old and hard to trace a month later. Posting accuracy also feeds every number in [revenue cycle KPIs](/resources/revenue-cycle-kpis/), from days in accounts receivable to net collection rate.

## How does a practice set up ERA and EFT?

Enroll with each payer, usually through the payer portal, the clearinghouse or CAQH. Enrollment takes from a few days to a few weeks. Confirm the first deposits and remittances match before turning off paper.

Medicare uses its own EFT authorization agreement, form CMS-588, and ERA enrollment goes through the practice's Medicare Administrative Contractor. Where possible, enroll ERA and EFT together, keep the bank account and tax ID identical on both, and track each payer's enrollment status in one list. A change of bank account, tax ID or practice ownership means updating every enrollment.

If deposits and posted payments rarely agree, or adjustments are written off without review, a [free revenue cycle assessment](/assessment/) looks at how posting and reconciliation work today and gives you a written summary of what to fix first. Our [payment posting and reconciliation service](/services/payment-posting/) describes how that work is handled day to day.

## Sources

- [X12](https://x12.org/): the organization behind the 835 remittance and the other transaction standards in the table.
- [X12, claim adjustment reason codes](https://x12.org/codes/claim-adjustment-reason-codes): the meaning of reason codes such as 1, 2, 3, 45 and 97.
- [X12, remittance advice remark codes](https://x12.org/codes/remittance-advice-remark-codes): the remark codes that add detail to an adjustment.
- [CAQH CORE](https://www.caqh.org/core): operating rules for EFT and ERA, including enrollment and reassociation.
- [CMS, administrative simplification](https://www.cms.gov/medicare/regulations-guidance/administrative-simplification): the HIPAA standards for health care EFT and remittance advice.

## Frequently asked questions

**What is an 835 file?**
It is the standard electronic format for a remittance advice, the ERA.

**How long does payment posting take?**
Electronic remittances can be posted the day they arrive. Daily posting keeps balances and reports current.

**What is a contractual adjustment?**
The difference between the practice's fee and the amount agreed with the payer. It is written off, not billed to the patient.

**What is a virtual credit card payment?**
Some payers pay by a single-use card number, which carries processing fees. Practices can usually opt out and request EFT instead.

**Why does an ERA show a negative amount?**
Usually because of a reversal or a recoupment of an earlier payment. Post it against the original claim so the account history stays accurate, then check whether a corrected payment follows.

## How ConvergeFlow helps

ConvergeFlow is a managed revenue cycle service for dental and medical practices. Our payment specialists post remittances, flag short payments and denials for follow-up, and reconcile accounts to a documented resolution. [Get a free revenue cycle assessment](/assessment/).
`;

export default body;
