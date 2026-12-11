import type { GuidePage } from "./types";

const page: GuidePage = {
  route: "/dental-billing-services/pediatric-dentistry/",
  label: "Pediatric dental billing",
  kind: "service",
  parent: "/dental-billing-services/",
  seo: {
    title: "Pediatric Dental Billing Services | ConvergeFlow",
    description:
      "Pediatric dental billing: age-based frequencies, fluoride, sealants, silver diamine fluoride, primary tooth crowns, Medicaid and CHIP, and subscriber data.",
  },
  hero: {
    eyebrow: "Dental billing · Pediatric dentistry",
    title: "Pediatric dental billing,",
    accent: "tooth by tooth and age by age.",
    lead: "Pediatric dental billing for US pediatric and family practices: frequencies, primary tooth codes, guardian and subscriber details, and Medicaid or CHIP rules checked before each claim goes out.",
  },
  service: { name: "Pediatric dental billing", serviceType: "Dental billing for pediatric dentistry" },
  related: ["/dental-billing-services/", "/services/dental-coding/", "/services/patient-registration/", "/dental-insurance-verification-services/"],
  updated: "2026-12-11",
  body: `
**Quick answer:** Pediatric dental billing runs on frequencies, ages and tooth numbers. Many plans limit how often a child can receive prophylaxis, fluoride, sealants and caries arresting treatment, often by age, and primary teeth are identified by letters A to T. Accurate guardian and subscriber data, and state Medicaid or CHIP rules where they apply, decide whether a claim pays.

## Why is pediatric dental billing different?

Children's claims meet more limits than adult claims, and the person holding the coverage is usually not the patient. A single visit can include an evaluation, a prophylaxis, fluoride, sealants on several teeth and treatment on primary teeth, and each line carries its own age rule, [frequency limitation](/glossary/frequency-limitation/) or tooth requirement. Primary teeth use letters A to T and permanent teeth numbers 1 to 32, and a wrong letter or number puts the line against the wrong tooth in the payer's history.

Codes come from Current Dental Terminology (CDT), maintained by the American Dental Association (ADA) and updated every January 1 ([ADA, CDT code set](https://www.ada.org/publications/cdt)). Code from the edition in effect on the date of service.

## Which preventive codes come with age and frequency limits?

| Code | What it reports | Billing notes |
| --- | --- | --- |
| D0145 | Oral evaluation for a patient under three years of age and counseling with primary caregiver | Under age three only; check how it counts toward evaluation limits |
| D1120 | Prophylaxis, child | Many plans apply an age cutoff for child versus adult |
| D1206 | Topical application of fluoride varnish | Many plans limit by age and number per year |
| D1208 | Topical application of fluoride, excluding varnish | Many plans pay one topical fluoride per visit |
| D1351 | Sealant, per tooth | Tooth number required; often limited to permanent molars |
| D1354 | Caries arresting medicament application, per tooth | Tooth number required; per-tooth limits are common |
| D1510 | Space maintainer, fixed, unilateral, per quadrant | Bilateral and removable designs have their own codes |

### Child and adult prophylaxis

The CDT descriptors for child and adult prophylaxis refer to the patient's dentition, not an age. Many plans apply an age cutoff instead and pay the child or adult allowance according to it. Code what the record supports, and expect the allowance to follow the plan's rule.

### Fluoride, sealants and silver diamine fluoride

Many plans cover fluoride only up to a set age and a set number of applications per year. Sealants are reported per tooth with the tooth number. Many plans cover them only on permanent first and second molars, only on surfaces free of decay and restorations, only up to a set age, and with a replacement limit per tooth.

Silver diamine fluoride is reported with D1354, once for each tooth treated, not once per visit. Many plans and state Medicaid programs limit how often it is paid per tooth, and some will not pay it with a restoration on the same tooth on the same day. Check the plan before treatment, then document each tooth in the chart.

## How are pulpotomies, crowns and space maintainers billed on primary teeth?

| Code | What it reports | Billing notes |
| --- | --- | --- |
| D3220 | Therapeutic pulpotomy (excluding final restoration) | Removal of the coronal pulp and placement of a medicament |
| D2930 | Prefabricated stainless steel crown, primary tooth | Often placed at the same visit as the pulpotomy |

CDT notes that a therapeutic pulpotomy is not to be treated as the first stage of root canal therapy. On a primary tooth it is often followed by a stainless steel crown at the same visit, billed as two lines on the same tooth letter. Some plans deny treatment on a primary tooth close to natural exfoliation, so a current radiograph and a short note on why the tooth needed treatment help the claim. A stainless steel crown on a permanent tooth uses a different code.

Space maintainers need the quadrant, and many payers also ask which tooth was lost and why. Many plans limit them by age and to posterior teeth, so check the plan. Recementation and removal are reported with separate codes.

## Evaluations for very young patients

D0145 covers the evaluation of a child under three, together with counseling the primary caregiver on oral health, diet and home care. Plans and Medicaid programs that cover D0145 each set their own interval. From age three, the standard periodic or comprehensive evaluation codes apply. Fluoride varnish is often applied at the same visit and billed as its own line.

## What should practices know about Medicaid and CHIP dental?

Medicaid and the Children's Health Insurance Program (CHIP) both cover dental care for eligible children. Under the federal Early and Periodic Screening, Diagnostic and Treatment (EPSDT) benefit, Medicaid covers dental services for eligible children and young adults under 21. Beyond that, the rules are set state by state:

- **Covered codes and limits.** Each state publishes its own list of covered codes, frequencies and age limits, which can differ from commercial plans.
- **Who pays the claim.** Many states run dental benefits through managed care dental plans or a benefits administrator, each with its own manual and portal.
- **Prior authorization.** Some services need approval before treatment.
- **Eligibility.** Coverage can change from month to month, so check it before every visit.
- **Payer of last resort.** Medicaid pays after other coverage, so when a child also has a commercial plan, that plan is billed first.
- **Payment in full.** Enrolled providers generally must accept the program's payment for covered services, so patient balance rules differ from commercial plans.

Check the state program and plan manual rather than relying on a rule that worked in another state.

## Why do guardian and subscriber details matter so much?

Children's claims can stall on data as easily as on dentistry. The ADA Dental Claim Form keeps policyholder and patient information apart and asks for the patient's relationship to the policyholder ([ADA, dental claim form](https://www.ada.org/publications/cdt/ada-dental-claim-form)), and every field has to match the payer's record.

- **Patient details.** The child's legal name and date of birth exactly as the plan has them.
- **Subscriber details.** On commercial plans, the parent or guardian who holds the coverage, with their date of birth and member ID.
- **Two parents, two plans.** Many plans use the birthday rule to set the order, and a custody order can override it. See [coordination of benefits](/glossary/coordination-of-benefits/).
- **The adult at the visit.** A grandparent or other guardian who brings the child is not always the subscriber.
- **Medicaid and CHIP.** The child is usually the enrolled member with their own ID.

Capture these at [patient registration](/services/patient-registration/) and confirm them with [dental insurance verification](/dental-insurance-verification-services/) before treatment. To see where your pediatric claims are being held up, start with a [free revenue cycle assessment](/assessment/).

## Frequently asked questions

**When should a practice switch from child to adult prophylaxis?**
Code what the record supports. CDT ties the codes to the dentition, while many plans apply an age cutoff and pay according to it, so check the plan.

**Is silver diamine fluoride billed per tooth or per visit?**
Per tooth, with D1354 and the tooth number for each tooth treated.

**Can fluoride varnish and a child prophylaxis be billed on the same day?**
Usually yes, as separate lines, subject to each code's age and frequency limits under the plan.

**Who is the subscriber on a child's claim?**
On commercial plans, usually the parent or guardian who holds the coverage. On Medicaid and CHIP, the child is usually the enrolled member.

**Do Medicaid dental rules work the same way in every state?**
No. Each state sets covered services, frequencies, prior authorization requirements and claim rules, often through a managed care dental plan.
`,
  cta: {
    title: "Stop losing children's claims",
    accent: "to data and frequencies.",
    body: "We'll walk through how your pediatric claims are checked today, from guardian details to tooth-level frequencies.",
    actions: [
      { label: "Get a free assessment", href: "/assessment/" },
      { label: "Request a Demo", href: "/demo/" },
    ],
  },
};

export default page;
