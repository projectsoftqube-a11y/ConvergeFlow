/* Post body from the ConvergeFlow blog pack (Markdown, without its H1 and publishing table). Expanded December 2026 to the content brief (docs/seo/content-brief.md). */
const body = `
**Quick answer:** The most common CDT coding mistakes are using an outdated code set, choosing a code that does not match the clinical record, leaving out tooth, surface or quadrant detail, confusing similar periodontal codes, sending claims without required documentation, and separating or combining procedures incorrectly. Each can be caught by comparing the claim with the clinical note before submission.

## What is CDT coding?

CDT stands for Current Dental Terminology. It is the code set maintained by the American Dental Association (ADA) for reporting dental procedures to payers. Each code begins with the letter D followed by four digits. The set is updated every year, with changes taking effect on January 1.

Codes are grouped into categories of service, which makes an out-of-place code easier to spot. Diagnostic codes sit in the D0100 to D0999 range, preventive codes in D1000 to D1999, restorative codes in D2000 to D2999, and periodontic codes in D4000 to D4999. CDT is the code set named under the Health Insurance Portability and Accountability Act (HIPAA) for dental procedures, so the same codes appear whether a claim goes out on the ADA paper form or as an electronic 837D. For how CDT compares with medical code sets, read [CPT, ICD-10, HCPCS and CDT explained](/resources/cpt-icd-10-hcpcs-cdt-explained/), or see the glossary entry for [CDT codes](/glossary/cdt-codes/).

## Which CDT mistakes cause the most problems?

**1. Using last year's codes.** Codes are added, revised and deleted each year. A deleted code will be rejected. Update software and fee schedules before January.

The code has to be valid for the date of service, not the date the claim is sent. A procedure done in December and billed in January still uses the old year's code. Treatment plans are the trap: a plan written last year with a code that has since been revised or deleted will carry the old code onto the claim unless someone updates it.

**2. Coding from habit, not from the record.** The code must describe what was done and documented. A comprehensive evaluation (D0150) and a periodic evaluation (D0120) are not interchangeable.

A comprehensive oral evaluation is a thorough evaluation, typically for a new patient, or for an established patient with a significant change in health or a long absence from care. A periodic oral evaluation is the routine recall exam for a patient of record. If the note reads like a recall visit, D0150 will not hold up, and many plans limit how often they pay D0150 to the same office. Build note templates so the code and the documentation are chosen together.

**3. Missing tooth, surface or quadrant.** Restorations need the tooth number and surfaces. Scaling and root planing needs the quadrant. A claim without them stalls.

Surfaces also decide the code itself. A posterior composite on the mesial, occlusal and distal surfaces is a three-surface restoration (D2393), not a two-surface one (D2392). If the claim lists three surfaces with a two-surface code, or the reverse, expect a rejection or payment at the lower level, a form of [downcoding](/glossary/downcoding/). The ADA claim form has separate fields for area of the oral cavity, tooth number and tooth surface, and payers check them against each other.

**4. Confusing periodontal codes.** Adult prophylaxis (D1110), scaling and root planing for four or more teeth per quadrant (D4341) or one to three teeth (D4342), and periodontal maintenance (D4910) have different requirements. Payers check the patient's history and perio charting.

| Code | What it reports | What payers usually look for |
| --- | --- | --- |
| D1110 | Adult prophylaxis | The cleaning frequency on the plan |
| D4341 | Scaling and root planing, four or more teeth per quadrant | Perio charting and radiographs showing disease |
| D4342 | Scaling and root planing, one to three teeth per quadrant | The same, for fewer teeth in the quadrant |
| D4910 | Periodontal maintenance | A history of active periodontal therapy |

Sequence matters. Periodontal maintenance follows active periodontal therapy, so a D4910 with no prior D4341 or D4342 on record invites a denial. Some plans also share one [frequency limitation](/glossary/frequency-limitation/) between prophylaxis and periodontal maintenance, so check it during verification, not after the visit. See also our page on [periodontics and endodontics billing](/dental-billing-services/periodontics-endodontics/).

**5. No supporting documentation.** Crowns (for example D2740) and core build-ups (D2950) are frequently reviewed. Send the X-ray and a short narrative explaining why the tooth needed the procedure.

A good narrative answers the reviewer's question in two or three sentences: what was wrong, why a filling would not do, and what the image shows. "Fractured lingual cusp on tooth 19, large existing restoration with recurrent decay, insufficient tooth structure for a direct restoration" says far more than "crown needed". The CDT descriptor makes clear that a build-up is not a filler used only to smooth out the preparation, so payers deny D2950 when the record does not show missing tooth structure. Check each payer's rules on how recent the radiograph must be and how attachments are sent.

**6. Unbundling or bundling incorrectly.** Billing separately for steps a payer treats as part of one procedure leads to denials. Combining distinct procedures loses legitimate payment.

Local anesthesia given for a filling or an extraction, for example, is generally treated as part of that procedure, so a separate charge for it is [unbundling](/glossary/unbundling/). The opposite mistake is just as costly: leaving a documented, necessary core build-up off a crown claim gives away payment the practice was entitled to.

**7. Coding to fit coverage.** Choosing a code because the plan pays for it, when the record supports a different one, is a compliance risk. Code what was done.

A common example is a plan with an alternate benefit provision that pays a posterior composite at the amalgam rate. The right response is to report the composite that was placed and explain the difference to the patient, not to change the code. The same applies to reporting a prophylaxis when periodontal maintenance was performed because the plan pays for D1110 more often. With Medicaid and other government programs, misreporting a service to get it paid can become a fraud issue, not just a denial.

## How can a practice catch coding errors before submission?

| Check | Question to ask |
| --- | --- |
| Record match | Does the code describe what the clinical note says? |
| Detail | Are tooth, surface, quadrant or arch filled in? |
| History | Does this conflict with a frequency limit or prior treatment? |
| Documentation | Does this payer expect an X-ray, chart or narrative? |
| Bundling | Is any line part of another procedure on the same claim? |
| Code set | Is the code valid for the date of service? |

### A worked example: crown and build-up on tooth 30

The chart shows tooth 30 with a fractured cusp under a large old filling. At the first visit the dentist places a core build-up and prepares the tooth for a porcelain or ceramic crown, which is seated two weeks later. Before the claim goes out, the reviewer checks:

- **Codes.** D2950 for the build-up and D2740 for the crown, both valid for their dates of service.
- **Dates.** The build-up is complete on the preparation date. Most dental payers expect the crown to be reported on the seat date, so confirm coverage is still active on that day.
- **Detail.** Tooth 30 on both lines. Crown codes do not need surfaces.
- **History.** No crown on tooth 30 within the plan's replacement interval, which is often five years.
- **Documentation.** A current pre-operative radiograph and a narrative naming the fracture and the lost tooth structure.
- **Patient portion.** The estimate reflects the plan's coverage for major services and the remaining annual maximum.

## How do coding errors show up on remittances?

On an electronic remittance, each denied or reduced line carries a [claim adjustment reason code](/glossary/claim-adjustment-reason-code/) that points back to the mistake. Paper explanations of benefits may use the plan's own wording instead.

| Mistake | Reason code often returned | What it means |
| --- | --- | --- |
| Deleted or outdated code | 181 | Procedure code was invalid on the date of service |
| Missing tooth, surface or quadrant | 16 | The claim lacks information or has a billing error |
| Missing X-ray or narrative | 252 | An attachment or other documentation is required |
| Unbundled procedure | 97 | The benefit is included in another service already adjudicated |

Track these codes by month. If the same one keeps returning, the fix belongs in a template, a fee schedule or a pre-submission check, not in another appeal. Our guide to [why dental claims get denied](/resources/dental-claim-denial-reasons/) covers the non-coding causes as well.

## How should a practice prepare for the annual code update?

- **Before January 1.** Read the year's additions, revisions and deletions, load new codes into the practice management system, add fees to every fee schedule, and retire deleted codes from templates and quick-entry buttons.
- **January.** Review open treatment plans for revised or deleted codes, and watch the first remittances for invalid-code denials.
If coding denials keep returning despite this, a [free revenue cycle assessment](/assessment/) reviews how claims are coded and prepared today and gives you a written summary of what to fix first. Our [dental coding and claim preparation service](/services/dental-coding/) describes how that review works day to day.

## Sources

- [ADA, CDT code set](https://www.ada.org/publications/cdt): what CDT is and its annual update.
- [ADA, dental claim form](https://www.ada.org/publications/cdt/ada-dental-claim-form): the claim form and its fields for area of the oral cavity, tooth number and surface.
- [ADA, dental insurance resources](https://www.ada.org/resources/practice/dental-insurance): ADA guidance for practices on dental benefit plans and claims.
- [X12, claim adjustment reason codes](https://x12.org/codes/claim-adjustment-reason-codes): the meaning of the reason codes in the remittance table.
- [HHS OIG, compliance guidance](https://www.oig.hhs.gov/compliance/compliance-guidance/): compliance program guidance from the Office of Inspector General, including accurate billing.

## Frequently asked questions

**How often do CDT codes change?**
Every year. Changes take effect on January 1.

**What is the difference between CDT and CPT codes?**
CDT codes report dental procedures and are maintained by the American Dental Association. CPT codes report medical procedures and are maintained by the American Medical Association.

**Can a dental practice bill medical insurance?**
Sometimes, for procedures that are medically necessary, such as certain oral surgery, trauma care and sleep apnea appliances. Those claims use medical code sets and need diagnosis codes.

**Who is responsible for coding accuracy?**
The treating provider is responsible for the claim, even when someone else prepares it.

**Is a core build-up always billed with a crown?**
No. D2950 is reported only when the record shows a build-up was needed to retain the crown because tooth structure was missing. Material used only to fill undercuts or smooth the preparation is part of the crown.

## How ConvergeFlow helps

ConvergeFlow is a managed revenue cycle service for dental and medical practices. Our coding and claim specialists check codes, tooth and surface detail, and attachments against the chart before each claim is sent. [Get a free revenue cycle assessment](/assessment/).
`;

export default body;
