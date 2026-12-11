import type { GuidePage } from "./types";

const page: GuidePage = {
  route: "/dental-billing-services/oral-surgery/",
  label: "Oral surgery billing",
  kind: "service",
  parent: "/dental-billing-services/",
  seo: {
    title: "Oral Surgery Billing for Dental Practices | ConvergeFlow",
    description:
      "Oral surgery billing for dental practices: CDT codes for extractions, impactions, grafts and sedation time, and when a case belongs on a medical claim instead.",
  },
  hero: {
    eyebrow: "Dental billing · Oral surgery",
    title: "Oral surgery billing,",
    accent: "coded from the operative note.",
    lead: "Oral surgery billing for US dental practices: extractions, impactions, grafts, implants, biopsies and sedation coded from the record, and medical crossover claims prepared when the care qualifies.",
  },
  service: { name: "Oral surgery billing", serviceType: "Dental billing for oral surgery" },
  related: ["/dental-billing-services/", "/services/dental-coding/", "/services/medical-coding/", "/services/prior-authorization/"],
  updated: "2026-12-11",
  body: `
**Quick answer:** Oral surgery billing turns operative notes, radiographs and anesthesia records into claims a payer can follow. Most procedures go to the dental plan with Current Dental Terminology (CDT) codes, but trauma, pathology and other medically necessary care may belong on a medical claim. The documentation decides which code applies, and which plan pays.

## How are extractions and impactions coded?

Extraction codes describe what the surgeon did, and the operative note has to show it. A simple extraction is elevation and forceps removal. A surgical extraction requires removing bone or sectioning the tooth, with a flap raised if needed. When a note says "surgical extraction" but never mentions bone removal or sectioning, many payers pay the simple extraction rate instead. That kind of [downcoding](/glossary/downcoding/) is avoidable: the note should name the step that made the extraction surgical.

Impaction codes are graded by how much of the crown is covered by soft tissue or bone, as seen on the radiograph and at surgery.

| Code | What it reports | Billing notes |
| --- | --- | --- |
| D7140 | Extraction, erupted tooth or exposed root (elevation and/or forceps removal) | Tooth number required |
| D7210 | Surgical extraction of an erupted tooth, with bone removal and/or sectioning | Note must name bone removal or sectioning, and the flap if raised |
| D7220 | Removal of impacted tooth, soft tissue | Crown covered by soft tissue; radiograph expected |
| D7230 | Removal of impacted tooth, partially bony | Part of the crown covered by bone |
| D7240 | Removal of impacted tooth, completely bony | Most or all of the crown covered by bone |
| D7241 | Removal of impacted tooth, completely bony, with unusual surgical complications | Narrative must describe the complication |

CDT is maintained by the American Dental Association (ADA) and updated every year, with changes effective January 1 ([ADA, CDT code set](https://www.ada.org/publications/cdt)). Code from the edition in effect on the date of service. Plans often place extractions and impactions in different benefit categories, so check coinsurance and waiting periods before scheduling.

## How are bone grafts and implant surgery billed?

A ridge preservation graft placed in an extraction socket (D7953) is reported per site. Surgical placement of an endosteal implant body (D6010) is its own code, and the abutment and crown are restorative codes billed later, often by a different office. Grafts placed at the time of implant surgery, sinus augmentation and membranes each have separate codes too. Bill each one only when the operative note describes it, with the site and the material used.

Many dental plans exclude implants, cap them under the annual maximum, or apply a [missing tooth clause](/glossary/missing-tooth-clause/) when the tooth was lost before coverage began. Some pay an alternate benefit, such as a bridge allowance.

### When to send a predetermination

A [predetermination](/glossary/predetermination/) asks the plan how it would pay a planned procedure. It is not a guarantee: eligibility, the remaining maximum and the final claim still decide payment. It is worth sending for implants, grafts, completely bony impactions and cases under general anesthesia. Include the treatment plan, a current radiograph and a short narrative.

## How are biopsies billed?

An incisional biopsy of soft oral tissue (D7286) removes a sample for pathology. Hard tissue biopsies, brush biopsies and full excision of a lesion are reported with different codes, so the note should state which was done, the site and the size. Biopsy of a suspicious lesion is a typical example of care that a medical plan may cover.

## How is sedation and anesthesia time coded?

Deep sedation or general anesthesia and intravenous (IV) moderate sedation are reported by time. CDT gives each one a code for the first 15 minutes and a second code for each additional 15-minute increment, reported in units.

| Code | What it reports | Billing notes |
| --- | --- | --- |
| D9222 | Deep sedation/general anesthesia, first 15 minutes | Once per session |
| D9223 | Deep sedation/general anesthesia, each subsequent 15-minute increment | Units equal the additional increments |
| D9239 | IV moderate (conscious) sedation/analgesia, first 15 minutes | Once per session |
| D9243 | IV moderate (conscious) sedation/analgesia, each subsequent 15-minute increment | Units equal the additional increments |

Anesthesia time begins when the doctor administering the anesthetic starts the anesthesia and monitoring protocol and remains in continuous attendance. It ends when the patient can safely be left with trained staff and the doctor can leave the room. Record start and end times in the anesthesia record so the units on the claim trace back to the chart. Many dental plans cover sedation only with certain surgical procedures, or when the record documents a medical or behavioral reason for it, so check before the visit.

## When do oral surgery cases cross over to medical benefits?

Some oral surgery is medical care delivered in a dental office. Examples a medical plan may cover include treatment after an injury, biopsy and removal of cysts or tumors, infections that spread beyond the tooth, and extractions required before radiation therapy or an organ transplant. Coverage depends on the medical plan's policy, and many require prior authorization.

A medical claim is a different claim, not a dental claim with new codes:

- **Form.** The CMS-1500 or its electronic equivalent, the 837P, rather than the ADA Dental Claim Form ([CMS-1500 form](https://www.cms.gov/medicare/cms-forms/cms-forms/downloads/cms1500.pdf)).
- **Procedure codes.** Current Procedural Terminology (CPT) codes, maintained by the American Medical Association.
- **Diagnosis codes.** ICD-10-CM codes at the highest specificity the record supports, each linked to the procedure line it justifies ([CDC, ICD-10-CM](https://www.cdc.gov/nchs/icd/icd-10-cm/index.html)).
- **Accident details.** The claim asks whether the condition relates to employment, an auto accident or another accident. Auto or workers' compensation coverage may need to be billed first.
- **Payer order.** When the procedure is medically necessary, the medical plan is often primary and the dental plan secondary. Confirm the order with both plans.

Our [medical coding and charge entry](/services/medical-coding/) page covers how those claims are prepared.

## What documentation and radiographs do payers expect?

- A dated, labeled pre-operative radiograph that shows the tooth or site. Panoramic images are common for impactions.
- An operative note naming each step: flap, bone removal, sectioning, graft material, closure.
- An anesthesia record with the agent, monitoring, and start and end times.
- The pathology report for any biopsy.
- For medical claims, the history of the injury or condition, the diagnosis and why treatment was medically necessary.

Our [dental coding and claim preparation](/services/dental-coding/) work checks these before a claim is sent.

## What are the most common oral surgery denials?

| Denial pattern | Usual cause | What to do |
| --- | --- | --- |
| Surgical extraction paid as simple | Note does not mention bone removal or sectioning | Appeal with the note if it supports the code |
| Impaction level reduced | Radiograph does not show the bone coverage | Send the image that shows it |
| Sedation denied | Plan covers sedation only with certain procedures | Check the policy before the next case |
| Implant or graft denied | Exclusion or missing tooth clause | Predetermine; check for an alternate benefit |
| Medical claim denied | Nonspecific diagnosis or no authorization | Code to specificity; authorize before surgery |

See also our guide to [dental claim denial reasons](/resources/dental-claim-denial-reasons/). To see where your own surgical claims are losing time or money, start with a [free revenue cycle assessment](/assessment/).

## Frequently asked questions

**Can a dental office bill medical insurance for oral surgery?**
Yes, when the procedure is medically necessary and the medical plan covers it. The claim goes on a CMS-1500 with CPT and ICD-10-CM codes, and the provider must meet the medical plan's enrollment and authorization rules.

**What turns a simple extraction into a surgical one?**
Bone removal or sectioning of the tooth, documented in the operative note.

**Does a predetermination guarantee payment for an implant?**
No. It shows how the plan would pay at that moment. Eligibility, the remaining maximum and the final claim still decide payment.

**Do impaction codes depend on how difficult the extraction was?**
They depend on how much of the crown is covered by soft tissue or bone. Unusual surgical complications are reported with D7241 and need a narrative describing them.
`,
  cta: {
    title: "Bring a surgical claim",
    accent: "that came back short.",
    body: "We'll walk through where the documentation, coding or payer order went wrong, and what to change before the next case.",
    actions: [
      { label: "Get a free assessment", href: "/assessment/" },
      { label: "Request a Demo", href: "/demo/" },
    ],
  },
};

export default page;
