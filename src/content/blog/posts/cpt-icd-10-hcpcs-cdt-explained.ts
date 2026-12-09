/* Post body from the ConvergeFlow blog pack (Markdown, without its H1 and publishing table). */
const body = `
**Quick answer:** CPT codes describe the medical procedures and services a provider performed. ICD-10-CM codes describe the patient's diagnosis, which explains why the service was needed. HCPCS Level II codes describe supplies, equipment, drugs and some services not covered by CPT. CDT codes describe dental procedures. A medical claim pairs procedure codes with diagnosis codes; a dental claim is built on CDT codes.

## How do the four code sets compare?

| Code set | What it reports | Maintained by | Format | Example |
| --- | --- | --- | --- | --- |
| CPT | Medical procedures and services | American Medical Association | Five characters, usually five digits | 99213, an established patient office visit |
| ICD-10-CM | Diagnoses | National Center for Health Statistics, with CMS | Three to seven characters, starting with a letter | E11.9, type 2 diabetes without complications |
| HCPCS Level II | Supplies, equipment, drugs, some services | Centers for Medicare and Medicaid Services | One letter and four digits | E0601, a CPAP device |
| CDT | Dental procedures | American Dental Association | D and four digits | D1110, adult prophylaxis |

## How do the codes work together on a claim?

On a medical claim, each procedure code is linked to at least one diagnosis code. The link tells the payer why the service was medically necessary. If the diagnosis does not support the procedure, the claim can be denied.

Modifiers are two-character additions to a procedure code that give extra detail, such as a service performed on the left or right side, or a separate service on the same day.

Dental claims use CDT codes with tooth numbers, surfaces and quadrants. Diagnosis codes are usually needed only when a dental service is billed to a medical plan or when a payer asks for them.

## Why does coding accuracy matter?

Codes decide what is paid. An incorrect or unsupported code can cause a denial, an underpayment, or a repayment demand after an audit. Coding must reflect what is in the clinical record.

## How often do the code sets change?

- CPT: updated annually, effective January 1.
- CDT: updated annually, effective January 1.
- ICD-10-CM: updated annually, effective October 1, with occasional April 1 updates.
- HCPCS Level II: updated quarterly.

Practices should update their software, charge lists and templates ahead of each effective date.

## Frequently asked questions

**What is the difference between CPT and HCPCS?**
CPT is also known as HCPCS Level I and covers procedures and services. HCPCS Level II covers items such as supplies, equipment and drugs.

**What is the difference between ICD-10-CM and ICD-10-PCS?**
ICD-10-CM reports diagnoses in all settings. ICD-10-PCS reports procedures for hospital inpatient stays.

**Do dental practices use ICD-10 codes?**
Sometimes. They are needed when billing a medical plan for dental services and when a dental payer requires a diagnosis.

**Who can assign codes?**
Providers and trained coders. Many coders hold credentials such as Certified Professional Coder.

## How ConvergeFlow helps

ConvergeFlow is a managed revenue cycle service for dental and medical practices. Our coding and claim specialists review documentation, confirm the codes are supported by the record, and prepare clean claims. [Get a free revenue cycle assessment](/assessment/).
`;

export default body;
