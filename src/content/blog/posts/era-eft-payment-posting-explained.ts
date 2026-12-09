/* Post body from the ConvergeFlow blog pack (Markdown, without its H1 and publishing table). */
const body = `
**Quick answer:** An ERA (electronic remittance advice) is the payer's electronic explanation of how a claim was paid. An EFT (electronic funds transfer) is the payment itself, sent to the practice's bank. Payment posting is the step where each payment and adjustment is recorded against the right patient and claim, and reconciliation confirms that what was posted matches what reached the bank.

## What is the difference between an ERA and an EOB?

Both explain a payer's decision on a claim. An explanation of benefits is the paper or PDF version. An ERA is the electronic version, which practice software can read and post automatically.

## Which electronic transactions sit behind a claim?

| Transaction | Purpose |
| --- | --- |
| 270 / 271 | Eligibility question and the payer's answer |
| 837P | Professional (medical) claim |
| 837D | Dental claim |
| 276 / 277 | Claim status question and answer |
| 835 | Electronic remittance advice (ERA) |

## How does payment posting work?

1. The ERA arrives through the clearinghouse or payer portal.
2. Payments, contractual adjustments and patient responsibility are posted to each claim line.
3. Denied or reduced lines are flagged for follow-up.
4. Any remaining balance is sent to a secondary plan or billed to the patient.
5. Posted totals are reconciled to the bank deposit.

Where no ERA exists, staff post manually from the paper explanation of benefits.

## Why does accurate posting matter?

Posting is where problems become visible. A payment lower than the contracted rate, a denial hidden inside a paid claim, or a balance wrongly written off will pass unnoticed if posting is rushed. Accurate posting also keeps patient statements correct.

## How do you catch underpayments?

Compare each payment with the payer's contracted fee for that code. Flag differences, group them by payer, and dispute patterns, not just single claims. Review adjustment codes monthly to confirm that write-offs are legitimate.

## How does a practice set up ERA and EFT?

Enroll with each payer, usually through the payer portal, the clearinghouse or CAQH. Enrollment takes from a few days to a few weeks. Confirm the first deposits and remittances match before turning off paper.

## Frequently asked questions

**What is an 835 file?**
It is the standard electronic format for a remittance advice, the ERA.

**How long does payment posting take?**
Electronic remittances can be posted the day they arrive. Daily posting keeps balances and reports current.

**What is a contractual adjustment?**
The difference between the practice's fee and the amount agreed with the payer. It is written off, not billed to the patient.

**What is a virtual credit card payment?**
Some payers pay by a single-use card number, which carries processing fees. Practices can usually opt out and request EFT instead.

## How ConvergeFlow helps

ConvergeFlow is a managed revenue cycle service for dental and medical practices. Our payment specialists post remittances, flag short payments and denials for follow-up, and reconcile accounts to a documented resolution. [Get a free revenue cycle assessment](/assessment/).
`;

export default body;
