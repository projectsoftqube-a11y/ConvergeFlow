/** In-depth section for /services/claims-submission/ (SEO action plan X1). */
export const heading = { eyebrow: "In depth", title: "How a claim travels", accent: "from scrub to payer decision." };

const body = `
## What happens to a claim after it leaves the practice?

The practice management system creates a claim, a clearinghouse checks and routes it, and the payer's front end screens it before adjudication, where the payment decision is made. Each step sends back its own report, and reading them in order shows whether a claim is lost, stuck or simply waiting.

Professional medical claims go out as an X12 837P and dental claims as an 837D, both versions of the [X12 837 claim transaction](/glossary/x12-837-claim/). A [clearinghouse](/glossary/clearinghouse/) usually validates the file and forwards it to the payer. CMS publishes the standards on its [electronic billing and EDI transactions page](https://www.cms.gov/medicare/billing/electronicbillingeditrans).

| Transaction | What it is | What it tells you |
| --- | --- | --- |
| 837P / 837D | The claim itself | What was billed, by whom, for whom |
| 999 | Implementation acknowledgment | Whether the file was built correctly |
| 277CA | Claim acknowledgment | Whether each claim was accepted for processing |
| 276 / 277 | Claim status inquiry and response | Where an accepted claim stands now |
| 835 | Electronic remittance advice | What the payer decided and paid |

## What does claim scrubbing actually check?

[Claim scrubbing](/glossary/claim-scrubbing/) is the automated and human review run before release. It works in layers, because each layer catches a different kind of error.

- **Required fields.** Names, dates of birth and member ID exactly as the payer holds them; billing and rendering provider NPI, taxonomy and tax ID; service dates and place of service.
- **Code edits.** Codes valid for the date of service, a diagnosis pointer on every medical line, and tooth, surface, quadrant or arch where the CDT code requires them. For Medicare and Medicaid claims, the CMS [National Correct Coding Initiative edits](https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits) flag code pairs that should not be billed together.
- **Payer rules.** Required modifiers, authorization numbers, attachment requirements, and frequency or age rules known for the plan.
- **Duplicates.** The same patient, date, code and provider already billed, which would come back as a CO-18 duplicate denial.

Holds go to the person who can fix them: a wrong member ID to registration, a missing tooth number to coding. Fixing the record at its source stops the next claim failing the same way. A commonly cited target for the [clean claim rate](/glossary/clean-claim-rate/), the share of claims accepted on first submission, is 95% or higher.

## Rejection or denial: which one is it?

The difference decides what to do next.

### Rejections happen before adjudication

A 999 rejection means the file or transaction set broke the implementation guide's rules, so its claims were not passed on. A 277CA rejection means the clearinghouse or payer read the claim and refused it, often for a mismatched member ID or a missing required value. An accepted claim on a 277CA shows status category A2, accepted into the payer's adjudication system. A rejected claim never entered adjudication, so it generally does not count as filed. It is fixed and sent again as a new original.

### Denials happen after adjudication

A denial is a payer decision, reported on the 835 with a claim adjustment reason code such as CO-16 (the claim lacks information or has a billing error) or CO-50 (not deemed medically necessary by the payer). The claim was processed, so sending it again unchanged usually produces a duplicate denial. Denials are worked through [denial management and appeals](/services/denial-management/), where the cause decides whether to correct, reconsider or appeal.

## How are claims followed once they are accepted?

Acceptance is not payment. The [276/277 claim status transaction](/glossary/x12-276-277-claim-status/), a payer portal or a phone call shows whether an accepted claim is pending, finalized or waiting on more information. A claim pending past the payer's normal processing time gets a documented follow-up: what the payer said, the reference number and the next date to check.

### Attachments

Some claims need supporting documents, such as radiographs and periodontal charting for many dental procedures or operative notes for some medical services. Attachments usually travel separately, with a reference number on the claim linking the two. A missing attachment often leaves a claim pending or denied for missing information, so the link is checked before release and again during follow-up.

### Timely filing

Every payer sets a [timely filing limit](/glossary/timely-filing-limit/) for receiving a claim after the date of service. Medicare generally allows 12 months. Commercial and Medicaid limits are set by contract, plan and state rules, and some are much shorter. Proof of timely filing is usually the payer-level acceptance report, which is why acknowledgments are kept with the claim.

## How should a corrected claim be sent?

When a processed claim needs to change, the practice sends a corrected claim rather than a new one. On an electronic claim, the claim frequency code tells the payer what it is receiving: 1 for an original, 7 for a replacement of a prior claim and 8 to void one. A replacement or void carries the payer's original claim number. Some payers want a void and a new claim instead, and Medicare handles many corrections through reopening.

### A worked example

1. **Claim A, rejected.** A medical office visit goes out as an 837P. The 999 accepts the file, but the 277CA rejects the claim because the member ID does not match the payer's records. The patient was issued a new card in January. The ID is corrected in the patient record, not just on the claim, and the claim is sent again as an original, frequency code 1, still inside the filing limit.
2. **Claim B, paid but wrong.** A paid dental claim turns out to name the wrong rendering dentist. Resent as an original, it would likely be denied CO-18 as a duplicate. Instead, a corrected 837D goes out with frequency code 7, the right provider and the payer's original claim number.

Payment on either claim still depends on the payer's adjudication; a billing team controls the speed and accuracy of each fix and the evidence kept. Practices weighing outside support can compare [medical billing services](/medical-billing-services/) and [dental billing services](/dental-billing-services/). ConvergeFlow's fees follow one of two models, dedicated staffing billed hourly or a percentage of collections, explained on the [pricing page](/pricing/).
`;

export default body;
