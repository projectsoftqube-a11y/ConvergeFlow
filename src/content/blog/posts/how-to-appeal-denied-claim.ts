/* Post body from the ConvergeFlow blog pack (Markdown, without its H1 and publishing table). */
const body = `
**Quick answer:** To appeal a denied claim, read the denial reason, decide whether the claim needs a correction or a formal appeal, gather the supporting records, submit within the payer's deadline, follow up until a decision is issued, and record the outcome. Fixing the cause of repeat denials matters as much as winning individual appeals.

## What is denial management?

Denial management is the process of reviewing claims a payer has refused, recovering the payment where it is owed, and correcting the cause so the same denial does not recur.

It starts with knowing what kind of problem you have. A **rejection** never reached adjudication and only needs the data fixed and the claim resent. A **soft denial** can be resolved by sending what the payer asked for, such as an attachment or the primary plan's explanation of benefits. A **hard denial** is a decision the payer will not change without a formal appeal, such as a medical necessity or timely filing denial. Each needs a different route, and treating a soft denial as a full appeal wastes weeks. Practices short on time often hand this work to [denial management services](/services/denial-management/), but the process below is the same whoever does it.

## What do common denial codes mean?

Payers explain denials with claim adjustment reason codes on the remittance. A group code shows who is responsible: CO for a contractual obligation, PR for patient responsibility.

Two other group codes appear often: OA for other adjustments and PI for payer-initiated reductions. Each [claim adjustment reason code](/glossary/claim-adjustment-reason-code/) (CARC) may come with a [remittance advice remark code](/glossary/remittance-advice-remark-code/) (RARC) that adds detail, and X12 requires at least one remark code with CARC 16.

| Code | Meaning | Usual fix |
| --- | --- | --- |
| CO-16 | Claim lacks information or has an error | Correct the missing or invalid field and resubmit |
| OA-18 | Exact duplicate claim or service | Check claim status before resending |
| CO-29 | Filing deadline has passed | Appeal with proof of timely submission |
| CO-50 | Not considered medically necessary | Appeal with clinical documentation |
| CO-97 | Service is included in another service already paid | Review bundling rules and modifiers |
| PR-1 | Deductible amount | Bill the patient |

X12 limits CARC 18 to group code OA in most cases, though some remittances still show it as CO-18. Other reason codes you will see often:

| CARC | Meaning | Usual route |
| --- | --- | --- |
| 4 | Procedure code inconsistent with the modifier used | Corrected claim with the right modifier |
| 11 | Diagnosis inconsistent with the procedure | Review diagnosis coding against the record |
| 22 | May be covered by another payer under coordination of benefits | Bill the primary plan or update the order of benefits |
| 27 | Expenses incurred after coverage terminated | Re-verify coverage and bill the right plan |
| 197 | Precertification, authorization or notification absent | Appeal with the authorization, or follow the payer's process |

Dental remittances use the same codes when they arrive electronically, though many dental explanations of benefits use the payer's own wording.

## What are the steps to appeal a denied claim?

1. **Read the denial.** Find the reason code and remark on the remittance or explanation of benefits.
2. **Choose the route.** A data or coding error needs a corrected claim. A disagreement with the payer's decision needs an appeal.
3. **Gather evidence.** Clinical notes, X-rays or images, charting, the authorization number, proof of timely filing, and the verification record.
4. **Write the appeal.** State the patient, claim number and date of service, the reason for denial, why the decision should be reversed, and list what is attached.
5. **Submit on time, in the payer's format.** Use the payer portal or appeal form, and keep the confirmation.
6. **Follow up and record the result.** Check status on a set schedule. If the first level fails and the case is sound, go to the next level.

### Corrected claim or appeal?

| Situation | Route |
| --- | --- |
| Wrong member ID, name or date of birth | Fix the data and resend; often a rejection |
| Wrong code, modifier, tooth or surface | Corrected claim |
| Missing attachment or primary plan statement | Send what was requested |
| Payer disputes medical necessity | Appeal with clinical documentation |
| Claim filed late | Appeal with proof of timely submission |
| Service bundled into another | Check bundling edits; appeal only if a rule supports separate payment |

On medical claims, a corrected claim replaces the original. On the CMS-1500, box 22 carries resubmission code 7 and the original claim's reference number. Dental payers handle corrections in different ways, so follow each payer's instructions for marking a claim as corrected. Sending a correction as a brand-new claim is a common cause of duplicate denials.

For medical claims, bundling denials such as CO-97 often reflect National Correct Coding Initiative (NCCI) edits, which define pairs of codes that are not paid separately. Some pairs can be paid separately when an appropriate [modifier](/glossary/modifier/) applies and the record supports it; others never can. Our glossary entry on [unbundling](/glossary/unbundling/) explains why billing the parts of a bundled service separately is a compliance risk as well as a denial risk.

### What should an appeal letter include?

- **Identifiers.** Patient name, date of birth, member ID, claim number, date of service and the codes billed.
- **The denial.** The reason code, any remark code and the date of the remittance.
- **The request.** One plain sentence asking the payer to reconsider and pay the claim.
- **The argument.** Why the decision should change, tied to the record and, where possible, to the payer's own policy or plan language.
- **Enclosures.** A list of everything attached, such as notes, radiographs, charting, the authorization or proof of timely filing.
- **Contact.** Who at the practice can answer questions, and how to reach them.

Keep the letter to one page where you can. Reviewers read many appeals, and a clear request with a list of enclosures is easier to approve than a long narrative.

### What counts as proof of timely filing?

Payers usually accept an acceptance report from the clearinghouse or payer showing the original submission date, or a dated portal confirmation. A report that shows only that the claim left your system is weaker than one showing the payer received it. Keep acknowledgments and status responses for every claim; the [X12 276/277 claim status](/glossary/x12-276-277-claim-status/) transactions are one way to confirm where a claim stands, and the record they leave helps when a payer says a claim never arrived.

## How do appeal levels work?

Commercial and dental payers set their own levels and deadlines in the provider manual or contract, and many offer one or two internal levels. Medicaid programs follow state rules. Medicare fee-for-service has five levels, each with its own decision-maker and a filing window counted from receipt of the previous decision:

| Level | Stage | Who decides | Time to file |
| --- | --- | --- | --- |
| 1 | Redetermination | Medicare Administrative Contractor (MAC) | 120 days |
| 2 | Reconsideration | Qualified Independent Contractor (QIC) | 180 days |
| 3 | Hearing | Office of Medicare Hearings and Appeals (OMHA) | 60 days |
| 4 | Review | Medicare Appeals Council | 60 days |
| 5 | Judicial review | Federal district court | 60 days |

Levels 3 and 5 also require a minimum amount in controversy, which is adjusted each year. Move to the next level only when the case is sound and the amount justifies the work.

## How do you track appeals?

Every appeal needs a record, or deadlines are missed and the same denial is argued twice. A tracking log should hold:

- Claim number, patient, payer and date of service.
- Denial code, amount and remittance date.
- Route chosen, the date it was sent and the confirmation.
- The payer's deadline and the date of the next follow-up.
- Current level, status and outcome, including any amount recovered.
- The root cause, in a few words.

Review open appeals weekly, sorted by deadline. An appeal that nobody chases is just aging accounts receivable, so open appeals belong in the same queue as your [accounts receivable follow-up](/services/ar-management/), and recovered amounts belong in the monthly [revenue cycle KPIs](/resources/revenue-cycle-kpis/) you report.

## How do you stop repeat denials?

Group denials by reason, payer and location each month. Trace the top reason back to the step that caused it. Eligibility denials point to verification. Missing-information denials point to registration or claim review. Change that step, then watch whether the number falls.

Our article on [why dental claims get denied](/resources/dental-claim-denial-reasons/) maps the common reasons to the step that prevents each one, and the [prior authorization guide](/resources/prior-authorization-guide/) covers authorization denials. If you want an outside view of where your denials start, ConvergeFlow's [free revenue cycle assessment](/assessment/) reviews how your revenue cycle works today and gives you a written summary of what to fix first.

## Sources

- [CMS, Medicare fee-for-service appeals](https://www.cms.gov/medicare/appeals-grievances/fee-for-service): the five levels of Medicare Part A and B appeals and who decides each.
- [X12, claim adjustment reason codes](https://x12.org/codes/claim-adjustment-reason-codes): the meaning of CARCs and group codes, including the usage notes for codes 16 and 18.
- [X12, remittance advice remark codes](https://x12.org/codes/remittance-advice-remark-codes): the remark codes that explain a denial in more detail.
- [CMS-1500 claim form (PDF)](https://www.cms.gov/medicare/cms-forms/cms-forms/downloads/cms1500.pdf): the medical claim form, including the resubmission code field in box 22.
- [NUCC](https://www.nucc.org/): the committee that maintains the CMS-1500 and its completion instructions.
- [CMS, NCCI edits](https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits): the code-pair edits behind many bundling denials.

## Frequently asked questions

**How long does a practice have to appeal?**
Deadlines differ by payer and plan, and are often counted from the date of the denial. Check the remittance or provider manual.

**What is the difference between a corrected claim and an appeal?**
A corrected claim fixes an error in what was sent. An appeal asks the payer to reconsider its decision on a claim that was correct.

**Is every denial worth appealing?**
No. Weigh the amount, the strength of the documentation and the effort. Small denials with a repeating cause are better solved at the source.

**What is a soft denial?**
A temporary denial that can be resolved with more information, without a formal appeal.

**Should a practice call the payer before appealing?**
Often, yes. A call or portal message can confirm the reason, whether a simple correction is enough, and where the appeal must be sent. Record the call reference number and the representative's name.

## How ConvergeFlow helps

ConvergeFlow is a managed revenue cycle service for dental and medical practices. Our team works each denial to a documented resolution, keeps the payer references and dates, and reports denial trends weekly. [Get a free revenue cycle assessment](/assessment/).
`;

export default body;
