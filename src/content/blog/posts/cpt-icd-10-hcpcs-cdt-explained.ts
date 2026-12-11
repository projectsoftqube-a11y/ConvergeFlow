/* Post body from the ConvergeFlow blog pack (Markdown, without its H1 and publishing table). Expanded December 2026 to the content brief (docs/seo/content-brief.md). */
const body = `
**Quick answer:** CPT codes describe the medical procedures and services a provider performed. ICD-10-CM codes describe the diagnosis, which explains why the service was needed. HCPCS Level II codes cover supplies, equipment, drugs and some services not in CPT. CDT codes describe dental procedures. A medical claim pairs procedure and diagnosis codes; a dental claim is built on CDT codes.

## How do the four code sets compare?

Four code sets cover almost everything a US practice bills. Each has a different owner: the American Medical Association (AMA) for CPT, the National Center for Health Statistics (NCHS) with the Centers for Medicare and Medicaid Services (CMS) for ICD-10-CM, CMS for HCPCS Level II, and the American Dental Association (ADA) for CDT. All four are standard code sets under the Health Insurance Portability and Accountability Act (HIPAA), so payers expect the right set in the right place on every electronic claim.

| Code set | What it reports | Maintained by | Format | Example |
| --- | --- | --- | --- | --- |
| CPT | Medical procedures and services | American Medical Association | Five characters, usually five digits | 99213, an established patient office visit |
| ICD-10-CM | Diagnoses | National Center for Health Statistics, with CMS | Three to seven characters, starting with a letter | E11.9, type 2 diabetes without complications |
| HCPCS Level II | Supplies, equipment, drugs, some services | Centers for Medicare and Medicaid Services | One letter and four digits | E0601, a CPAP device |
| CDT | Dental procedures | American Dental Association | D and four digits | D1110, adult prophylaxis |

Put simply, CPT and HCPCS Level II say what was done or supplied, ICD-10-CM says why, and CDT says what was done in dentistry.

## What does each code set cover?

### CPT

Current Procedural Terminology (CPT) is maintained by the AMA, whose CPT Editorial Panel reviews requests for new and revised codes. Category I codes, the five-digit codes on most claims, cover evaluation and management, anesthesia, surgery, radiology, pathology and laboratory, and medicine. Category II codes are optional tracking codes for performance measurement, written as four digits and the letter F. Category III codes are temporary codes for emerging technology and services, written as four digits and the letter T. That is why the format is five characters, usually five digits.

Office visits show how much a code depends on documentation. 99213 reports an office or outpatient visit for an established patient, and the visit level is chosen by the medical decision making involved or by the total time spent on the date of the encounter. A note that supports 99213 shows what the provider considered and decided, not just that the patient was seen. See the glossary entry for [CPT codes](/glossary/cpt-codes/).

### ICD-10-CM

The International Classification of Diseases, Tenth Revision, Clinical Modification (ICD-10-CM) is the US diagnosis code set. NCHS, part of the Centers for Disease Control and Prevention, maintains it with CMS. Codes have three to seven characters. The first is a letter, the first three form the category, and later characters add detail such as cause, body site, severity and laterality. Many injury codes take a seventh character for the encounter, such as A for the initial encounter, and a placeholder X fills empty positions when a seventh character is needed.

Specificity is the point. E11.9 means type 2 diabetes mellitus without complications. If the record documents a complication, a more specific code is expected. Payers compare the diagnosis with the service to judge medical necessity, so a vague diagnosis can sink an otherwise valid claim. More in the glossary entry for [ICD-10-CM](/glossary/icd-10-cm/).

### HCPCS Level II

The Healthcare Common Procedure Coding System (HCPCS) has two levels. Level I is CPT. Level II, maintained by CMS, covers items and services that CPT does not, such as durable medical equipment, supplies, drugs given in the office and ambulance services. Each code is a letter followed by four digits, and the letter points to the category: E codes for durable medical equipment such as a CPAP device (E0601), J codes for drugs given other than by mouth, and L codes for orthotics and prosthetics. CDT codes appear within HCPCS Level II as its D series. Level II also includes modifiers, such as LT and RT for the left and right side of the body.

### CDT

Current Dental Terminology (CDT) is the ADA's code set for dental procedures. Each code is D plus four digits, grouped into categories of service such as diagnostic, preventive, restorative, endodontics, periodontics, prosthodontics, implant services, oral and maxillofacial surgery, orthodontics and adjunctive general services. D1110, adult prophylaxis, sits in the preventive range. Dental claims add tooth numbers, surfaces and quadrants, and those details often decide whether the claim pays. Our article on [common CDT coding mistakes](/resources/cdt-coding-mistakes/) shows where that goes wrong.

## How do the codes work together on a claim?

On a medical claim, each procedure code is linked to at least one diagnosis code. The link tells the payer why the service was medically necessary. If the diagnosis does not support the procedure, the claim can be denied.

On the CMS-1500 paper claim and its electronic equivalent, the 837P, diagnosis codes are listed once for the whole claim, up to twelve lettered A to L, and each service line points to the diagnoses that support it. Take a patient with type 2 diabetes seen for a routine follow-up. E11.9 goes in the diagnosis list as A, and the visit, 99213, goes on line 1 with a pointer to A. Each pairing is a statement that the service was needed for that condition.

Modifiers are two-character additions to a procedure code that give extra detail, such as a service performed on the left or right side, or a separate service on the same day.

If the same provider also performs a minor procedure at that visit, the office visit may need modifier 25 to show it was a significant, separately identifiable service, and the documentation has to support that. Medicare's National Correct Coding Initiative (NCCI) edits flag code pairs that should not normally be billed together by the same provider for the same patient on the same day, and many commercial payers apply similar edits. Modifier 59 can show that two services were distinct, but only when the record supports it. The glossary explains [how modifiers work](/glossary/modifier/).

Dental claims use CDT codes with tooth numbers, surfaces and quadrants. Diagnosis codes are usually needed only when a dental service is billed to a medical plan or when a payer asks for them.

When a dental practice bills a medical plan, for example for trauma or certain oral surgery, the claim usually goes on the CMS-1500 or 837P with CPT and ICD-10-CM codes, following that medical payer's rules.

## Why does coding accuracy matter?

Codes decide what is paid. An incorrect or unsupported code can cause a denial, an underpayment, or a repayment demand after an audit. Coding must reflect what is in the clinical record.

| Error | What it means | Typical result |
| --- | --- | --- |
| Upcoding | Reporting a higher level than the record supports | Overpayment and audit risk |
| Downcoding | Reporting a lower level than the record supports | Lost revenue |
| Unbundling | Billing parts of one procedure separately | Line denied or payment recovered |
| Unsupported diagnosis | Diagnosis does not justify the service | Medical necessity denial |
| Outdated code | Code not valid on the date of service | Rejection |

The glossary covers [upcoding](/glossary/upcoding/) and [unbundling](/glossary/unbundling/) in more detail. The pattern behind most of these errors is the same: the code was chosen before the documentation was read, or the documentation never said enough.

## How often do the code sets change?

- CPT: updated annually, effective January 1.
- CDT: updated annually, effective January 1.
- ICD-10-CM: updated annually, effective October 1, with occasional April 1 updates.
- HCPCS Level II: updated quarterly.

Practices should update their software, charge lists and templates ahead of each effective date.

The code that counts is the one valid on the date of service. A claim for a September visit sent in October still uses the September ICD-10-CM codes, even though the new set has taken effect. Before each update, load the new codes, retire deleted ones from templates and charge lists, add fees for new codes, and brief providers on changes to the codes they use most.

If coding questions keep turning into denials, a [free revenue cycle assessment](/assessment/) reviews how charges are coded and entered today and gives you a written summary of what to fix first. Our [medical coding and charge entry service](/services/medical-coding/) and [dental coding service](/services/dental-coding/) describe how specialists check codes against the record before claims go out.

## Sources

- [AMA, CPT overview and code approval](https://www.ama-assn.org/practice-management/cpt/cpt-overview-and-code-approval): who maintains CPT, its categories and how codes are approved.
- [CDC NCHS, ICD-10-CM](https://www.cdc.gov/nchs/icd/icd-10-cm/index.html): the US diagnosis code set and its annual updates.
- [CMS, ICD-10](https://www.cms.gov/medicare/coding-billing/icd-10-codes): ICD-10-CM and ICD-10-PCS and the update files.
- [CMS, HCPCS](https://www.cms.gov/medicare/coding-billing/healthcare-common-procedure-system): HCPCS Level I and Level II and the quarterly updates.
- [ADA, CDT code set](https://www.ada.org/publications/cdt): what CDT is and its annual update.
- [CMS, NCCI edits](https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits): the code pair edits that limit billing certain procedures together.

## Frequently asked questions

**What is the difference between CPT and HCPCS?**
CPT is also known as HCPCS Level I and covers procedures and services. HCPCS Level II covers items such as supplies, equipment and drugs.

**What is the difference between ICD-10-CM and ICD-10-PCS?**
ICD-10-CM reports diagnoses in all settings. ICD-10-PCS reports procedures for hospital inpatient stays.

**Do dental practices use ICD-10 codes?**
Sometimes. They are needed when billing a medical plan for dental services and when a dental payer requires a diagnosis.

**Who can assign codes?**
Providers and trained coders. Many coders hold credentials such as Certified Professional Coder.

**Can CPT and HCPCS Level II codes appear on the same claim?**
Yes. A medical claim can carry a CPT code for a procedure and a HCPCS Level II code for a supply or drug used during it, each linked to a diagnosis.

## How ConvergeFlow helps

ConvergeFlow is a managed revenue cycle service for dental and medical practices. Our coding and claim specialists review documentation, confirm the codes are supported by the record, and prepare clean claims. [Get a free revenue cycle assessment](/assessment/).
`;

export default body;
