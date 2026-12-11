/** In-depth section for /services/payment-posting/ (SEO action plan X1). */
export const heading = { eyebrow: "In depth", title: "Reading a remittance,", accent: "line by line." };

const body = `
## What is the difference between an ERA and a paper EOB?

Both explain how a payer processed a claim. An [electronic remittance advice](/glossary/electronic-remittance-advice/) arrives as an [X12 835 transaction](/glossary/x12-835-remittance/), a structured file that posting software can read line by line: the amount billed, the allowed amount, the payment and every adjustment, each with a reason code. A paper or PDF [explanation of benefits](/glossary/explanation-of-benefits/) carries the same decisions in a layout each payer designs for itself, so it has to be read and keyed by hand.

That changes how posting is checked. An 835 can be posted automatically, so review focuses on exceptions: unmatched lines, unexpected adjustments and payments that differ from the contract. A paper EOB needs a second check for keying errors, because a transposed digit carries straight through to the patient's statement. The [ERA and EFT payment posting guide](/resources/era-eft-payment-posting-explained/) covers moving payers to electronic remittance and payment.

## How is a deposit reconciled to the remittance?

An [electronic funds transfer](/glossary/electronic-funds-transfer/) moves the money and the 835 explains it. They travel separately and have to be matched again in the practice's books. The 835 carries a trace number in its TRN segment, and the same number travels with the EFT in the bank's deposit record. Matching the two is called reassociation.

One EFT often pays many claims, and its amount does not always equal the sum of the claim payments on the remittance. The difference usually sits in provider-level adjustments, reported in the 835's PLB segment: a recoupment of an earlier overpayment, interest, or another payer offset. A daily reconciliation checks three things:

1. The bank deposit equals the payment total on the 835.
2. The 835 payment total equals the claim payments, adjusted for any provider-level amounts.
3. Every claim payment is posted to the claim it pays, and nothing is left unapplied.

A deposit without a remittance, or a remittance without a deposit, stays in the daily queue with an owner until it is found. Recoupments get the same attention: a takeback on today's deposit belongs to an older claim, and that claim's balance changes with it.

## What do the adjustment codes on a remittance mean?

Every adjustment on an 835 carries a group code and a [claim adjustment reason code](/glossary/claim-adjustment-reason-code/) (CARC). Many also carry a [remittance advice remark code](/glossary/remittance-advice-remark-code/) (RARC) that adds detail. X12 maintains both lists: the [claim adjustment reason codes](https://x12.org/codes/claim-adjustment-reason-codes) and the [remittance advice remark codes](https://x12.org/codes/remittance-advice-remark-codes). The group code says who is responsible for the amount, which decides whether the patient can be billed for it.

| Group code | Meaning | Bill the patient? |
| --- | --- | --- |
| CO | Contractual obligation | No |
| PR | Patient responsibility | Yes, once verified |
| OA | Other adjustment | Review first |
| PI | Payer-initiated reduction | Usually no; review |

The reason code then says why. A few appear on almost every posting run:

- **CO-45.** The charge exceeds the fee schedule or contracted amount. This is the [contractual adjustment](/glossary/contractual-adjustment/): written off and never billed to the patient.
- **PR-1, PR-2 and PR-3.** Deductible, coinsurance and copayment: the patient's share under the plan.
- **CO-97.** The service is included in the payment for another service already adjudicated. Usually a coding question, not an automatic write-off.
- **CARC 22.** The care may be covered by another payer under coordination of benefits. Payer order needs checking before anything is billed.

Writing off every CO amount without reading the reason code hides denials inside contractual write-offs. CO-45 is expected; CO-97, CO-16 or CO-50 go to denial review instead.

## A worked example: posting, secondary billing and underpayment

A medical practice bills an office visit at $250. The primary payer's 835 shows the following for that line.

| Line | Amount | Code |
| --- | --- | --- |
| Charge | $250.00 | Billed amount |
| Allowed amount | $160.00 | Payer's allowance |
| Contractual adjustment | $90.00 | CO-45 |
| Deductible | $50.00 | PR-1 |
| Coinsurance (20% of $110) | $22.00 | PR-2 |
| Paid | $88.00 | Payment |

The line balances: $250 minus $90, minus $50, minus $22 leaves the $88 paid. The $90 is written off. The $72 of patient responsibility is not billed yet, because this patient also has a secondary plan.

### Secondary billing and coordination of benefits

Under [coordination of benefits](/glossary/coordination-of-benefits/), the secondary claim goes out with the primary payer's results: on an electronic claim, the primary's paid amount and its adjustments by group and reason code. The secondary payer applies its own rules and may pay all, part or none of the $72. Only what remains after the secondary's remittance is posted becomes the patient's balance. Billing the patient straight from the primary remittance would overstate what they owe and create a credit to refund later.

### Underpayment detection

Posting is also where underpayments surface. Suppose the practice's contract with this payer allows $175 for the visit, not $160. With the same $50 deductible and 20% coinsurance, the expected payment is $100: $175 minus $50 is $125, and 80% of $125 is $100. The payer paid $88, so the line is $12 short, and the patient's share is understated by $3 as well. Comparing each payment with the loaded fee schedule, rather than accepting the allowed amount the payer reports, is the only way to see this. Short-paid lines go to [denial and underpayment review](/services/denial-management/) with the contract rate attached.

## What happens to unapplied payments and credits?

Not every dollar lands neatly on a claim. Unapplied payments come from patient prepayments collected against an estimate, insurance payments without a matching claim, and payments posted to the wrong account or date of service. Each needs an owner and a decision: apply it, move it or refund it.

Credit balances follow when payments exceed what is owed, such as a duplicate payment or a prepayment larger than the patient's final share. They are reviewed before any refund, because some resolve when a pending adjustment or takeback posts. Credits that remain move to [A/R follow-up and refunds](/services/ar-management/).

In ConvergeFlow's posting stage, exceptions like these appear in the daily queue review with a named owner. Fees follow one of two models, dedicated staffing billed hourly or a percentage of collections, described on the [pricing page](/pricing/).
`;

export default body;
