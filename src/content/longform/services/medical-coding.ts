/** In-depth section for /services/medical-coding/ (SEO action plan X1). */
export const heading = { eyebrow: "In depth", title: "How documentation decides", accent: "every line of the claim." };

const body = `
## What does the note have to show for each code?

A medical claim makes three statements about an encounter: what was done (CPT or HCPCS Level II), why it was done (ICD-10-CM), and anything about the circumstances that changes payment (modifiers, units, place of service). Each has to be traceable to the provider's documentation for that date. CPT changes take effect each January 1, ICD-10-CM each October 1, and HCPCS Level II updates quarterly, so the code set in effect on the date of service applies.

### Office visits: medical decision making or time

Office and outpatient evaluation and management (E/M) visits, CPT 99202 to 99215, are leveled by medical decision making (MDM) or by the provider's total time on the date of the encounter. History and exam must be medically appropriate but no longer set the level. MDM has three elements: the number and complexity of problems addressed, the data reviewed and analyzed, and the risk of patient management; two of the three must meet the level. For an established patient, 99214 needs moderate MDM or at least 30 minutes of total time, and 99213 low MDM or at least 20 minutes. When time is used, the note states the total. Medicare reports prolonged office time with its own HCPCS code, G2212, instead of CPT 99417.

### Diagnoses: specificity and certainty

[ICD-10-CM](/glossary/icd-10-cm/) codes are assigned to the specificity the note documents: laterality, type, cause and, for injuries, the seventh character for the episode of care. Type 2 diabetes is E11.9 only when no complications are documented; documented hyperglycemia is E11.65, and diabetic chronic kidney disease is E11.22 with an additional code for the stage. In outpatient care, diagnoses written as "probable", "suspected" or "rule out" are not coded as confirmed; the symptoms are coded instead, as the official coding guidelines published with the code set by the [CDC's National Center for Health Statistics](https://www.cdc.gov/nchs/icd/icd-10-cm/index.html) direct. Each service line points to the diagnosis it treats, in box 24E of the CMS-1500.

## Which modifiers change how a line is paid?

A [modifier](/glossary/modifier/) adds information a code cannot carry. It does not make an unsupported service billable; it explains why a service that looks bundled or duplicated is separate, or how it was delivered.

| Modifier | What it reports | When it applies |
| --- | --- | --- |
| 25 | Significant, separately identifiable E/M on the day of a procedure | A separate problem managed beyond the procedure's own evaluation |
| 59 | Distinct procedural service | Normally bundled procedures at a separate site or session |
| XE, XS, XP, XU | Separate encounter, structure or practitioner, or unusual non-overlapping service | More specific alternatives to 59 |
| RT, LT, 50 | Right side, left side, bilateral | Procedures on paired body parts |
| 26, TC | Professional or technical component | Tests split between provider and facility |

CPT reserves 59 for cases no more descriptive modifier fits, and Medicare accepts the X modifiers for that purpose. Some payers want RT and LT on separate lines rather than modifier 50, and telehealth modifiers and place of service rules vary by payer. The modifier comes from the documentation, then is checked against the payer's policy.

## How do NCCI edits affect code selection?

The National Correct Coding Initiative (NCCI) is the set of edits the Centers for Medicare & Medicaid Services (CMS) uses to stop incorrect code combinations on Medicare claims; state Medicaid programs apply a Medicaid version, and many commercial payers run similar logic. There are two main types ([CMS NCCI edits](https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits)):

- **Procedure-to-procedure (PTP) edits.** Code pairs that should not be reported together for the same patient, provider and date. Each pair carries a modifier indicator: 0 means never together, 1 means a modifier can bypass the edit when the documentation supports a separate site or session, and 9 means the edit does not apply.
- **Medically unlikely edits (MUEs).** The most units of a code normally reported for one patient on one date. Lines that exceed the limit are denied.

The edits are updated quarterly, so a pair that passed last year can fail now. Adding a modifier only to get past an edit, without documentation of a separate site or session, is [unbundling](/glossary/unbundling/), a pattern compliance reviews look for.

## Worked example: a knee injection and a diabetes follow-up

An established patient with primary osteoarthritis of the right knee comes in for a scheduled corticosteroid injection. During the visit the physician also reviews worsening type 2 diabetes, documents hyperglycemia on recent labs and changes the medication, documenting both problems.

| Line | Code | Diagnosis | Why |
| --- | --- | --- | --- |
| 1 | 99214-25 | E11.65 | Separate problem; moderate MDM from a worsening chronic illness and prescription drug management |
| 2 | 20610-RT | M17.11 | Major joint injection, right knee, without ultrasound guidance |
| 3 | J3301, 4 units | M17.11 | Triamcinolone acetonide 40 mg, billed per 10 mg |

The injection (20610) has a zero-day global period, so the evaluation that leads to the decision to inject is part of the procedure. The E/M line is billable only because the diabetes management is significant and separately identifiable, which is what modifier 25 asserts and the note must show. Had the patient come only for the planned injection, there would be no E/M line. Had ultrasound guidance been used, with the image recorded and reported, the procedure would be 20611, and the separate ultrasound guidance code would not be reported with it. Drug units must match the dose given, and Medicaid programs and many commercial payers also require the National Drug Code for drugs given in the office. Place of service 11 (office) applies throughout.

When the note leaves a gap, such as missing laterality or no documented reason for the separate visit, the coder sends the provider a query rather than choosing for them. The explainer on [CPT, ICD-10, HCPCS and CDT](/resources/cpt-icd-10-hcpcs-cdt-explained/) introduces the code sets, coded claims move on to [claims submission](/services/claims-submission/), and the wider service is described under [medical billing services](/medical-billing-services/). Coding and charge entry is one of the stages a practice can choose; how fees for it are set, either dedicated staffing billed hourly or a percentage of collections agreed in a written proposal, is explained on the [pricing page](/pricing/).
`;

export default body;
