import type { GuidePage } from "./types";

const page: GuidePage = {
  route: "/dental-billing-services/periodontics-endodontics/",
  label: "Periodontic and endodontic billing",
  kind: "service",
  parent: "/dental-billing-services/",
  seo: {
    title: "Periodontic and Endodontic Billing Services | ConvergeFlow",
    description:
      "Periodontic and endodontic billing: scaling and root planing by quadrant, perio maintenance vs prophylaxis, root canals, retreatment, narratives and downgrades.",
  },
  hero: {
    eyebrow: "Dental billing · Periodontics & endodontics",
    title: "Periodontic and endodontic billing,",
    accent: "backed by the chart.",
    lead: "Periodontic and endodontic billing for US specialty and general dental practices: scaling and root planing, maintenance and root canal claims sent with the charting, radiographs and narratives payers review.",
  },
  service: { name: "Periodontic and endodontic billing", serviceType: "Dental billing for periodontics and endodontics" },
  related: ["/dental-billing-services/", "/services/dental-coding/", "/services/denial-management/", "/resources/cdt-coding-mistakes/"],
  updated: "2026-12-11",
  body: `
**Quick answer:** Periodontic and endodontic claims are judged on evidence. Scaling and root planing needs pocket depths by tooth and quadrant, periodontal maintenance follows active therapy, and root canals need radiographs and a diagnosis. Payers check frequency and history rules, so the chart, images and narrative have to tell the same story as the codes.

## How is periodontal treatment coded?

Periodontal codes separate active treatment from ongoing care, and payers check one against the other. Codes come from Current Dental Terminology (CDT), maintained by the American Dental Association (ADA) and updated every January 1 ([ADA, CDT code set](https://www.ada.org/publications/cdt)). Use the edition in effect on the date of service.

| Code | What it reports | Billing notes |
| --- | --- | --- |
| D4341 | Periodontal scaling and root planing, four or more teeth per quadrant | Quadrant required; many plans limit it per quadrant per period |
| D4342 | Periodontal scaling and root planing, one to three teeth per quadrant | Quadrant required; charting shows which teeth qualify |
| D4346 | Scaling in presence of generalized moderate or severe gingival inflammation, full mouth, after oral evaluation | Many plans count it toward cleaning frequency |
| D4355 | Full mouth debridement to enable a comprehensive evaluation and diagnosis on a subsequent visit | Many plans limit it to once in several years |
| D4381 | Localized delivery of antimicrobial agents via a controlled release vehicle into diseased crevicular tissue, per tooth | Tooth number required |
| D4910 | Periodontal maintenance | Follows active periodontal therapy |

### Scaling and root planing by quadrant and tooth count

The choice between D4341 and D4342 is a count: how many teeth in that quadrant have the pocket depths and attachment loss that call for root planing. Payers compare that count with the charting, so a quadrant billed as D4341 with only two qualifying teeth on the chart may be paid as D4342 or denied. Many plans look for pockets of 4 mm or more and radiographic bone loss, and limit scaling and root planing to once per quadrant in a set period.

### Gingival inflammation scaling and full mouth debridement

D4346 is for generalized moderate or severe gingival inflammation without periodontitis, after an oral evaluation. It is not a prophylaxis with a higher fee, and it is not reported with a prophylaxis or root planing at the same visit. Some plans pay it at the prophylaxis allowance or count it against the same frequency.

D4355 is for cases where heavy deposits prevent a proper evaluation. The descriptor places the comprehensive evaluation at a later visit, so a comprehensive evaluation billed the same day conflicts with it.

### Periodontal maintenance or prophylaxis

D4910 follows active periodontal therapy and continues at intervals the dentist sets. Many plans want to see scaling and root planing or periodontal surgery in their own history before they pay it. Some share one cleaning frequency between prophylaxis and periodontal maintenance, and some pay maintenance at the prophylaxis rate. When therapy happened under a previous plan, send the dates and charting with the first maintenance claim.

### Local antimicrobials

D4381 is reported per tooth, with the tooth number and site. Many plans pay it only for pockets that remain after root planing, and limit it per tooth per period. Record the pocket depth and the product placed.

### Charting and radiographs

- Full-mouth periodontal charting, dated, with probing depths, bleeding, recession, mobility and furcation involvement.
- Radiographs that show the bone levels, dated and labeled.
- A periodontal diagnosis, including stage and grade where the practice uses them.
- For maintenance, the dates of the active therapy it follows.

## How are root canals and other endodontic procedures coded?

Root canal codes follow the tooth type, not the number of canals. A two-canal premolar is still a premolar root canal, and a molar is a molar whether it has three canals or four.

| Code | What it reports | Billing notes |
| --- | --- | --- |
| D3310 | Endodontic therapy, anterior tooth (excluding final restoration) | Incisors and canines |
| D3320 | Endodontic therapy, premolar tooth (excluding final restoration) | Premolars |
| D3330 | Endodontic therapy, molar tooth (excluding final restoration) | Molars |
| D3346 | Retreatment of previous root canal therapy, anterior | Date of the original treatment if known |
| D3347 | Retreatment of previous root canal therapy, premolar | Current radiograph and narrative |
| D3348 | Retreatment of previous root canal therapy, molar | Current radiograph and narrative |
| D3410 | Apicoectomy, anterior | Premolar and molar apicoectomies have their own codes |

Root canal therapy covers all the appointments needed to complete it, so it is reported once, usually on the date treatment is completed. Check the payer's date of service rule. The final restoration, build-up and crown are billed separately. CDT also says pulpal debridement for pain relief is not reported when the root canal is completed the same day.

### Retreatment and apicoectomy

Retreatment of a previously treated tooth uses the retreatment code for its tooth type, not a second initial root canal. Some plans will not pay retreatment by the same office within a set period after the original treatment. An apicoectomy is surgical treatment of the root end, and payers often want the radiograph showing the lesion and a note on why it was chosen over retreatment.

### Documentation and narratives

- A pre-operative periapical radiograph showing the whole tooth and apex.
- The pulpal and periapical diagnosis, and the tests that support it.
- A post-operative radiograph showing the fill.
- A short narrative in the claim remarks: tooth, diagnosis, symptoms, prior treatment dates and restorability ([ADA, dental claim form](https://www.ada.org/publications/cdt/ada-dental-claim-form)).

Payers look at restorability because a crown claim usually follows. A root canal on a tooth the record does not show as restorable can draw a review of both claims.

## How do frequency rules and downgrades affect payment?

Many periodontal and endodontic denials come down to history. The payer sees only its own claims, so treatment under a previous plan is invisible until the practice documents it. A downgrade, where the plan pays a lower-cost code than the one billed, shows on the explanation of benefits with a claim adjustment reason code ([X12, claim adjustment reason codes](https://x12.org/codes/claim-adjustment-reason-codes)). Common patterns include maintenance paid as a prophylaxis and D4341 paid as D4342. Compare the [downcoding](/glossary/downcoding/) against the plan's alternate benefit and [frequency limitation](/glossary/frequency-limitation/) terms. Where the chart supports the original code, our [denial management](/services/denial-management/) team appeals with it; our guide on [how to appeal a denied claim](/resources/how-to-appeal-denied-claim/) explains the steps.

If perio and endo claims are slowing your collections, a [free revenue cycle assessment](/assessment/) shows where to start.

## Frequently asked questions

**What is the difference between D4341 and D4342?**
D4341 is for four or more teeth in a quadrant that need scaling and root planing; D4342 is for one to three. The charting has to show which teeth qualify.

**Can periodontal maintenance be billed if the patient never had scaling and root planing?**
CDT describes periodontal maintenance as following periodontal therapy. Many plans deny or downgrade D4910 without that history on record.

**Why did the plan pay periodontal maintenance as a cleaning?**
Many plans apply an alternate benefit that pays D4910 at the prophylaxis allowance, or count it toward a shared cleaning frequency. The explanation of benefits shows which.

**Does the number of canals change the root canal code?**
No. The code follows the tooth type: anterior, premolar or molar.

**What should a retreatment claim include?**
The retreatment code for the tooth type, the date of the original root canal if known, a current radiograph and a narrative explaining why retreatment is needed.
`,
  cta: {
    title: "Send the evidence",
    accent: "with the first claim.",
    body: "We'll look at how your periodontal and endodontic claims are documented today, and where history and frequency rules are costing you.",
    actions: [
      { label: "Get a free assessment", href: "/assessment/" },
      { label: "Request a Demo", href: "/demo/" },
    ],
  },
};

export default page;
