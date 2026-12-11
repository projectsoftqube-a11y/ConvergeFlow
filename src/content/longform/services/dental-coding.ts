/** In-depth section for /services/dental-coding/ (SEO action plan X1). */
export const heading = { eyebrow: "In depth", title: "How a chart note", accent: "becomes a CDT claim." };

const body = `
## What does the chart need before a code is chosen?

A CDT code describes a procedure, and the claim reports where in the mouth it happened. Both have to come from the clinical record. Before a code is selected, the note for the visit should show:

- **What was found.** The condition that made treatment necessary: decay and its extent, a fracture, bone loss, pocket depths.
- **Where.** The tooth number, surfaces, quadrant or arch, whichever the procedure needs.
- **What was done.** The procedure and material, and anything that changes the code, such as the number of surfaces restored or whether a crown sits on an implant.
- **Supporting images.** Radiographs or photographs that show the finding, dated and labeled.
- **Completion.** For multi-visit procedures, the date the work was completed. Most plans treat a crown as complete on the day it is seated, not the day the tooth is prepared.
- **Signature.** A note the provider has signed or locked.

The [CDT code set](https://www.ada.org/publications/cdt) is maintained by the American Dental Association (ADA) and updated every year, with changes taking effect on January 1. The code reported is the one in effect on the date of service, which matters for treatment that crosses a year boundary and for codes that were added, revised or deleted. The glossary entry on [CDT codes](/glossary/cdt-codes/) explains how the categories are organized.

## Tooth, surface, quadrant or arch: what each code needs

Each CDT code implies how its location is reported. Teeth use the Universal numbering system, starting with tooth 1 at the upper right third molar. Quadrants and arches go on the [ADA dental claim form](https://www.ada.org/publications/cdt/ada-dental-claim-form) as area of the oral cavity codes, such as 10 for the upper right quadrant or 01 for the maxillary arch.

| CDT code | Procedure | Location reported |
| --- | --- | --- |
| D1110 | Prophylaxis, adult | None: whole mouth |
| D2391 | Resin-based composite, one surface, posterior | Tooth and one surface |
| D2393 | Resin-based composite, three surfaces, posterior | Tooth and three surfaces |
| D2740 | Crown, porcelain/ceramic | Tooth |
| D4341 | Scaling and root planing, four or more teeth per quadrant | Quadrant |
| D5110 | Complete denture, maxillary | Arch, implied by the code |

Surfaces drive the code for direct restorations, so most mismatches start there. A restoration on tooth 30 that the note describes as mesial, occlusal and distal is three surfaces, reported as D2393 with MOD, not D2392 with MO. Anterior and posterior composites use different code ranges, so the tooth number has to agree with the code. When two separate restorations are placed on the same tooth on the same day, each is coded as documented, but many plans combine the surfaces when they pay, and the patient's estimate should allow for that.

## Worked example: periodontal treatment by quadrant

A patient returns for a periodic evaluation (D0120) with four bitewings (D0274). The periodontal chart shows deep pockets with bleeding on five teeth in the lower right quadrant and on two teeth in the lower left, and the radiographs show bone loss in both areas. The dentist diagnoses periodontitis and schedules scaling and root planing.

| Quadrant | CDT code | Area code | What supports it |
| --- | --- | --- | --- |
| Lower right | D4341 | 40 | Five teeth with charted pockets and bone loss |
| Lower left | D4342 | 30 | Two teeth with charted pockets and bone loss |

D4341 covers four or more teeth in a quadrant and D4342 one to three, so the number of teeth treated in each quadrant decides the code, not the number of visits. Payers usually want the periodontal chart and dated radiographs with the claim, and many limit scaling and root planing to once per quadrant within a set number of years. After active therapy, recall visits are reported as periodontal maintenance (D4910) rather than adult prophylaxis (D1110).

Two neighboring decisions often go wrong. Generalized moderate or severe gingival inflammation without attachment loss is not a scaling and root planing case; CDT has a separate full-mouth scaling code for it (D4346). And when heavy deposits prevent a full evaluation, full mouth debridement (D4355) comes first, with the comprehensive evaluation at a later visit. Choosing between these is a documentation question, so an unclear note goes back to the dentist as a query. The page on [periodontics and endodontics billing](/dental-billing-services/periodontics-endodontics/) covers these specialty workflows.

## Which claims need a narrative or attachment?

Payers ask for support where the code alone cannot show necessity:

- **Crowns and onlays.** A radiograph and a narrative showing why a direct restoration would not do. Replacement crowns also need the date of the original, because of replacement limits.
- **Core buildups.** A buildup (D2950) is paid when it is needed to retain the crown, so the narrative says how much tooth structure remains. Some plans treat a buildup as part of the crown regardless.
- **Extractions and oral surgery.** The reason for removal and, for impactions, the image that shows it.
- **Bridges, partials and implants.** Which teeth are missing and when they were lost, because a [missing-tooth clause](/glossary/missing-tooth-clause/) can exclude a tooth lost before coverage began.

A useful narrative is short and specific: tooth, finding, reason for care and history, in that order. "Tooth 19, distolingual cusp fractured below the gumline, existing MOD amalgam with recurrent decay, crown needed to restore function" tells a reviewer more than a page of general text.

Plan rules can also change what is paid without changing the code. Under an alternate benefit provision, a posterior composite may be paid at the amalgam rate, which works much like [downcoding](/glossary/downcoding/). Some dental procedures belong on the patient's medical plan instead, such as oral surgery after an injury, and those claims use CPT, ICD-10-CM and HCPCS codes, covered on the [medical coding](/services/medical-coding/) page. The article on [common CDT coding mistakes](/resources/cdt-coding-mistakes/) lists more errors that lead to dental denials. Coding review is one of the stages a practice can choose; how its fees are set, either dedicated staffing billed hourly or a percentage of collections agreed in a written proposal, is explained on the [pricing page](/pricing/).
`;

export default body;
