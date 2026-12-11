/* Post body from the ConvergeFlow blog pack (Markdown, without its H1 and publishing table). */
const body = `
**Quick answer:** Dental claims are most often denied for nine reasons: inactive coverage, frequency limits, missing attachments or narratives, incorrect patient or subscriber data, coding errors, waiting periods and plan exclusions, coordination of benefits problems, missed filing deadlines, and duplicate submissions. Most can be prevented before the claim is sent, through verification and a pre-submission review.

## What is the difference between a rejection and a denial?

A rejected claim never entered the payer's system because of a format or data error. It can be corrected and resent. A denied claim was processed and refused. It needs a corrected claim or an appeal, and it takes longer to resolve.

Rejections happen at two points. The [clearinghouse](/glossary/clearinghouse/) checks format and required fields before it forwards the claim, and the payer runs its own front-end edits when the claim arrives. A claim rejected at either point has not been adjudicated, so it is not a denial, but it still holds up payment until someone notices and fixes it. Automated [claim scrubbing](/glossary/claim-scrubbing/) catches missing or invalid fields. The rejections that get through usually involve data software cannot judge, such as a member ID that does not match the payer's file.

## What are the most common dental denial reasons?

| Denial reason | What causes it | How to prevent it |
| --- | --- | --- |
| Coverage not active | Plan terminated or not yet effective on the date of service | Verify eligibility within a few days of the visit |
| Frequency limit reached | A cleaning, exam or X-ray was done sooner than the plan allows | Check history and frequency limits during verification |
| Missing attachment or narrative | Crowns, build-ups, scaling and root planing, and implants often need X-rays, perio charts or a written reason | Attach documentation at submission, not after the denial |
| Patient or subscriber data error | Wrong member ID, date of birth, name spelling, or relationship to subscriber | Match the claim to the insurance card and the payer record |
| Coding error | Wrong CDT code, missing tooth number, surface or quadrant | Review each claim against the clinical note before sending |
| Waiting period or exclusion | Plan does not yet cover the service, or excludes it, such as a missing tooth clause | Record waiting periods and clauses during verification |
| Coordination of benefits | Payer needs to know which plan is primary, or needs the primary plan's payment statement | Confirm primary and secondary coverage up front |
| Timely filing | Claim arrived after the payer's deadline | Send claims within 24 to 48 hours of the visit |
| Duplicate claim | The same service was submitted twice | Check claim status before resubmitting |

Dental payers often explain a denial on a paper or portal explanation of benefits, in their own codes and wording. When the payment comes as an [electronic remittance advice](/glossary/electronic-remittance-advice/) in the X12 835 format, the reasons are mapped to standard [claim adjustment reason codes](/glossary/claim-adjustment-reason-code/) (CARCs). Two you will see on dental claims are CARC 119, a benefit maximum for the time period or occurrence has been reached, and CARC 252, an attachment or other documentation is required.

## What does each denial look like in practice?

### Coverage and eligibility

A patient changes jobs in March, and the old plan ends on the last day of February. The office still has the old card on file, so the April cleaning is billed to a plan that is no longer active. The claim comes back denied for expenses incurred after coverage terminated, CARC 27 on an electronic remittance. The fix is a new verification and a claim to the new plan, if there is one. The prevention is a check within a few days of every visit and one question at check-in: has anything changed with your insurance?

### Frequency limits and history

A new patient had a cleaning at another office five months ago. Your benefit check showed "one prophylaxis every six months," but nobody asked for service history, so the claim for D1110 is denied for frequency. Ask the payer for the date of the last service in each limited category and record it before the visit. If the procedure is still clinically needed, tell the patient in advance that the plan is unlikely to pay for it.

### Attachments and narratives

Payers commonly ask for supporting documentation on these procedures:

| Procedure | CDT code | What payers commonly ask for |
| --- | --- | --- |
| Crown, porcelain or ceramic | D2740 | Pre-operative radiograph and a narrative |
| Core buildup, including any pins | D2950 | Image showing remaining tooth structure, narrative |
| Scaling and root planing, four or more teeth per quadrant | D4341 | Periodontal charting with pocket depths, radiographs |
| Scaling and root planing, one to three teeth per quadrant | D4342 | Periodontal charting, radiographs |
| Implant body placement, endosteal | D6010 | Radiographs, date the tooth was lost |

Requirements vary by payer and plan, so keep a short reference of each major payer's attachment rules. Send the documentation with the claim. A claim sent without it usually comes back asking for it, which adds weeks.

### Coding errors

Current Dental Terminology (CDT) codes describe the procedure, but a dental claim also needs the right tooth number, surface, quadrant or arch. A D4341 billed without a quadrant, or a filling billed with surfaces that do not match the chart, will be denied or reduced. The CDT code set is updated every year, with changes taking effect on January 1, so deleted or revised codes need to be updated in the practice's fee schedule before the first claims of the year go out. Our article on [common CDT coding mistakes](/resources/cdt-coding-mistakes/) covers the errors that come up most, and our [dental coding service](/services/dental-coding/) page explains how coding review fits before submission.

### Coordination of benefits

A child is covered under both parents' plans, and the claim goes to the wrong plan first. The payer denies it because the care may be covered by another payer, CARC 22, and asks for the primary plan's explanation of benefits. Confirm the order of benefits at verification, send the primary claim first, then send the secondary claim with the primary's explanation of benefits attached. Our glossary entry on [coordination of benefits](/glossary/coordination-of-benefits/) explains how the order is set.

### Timely filing and duplicates

Every payer sets a [timely filing limit](/glossary/timely-filing-limit/), and some are much shorter than a year. The usual cause of a late claim is one held back for a missing attachment and then forgotten. Duplicates often follow a resend made because nobody checked claim status first, while the original was still in process. Daily submission and a status check before any resend prevent both.

## How do you prevent denials before submission?

1. Verify eligibility and benefits before the appointment.
2. Code from the clinical record, with tooth, surface and quadrant detail.
3. Attach X-rays, perio charts and narratives where the payer expects them.
4. Run a claim review, often called scrubbing, to catch missing fields.
5. Send claims daily and confirm the payer accepted them.

Most of this work happens in two places: verification before the visit, and claim review before submission. Our [dental insurance verification checklist](/resources/dental-insurance-verification-checklist/) lists what to confirm with the payer, and our [claims submission service](/services/claims-submission/) covers claim preparation, submission and status follow-up.

## What should happen after a denial?

Read the reason on the explanation of benefits. Decide whether the fix is a corrected claim or an appeal. Send it with supporting records, note the date, and follow up until the payer responds. Track denial reasons monthly; if one reason repeats, fix the step that causes it.

Our step-by-step guide on [how to appeal a denied claim](/resources/how-to-appeal-denied-claim/) covers the appeal itself. For tracking, a simple denial log is enough to start. Record the date, payer, procedure code, denial reason, root cause, owner, action taken and outcome. Reviewed monthly, it shows whether denials come from one payer, one procedure or one step at the front desk, and it gives you an honest [denial rate](/glossary/denial-rate/) to measure against.

Look at the log by payer as well as by reason. A reason that appears with only one payer often points to a rule you have not recorded, such as an attachment that payer always wants. A reason that appears across every payer points to a step inside the practice.

If denials keep rising and the cause is not clear, an outside review can help. ConvergeFlow's [free revenue cycle assessment](/assessment/) looks at how your revenue cycle works today, from verification to claim submission, and gives you a written summary of what to fix first.

## Sources

- [ADA, CDT code set](https://www.ada.org/publications/cdt): what CDT codes are, who maintains them and the annual update.
- [ADA, dental claim form](https://www.ada.org/publications/cdt/ada-dental-claim-form): the standard dental claim form, including tooth, surface and other coverage details.
- [X12, claim adjustment reason codes](https://x12.org/codes/claim-adjustment-reason-codes): the meaning of CARCs such as 22, 27, 119 and 252.
- [X12, remittance advice remark codes](https://x12.org/codes/remittance-advice-remark-codes): the remark codes that add detail to a denial.
- [ADA, dental insurance resources](https://www.ada.org/resources/practice/dental-insurance): guidance on working with dental benefit plans.

## Frequently asked questions

**Can a denied dental claim be resubmitted?**
Yes. Correct the error and send a corrected claim, or file an appeal with supporting documentation if you disagree with the decision.

**How long does a practice have to appeal?**
Deadlines vary by payer and plan. Check the explanation of benefits or the payer's provider manual and act well before the limit.

**Which dental procedures are denied most often?**
Procedures that need proof of necessity, such as crowns, core build-ups, scaling and root planing, and implants, attract the most documentation-related denials.

**What is a good denial rate?**
Many practices aim to keep denials below five percent of submitted claims. Your own trend over time is the more useful measure.

**Do rejected claims count toward the denial rate?**
No. A rejected claim was never processed, so it counts against the clean claim rate instead. Track both, because a rejection that is not fixed quickly can become a timely filing denial.

## How ConvergeFlow helps

ConvergeFlow is a managed revenue cycle service for dental and medical practices. Our specialists check each claim against the chart before it goes out, attach the required documentation, and follow every denial through to a documented resolution. [Get a free revenue cycle assessment](/assessment/).
`;

export default body;
