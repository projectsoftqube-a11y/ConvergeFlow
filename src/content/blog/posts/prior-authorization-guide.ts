/* Post body from the ConvergeFlow blog pack (Markdown, without its H1 and publishing table). Expanded December 2026 to the content brief (docs/seo/content-brief.md). The seven steps must stay the first numbered list: the HowTo schema is built from it. */
const body = `
**Quick answer:** Prior authorization is a payer's approval that must be obtained before certain services are provided. Practices reduce delays by checking authorization requirements during insurance verification, submitting complete clinical documentation the first time, tracking every request to a decision, and recording the authorization number on the claim.

## What is prior authorization?

Prior authorization, also called pre-authorization or pre-certification, is a requirement that the provider get the payer's approval before delivering a service, drug or device. If the approval is missing, the payer can deny the claim even when the care was appropriate.

Payers use it to review medical necessity, and sometimes the site of care, for services they consider costly or prone to overuse. Common examples on the medical side include advanced imaging, some surgeries, durable medical equipment, specialty drugs and ongoing therapy visits. Requirements differ by payer and by plan, and the same service can need approval under one employer's plan and not under another's. That is why the check belongs in [eligibility and benefits verification](/services/eligibility-verification/), before the visit is confirmed, rather than at claim time. The glossary entry for [prior authorization](/glossary/prior-authorization/) covers the related terms.

## Is dental pre-determination the same thing?

No. A dental pre-determination, or pre-treatment estimate, is usually voluntary. The practice sends the treatment plan and the payer replies with an estimate of what it will pay. It helps the patient plan for costs on larger treatment such as crowns, bridges and implants. Some dental plans do require pre-authorization for specific procedures, so check the plan.

| | Prior authorization | Dental pre-determination |
| --- | --- | --- |
| Required? | Often mandatory for listed services | Usually optional |
| Purpose | Approval of medical necessity | Estimate of benefits |
| If skipped | Claim may be denied | Patient portion is less certain |
| Guarantee of payment | No | No |

In dentistry, both predetermination and pre-authorization requests use the American Dental Association (ADA) dental claim form. Instead of marking it as a statement of actual services, the office marks it as a request for predetermination or preauthorization and lists the planned procedure codes, tooth numbers and fees. The response usually gives an estimated payment and a reminder that the final amount depends on eligibility and remaining benefits when the work is done, and some plans attach an expiry date. Because an estimate is not a promise, re-check eligibility, deductible and remaining annual maximum before treatment starts, especially when a new plan year begins in between. More in the glossary entry for [predetermination](/glossary/predetermination/).

Mandatory dental authorization is common in state Medicaid dental programs, which often require approval for services such as orthodontic treatment. Some commercial dental plans require it for specific major procedures.

## Why do authorizations get delayed or denied?

- The requirement was not identified before the visit.
- Clinical notes, images or test results were missing.
- The request used the wrong procedure or diagnosis code.
- No one followed up after submission.
- The approval expired, or covered a different service or date than the one delivered.
- The request went to the health plan when a separate company reviews that service, such as imaging or therapy, on the plan's behalf.
- The provider, facility or place of service on the claim did not match the approval.

## What should a complete request include?

- **Patient and plan.** Name, date of birth, member ID and group number exactly as the payer holds them.
- **Providers.** Ordering and rendering provider names and National Provider Identifiers (NPIs), and the facility if the service happens elsewhere.
- **Service.** The CPT, HCPCS Level II or CDT procedure codes, the number of units or visits, and the planned dates.
- **Diagnosis.** ICD-10-CM codes that match the clinical notes and explain the need.
- **Clinical support.** Recent notes, imaging or test results, and what has already been tried, such as medication or physical therapy.
- **Urgency.** Whether the request is urgent, with the clinical reason, because urgent requests run on shorter clocks.

For dental requests, add current radiographs, periodontal charting where relevant, and a short narrative explaining why the treatment is needed. If the code sets are unfamiliar, [CPT, ICD-10, HCPCS and CDT explained](/resources/cpt-icd-10-hcpcs-cdt-explained/) sets out what each one reports.

## How can a practice reduce delays?

1. **Check requirements at verification.** Ask whether the planned service needs authorization for this plan, and which organization reviews it.
2. **Keep a payer list.** Record which services each major payer requires approval for, and update it quarterly, because payers change their lists during the year.
3. **Submit complete requests.** Include codes, clinical notes and supporting records the first time.
4. **Use electronic submission** through the payer portal where it is offered.
5. **Track every request.** Record the submission date, reference number and expected decision date, and follow up before the appointment.
6. **Confirm the details of the approval.** Check the approved codes, number of visits or units, and validity dates.
7. **Put the authorization number on the claim.** Use the field the claim form provides for it, and keep the approval letter with the patient record.

Electronic submission is improving but uneven. The X12 278 transaction is the standard adopted under the Health Insurance Portability and Accountability Act (HIPAA) for authorization requests and responses, and CAQH CORE publishes operating rules for it, yet many payers still rely on their own portals, phone and fax.

### What a tracking log should hold

| Field | Why it matters |
| --- | --- |
| Patient, payer and plan | Confirms the request went to the right place |
| Codes and units requested | Compared with what is approved and later billed |
| Date sent and reference number | Proof of submission and the basis for follow-up |
| Expected decision date | Triggers a call before the appointment is at risk |
| Authorization number and validity dates | Goes on the claim; expiry drives rescheduling |
| Owner and next action | Someone is responsible for every open request |

### An illustrative example

A patient is booked for an outpatient knee MRI on the 20th. Verification on the 6th shows the plan requires approval through the company that reviews imaging for it. The request goes out on the 7th with the visit notes, the X-ray result and documentation of six weeks of physical therapy. By the 12th there is no decision, so the coordinator calls, learns the reviewer wants the therapy notes themselves, and sends them the same day. Approval arrives on the 14th with a validity window that covers the appointment. The authorization number goes on the claim, and the patient keeps the original date. Without the log and the follow-up call, the request would have sat until the day before the scan. Identifying, submitting and tracking requests this way is what our [prior authorization service](/services/prior-authorization/) covers.

Our [dental insurance verification checklist](/resources/dental-insurance-verification-checklist/) shows where the authorization question fits in a full benefits check.

## What is changing in prior authorization rules?

The Centers for Medicare and Medicaid Services (CMS) Interoperability and Prior Authorization Final Rule, known as CMS-0057-F, applies to Medicare Advantage organizations, state Medicaid programs and the Children's Health Insurance Program (CHIP), along with their managed care plans, and qualified health plan issuers on the federally facilitated exchanges. From 2026, most of these payers must decide expedited (urgent) requests within 72 hours and standard requests within seven calendar days, must give a specific reason when they deny a request, and must publish prior authorization metrics each year. The rule also requires application programming interfaces (APIs) for electronic prior authorization, with most of those requirements starting in 2027.

Two limits matter. The rule does not cover drugs, and it does not apply to commercial employer plans, where the plan contract and state law still set the timelines. A practice with a mixed payer list will be working to several clocks at once.

## What should happen if a request is denied?

Read the reason, supply the missing information, and ask for a peer-to-peer review where the payer offers one. Keep the patient informed so the appointment can be moved if needed.

Authorization denials often turn on a missing document or a criterion the notes did not address, such as conservative treatment tried first. Compare the stated reason with the payer's published criteria for the service, then choose a route: resubmit with the missing information, request a peer-to-peer conversation between the treating provider and the payer's reviewer, or file a formal appeal within the payer's deadline. Our guide on [how to appeal a denied claim](/resources/how-to-appeal-denied-claim/) covers the appeal letter and tracking.

Before treating without approval, check the payer contract. When an in-network provider fails to obtain a required authorization, many contracts bar billing the patient for the service, so the practice carries the loss. If prior authorizations are a recurring cause of delays, a [free revenue cycle assessment](/assessment/) looks at how requests are identified, submitted and tracked today and gives you a written summary of what to fix first.

## Sources

- [CMS, Interoperability and Prior Authorization Final Rule (CMS-0057-F)](https://www.cms.gov/cms-interoperability-and-prior-authorization-final-rule-cms-0057-f): which payers are covered, decision timeframes, denial reasons, metrics and APIs.
- [CMS, administrative simplification](https://www.cms.gov/medicare/regulations-guidance/administrative-simplification): the HIPAA transaction standards, including referral certification and authorization.
- [X12](https://x12.org/): the organization that publishes the 278 standard for authorization requests and responses.
- [CAQH CORE](https://www.caqh.org/core): operating rules for electronic prior authorization.
- [ADA, dental claim form](https://www.ada.org/publications/cdt/ada-dental-claim-form): the form used for both claims and predetermination requests.

## Frequently asked questions

**Does prior authorization guarantee payment?**
No. It confirms medical necessity for the approved service. Payment still depends on eligibility and benefits on the date of service.

**How long does prior authorization take?**
It ranges from same-day decisions to several business days or longer, depending on the payer and the service. Urgent requests are handled faster.

**Who is responsible for getting the authorization?**
Usually the provider who orders or performs the service.

**What is a retroactive authorization?**
It is approval requested after the service. Payers allow it only in limited situations, such as emergencies.

**Do Medicare Advantage plans require prior authorization?**
Many do for selected services, and from 2026 they must meet the decision timeframes in CMS-0057-F. Requirements differ between plans, so check each plan's list.

## How ConvergeFlow helps

ConvergeFlow is a managed revenue cycle service for dental and medical practices. Prior authorization is one of our managed stages: we identify requirements, submit and track requests, and keep the reference for each decision. [Get a free revenue cycle assessment](/assessment/).
`;

export default body;
