/** In-depth section for /services/prior-authorization/ (SEO action plan X1). */
export const heading = { eyebrow: "In depth", title: "What a complete request", accent: "looks like to the payer." };

const body = `
## How do you know a service needs approval?

There is no single list. Whether a service needs [prior authorization](/glossary/prior-authorization/) depends on the payer, the plan product, the procedure code, the place of service and sometimes the provider. The same MRI can need approval under one employer plan and not under another plan from the same payer, and a service that needs nothing in the office can need approval in an outpatient hospital department.

On the medical side, Medicare Advantage, Medicaid managed care and commercial plans each publish their own requirement lists, and many commercial plans hand imaging, therapy or specialty drugs to a separate benefit manager with its own portal and criteria. Original Medicare requires prior authorization for a narrower set of services. On the dental side, most plans do not require approval for routine care. They offer a voluntary [predetermination](/glossary/predetermination/) instead, an estimate of what they would pay for a proposed treatment plan. Some dental programs, including many state Medicaid dental programs, do require approval for listed procedures such as [orthodontic treatment](/dental-billing-services/orthodontics/).

Because the lists change, the requirement is checked for each planned service against the current plan rules, at the same time as [eligibility and benefits verification](/services/eligibility-verification/), and checked again if the code, the date or the site of care changes.

## What goes into a complete request?

Most delays come from requests that arrive incomplete. A reviewer compares the request with the payer's clinical criteria, and anything the criteria ask for that the request does not show becomes a pend, a request for more information, or a denial.

| Element | Medical example | Dental example |
| --- | --- | --- |
| Procedure code | CPT 72148, lumbar spine MRI without contrast | CDT D2740, porcelain/ceramic crown |
| Diagnosis or findings | ICD-10-CM M54.16, lumbar radiculopathy | Fractured cusp, tooth 19 |
| Clinical support | Symptom duration, treatment tried, exam findings | Radiograph, photo, narrative |
| Provider and site | Ordering provider and imaging facility | Treating dentist and office |
| Dates | Requested service window | Planned treatment date |

### Worked example: a lumbar MRI

A primary care physician orders an MRI of the lumbar spine without contrast (CPT 72148) for a patient with low back pain radiating down one leg, coded M54.16 (radiculopathy, lumbar region). The patient's commercial plan sends imaging requests to a radiology benefit manager.

The benefit manager's criteria typically ask how long the symptoms have lasted, which conservative treatment was tried and for how long, and whether there are neurological findings or warning signs. If the office note says "back pain, ordering MRI" and nothing more, the request will pend for records or be denied, even when the scan is appropriate. A complete request points to the parts of the note that answer each criterion: onset date, weeks of physical therapy and medication, exam findings, and why the result will change management. If the payer still denies, many plans offer a peer-to-peer review between the ordering physician and the payer's reviewer before a formal appeal.

The approval that comes back is specific. It names the approved code, the units, the valid dates and often the rendering facility. If the radiologist decides on the day to add contrast, the study becomes 72158 (without contrast, followed by contrast) and no longer matches the approval. If the patient moves the scan to a different imaging center, the approval may not follow. Either change needs the authorization updated, ideally before the service, because changes after the fact are at the payer's discretion.

## How are requests sent, and what is changing?

The HIPAA standard for prior authorization is the X12 278 request and response, but many payers still take requests mainly through their portals, with fax and phone for the rest. Whichever channel is used, the record that matters is the same: what was sent, when, under which reference number, and what the payer decided.

The Centers for Medicare & Medicaid Services (CMS) Interoperability and Prior Authorization final rule ([CMS-0057-F](https://www.cms.gov/cms-interoperability-and-prior-authorization-final-rule-cms-0057-f)) changes the timing for part of the market. Since January 2026, Medicare Advantage organizations and state Medicaid and Children's Health Insurance Program (CHIP) agencies, including their managed care plans, must decide standard requests within seven calendar days and expedited requests within 72 hours, and must give a specific reason when they deny one. From 2027, those payers and certain Marketplace plans must also offer an electronic prior authorization interface. The rule does not cover drugs and does not apply to employer-sponsored plans, so practices will keep running several processes side by side.

## What happens after the decision?

An approval is only useful if the service delivered matches it. Before the appointment, the scheduled service is compared with the approval:

- **Code.** The approved procedure code matches what is planned.
- **Units or visits.** A partial approval, such as six of twelve requested therapy visits, is tracked so an extension is requested before the last approved visit, not after it.
- **Dates.** The service falls inside the valid dates; a rescheduled visit can fall outside them.
- **Provider and site.** The rendering provider and location match the approval.

The reference number then goes on the claim: box 23 of the CMS-1500 for medical claims, and the predetermination/preauthorization number field on the ADA dental claim form. A claim sent without it, or with a number that does not match the billed service, can be denied even though approval was obtained. Payers report these with X12 claim adjustment reason codes (CARCs) such as 197, for an absent authorization, and 15, for an authorization number that is missing, invalid or does not apply to the billed service. Most are fixable with a corrected claim through [denial management](/services/denial-management/). The [prior authorization guide](/resources/prior-authorization-guide/) covers how to set up the process in-house.

Authorization work is often scoped together with eligibility verification, since the requirement is found during the benefits check. How fees for these stages are set, either dedicated staffing billed hourly or a percentage of collections agreed in a written proposal, is explained on the [pricing page](/pricing/).
`;

export default body;
