/** In-depth section for /services/eligibility-verification/ (SEO action plan X1). */
export const heading = { eyebrow: "In depth", title: "Dental and medical checks", accent: "ask different questions." };

const body = `
## Where does an eligibility answer come from?

There are three ways to ask a payer about a patient's coverage, and they do not return the same level of detail.

- **The electronic inquiry.** The [X12 270/271 eligibility transaction](/glossary/x12-270-271-eligibility/) is the HIPAA standard: the practice or its clearinghouse sends a 270 inquiry and the payer returns a 271 response. An inquiry can name a service type, such as 30 for health benefit plan coverage or 35 for dental care. The answer is fast and structured and reliably shows whether coverage is active; how much benefit detail it carries varies by payer.
- **The payer portal.** Portals often show more: remaining maximums, deductibles met, waiting periods and, for many dental plans, the procedure history that decides frequency limits.
- **A phone call.** For questions neither channel answers, a call with the representative's name and a call reference recorded is still the fallback.

[CAQH CORE](https://www.caqh.org/core) publishes operating rules for what an eligibility response should contain, but a response that meets them can still leave out the history a dental claim depends on. A good check uses the fastest channel that answers the question and records which one it used. That source, with the date and the payer's reference, is what makes the answer defensible if the claim is disputed later.

## How does a dental check differ from a medical check?

Both start with the same questions: is the patient covered, under which plan, and is the practice in network. After that they diverge, because dental and medical plans limit payment in different ways.

| What to confirm | Dental plan | Medical plan |
| --- | --- | --- |
| Cost sharing | Deductible and coinsurance by category | Deductible, copay and coinsurance |
| Yearly limit | Annual maximum the plan will pay | Out-of-pocket maximum the patient pays |
| Service limits | Frequencies and procedure history | Visit limits, such as therapy visits |
| Plan restrictions | Waiting periods, missing-tooth clause | Referrals, network tier |
| Approval | Predetermination, usually optional | Prior authorization for listed services |
| Age rules | Limits on fluoride, sealants, orthodontics | Dependent age limit |

### What a dental check has to capture

A dental plan pays a fixed number of dollars a year, so the [annual maximum](/glossary/annual-maximum/) remaining matters as much as the coverage percentage: a plan that pays 80% for basic care pays nothing once the maximum is used. Most dental denials, though, are history-based. How often is a service allowed, when was it last paid, and does a [waiting period](/glossary/waiting-period/) or [missing-tooth clause](/glossary/missing-tooth-clause/) apply to the tooth being treated? Some plans also pay a posterior composite at the amalgam rate under an alternate benefit provision, which raises the patient's share even though the claim is paid.

### Worked example: one cleaning, four answers

A patient had an adult prophylaxis (D1110) on January 10 and books the next one for July 5. Whether the July cleaning is covered depends on how the plan words its frequency limit:

| Plan wording | July 5 cleaning |
| --- | --- |
| Two per calendar year | Covered: the second this year |
| Two per benefit year starting July 1 | Covered: the first of a new benefit year |
| One every six months | Not covered: too soon after January 10 |
| Two in any 12 months | Covered; a third waits until 12 months after January 10 |

The same patient, the same dates and four different answers. That is why a dental check records the plan's exact wording and the last service date, including services at another office, which only the payer's history shows. Some plans also count periodontal maintenance (D4910) and prophylaxis against one shared limit.

### What a medical check has to capture

Medical plans cap what the patient pays rather than what the plan pays, so the check focuses on cost sharing and on rules that can block payment entirely. The visit copay or coinsurance, the deductible met to date and the out-of-pocket maximum decide the patient's share. Network status is checked for the specific plan product, because one payer can run several networks. Health maintenance organization (HMO) plans usually require a referral from the primary care provider, and a missing referral can deny an otherwise covered visit. Therapy and behavioral health benefits often carry visit limits that are used up across providers, so visits used to date matter, and services on the plan's approval list move to [prior authorization](/services/prior-authorization/).

Public programs add their own steps. Medicare patients are identified by their Medicare Beneficiary Identifier, and when a patient has joined a Medicare Advantage plan, that plan is billed rather than Original Medicare. Medicaid coverage can end, or move to a different managed care plan, between visits, so last month's answer is not enough. And a check that finds no coverage still has a next step: uninsured and self-pay patients are entitled to a good faith estimate of expected charges under the [No Surprises Act](https://www.cms.gov/nosurprises).

## When should coverage be checked again?

An eligibility result describes the plan on the day it was checked. It goes stale when something changes:

- The plan year rolls over, resetting deductibles, maximums and frequencies.
- The treatment plan changes, because a new procedure has its own coverage and limits.
- The appointment moves, especially into a new month or benefit period.
- The patient reports a new job, a new plan or a second plan, which changes [coordination of benefits](/glossary/coordination-of-benefits/).
- A large treatment plan runs over several visits and uses up the maximum as it goes.

The date and payer reference saved with each check make these decisions easy, because anyone can see how old an answer is and where it came from. For Open Dental practices, results are written back to the patient's record; for other systems, delivery is confirmed during scoping. To compare a current process with a complete check, use the [dental insurance verification checklist](/resources/dental-insurance-verification-checklist/); dental groups considering this stage on its own can read about [dental insurance verification services](/dental-insurance-verification-services/). Verification is one of the stages a practice can choose, and how fees for it are set, either dedicated staffing billed hourly or a percentage of collections agreed in a written proposal, is explained on the [pricing page](/pricing/).
`;

export default body;
