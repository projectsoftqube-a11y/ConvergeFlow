/* Post body from the ConvergeFlow blog pack (Markdown, without its H1 and publishing table). Expanded December 2026 to the content brief (docs/seo/content-brief.md). */
const body = `
**Quick answer:** Revenue cycle management for a dental service organization (DSO) or multi-location group means running verification, claims, payment posting and follow-up to one standard across every office. Groups that centralize the work, use the same definitions and reports at each location, and compare offices side by side collect faster and add new locations with less disruption.

## Why is billing harder with multiple locations?

Each office tends to develop its own habits. Fee schedules, payer contracts and provider credentialing differ by location. Staff turnover hits small offices hard. Without common reporting, leadership cannot tell whether a location has a patient-volume problem or a billing problem.

Growth adds its own problems. Acquired offices arrive with their own practice management system, their own payer enrollments and a backlog of unpaid claims. A group can end up running four versions of the same process, each with a different idea of when a claim counts as late. The [days in accounts receivable](/glossary/days-in-accounts-receivable/) for the group as a whole can look acceptable while one office quietly carries most of the old balances. Payer mix differs by region too, so a rule that works for one state's plans may not hold in the next.

## Should billing be centralized or left to each office?

| Model | How it works | Strength | Weakness |
| --- | --- | --- | --- |
| Decentralized | Each office handles its own billing | Close to patients and providers | Inconsistent results, hard to cover absences |
| Centralized | One team handles billing for all offices | Consistent process, specialist roles, easier to scale | Needs clear handoffs with front desks |
| Hybrid | Offices handle patient-facing steps; a central team handles claims and follow-up | Balance of both | Requires defined ownership of each step |

Most growing groups move toward a centralized or hybrid model.

In a hybrid model, the split of work usually looks like this:

| Front desk at each office | Central revenue cycle team |
| --- | --- |
| Collect insurance cards and demographics at check-in | Verify eligibility and benefits ahead of the visit |
| Present treatment plans and estimates | Prepare and submit claims with attachments |
| Collect the patient portion at the visit | Post payments and reconcile deposits |
| Pass on clinical notes and images | Work denials, appeals and aging receivables |

Handoffs are where hybrid models fail. Each one needs a named owner, a deadline and a place where its status is recorded, so that a missing X-ray or an unsigned note does not sit between two teams for a week. A central team does not have to be in-house: some groups keep it internal, some outsource it, and many mix the two. Our guide on [how to choose a revenue cycle management partner](/resources/how-to-choose-rcm-partner/) covers the questions to ask if you outsource part of it.

## What should be standardized across locations?

- When and how insurance is verified
- Coding and documentation rules
- Claim submission timing, such as within 24 to 48 hours
- Payment posting and adjustment codes
- Follow-up schedule for unpaid claims
- Key performance indicator (KPI) definitions, so every office measures the same way

Writing each standard down turns a habit into a rule that can be checked. A practical version names the rule and how it is measured:

| Process | Example of a written rule | Measured by |
| --- | --- | --- |
| Verification | Every scheduled patient verified before the visit, with evidence saved | Share of visits verified in advance |
| Claims | Claims sent within 24 to 48 hours of the visit, with attachments | Claim lag and clean claim rate |
| Posting | Remittances posted daily and reconciled to deposits | Unposted payments and unmatched deposits |
| Denials | Each denial worked within a set number of days | Denial rate and open denials by age |
| Follow-up | Unpaid claims followed up at 30 days | Receivables over 90 days |

Adjustment codes deserve special attention. If one office books a balance as a [contractual adjustment](/glossary/contractual-adjustment/) and another books the same thing as a bad-debt write-off, group reports compare things that are not alike. Agree a short list of adjustment types, what each one means, and who may approve it above a set amount.

## How should a group compare locations?

Report the same measures for each office: days in AR, clean claim rate, denial rate, AR over 90 days, and net collection rate. Break each one down by payer. The gap between the best and weakest location shows where to act first.

| Measure | How it is usually calculated | Commonly cited target |
| --- | --- | --- |
| Days in accounts receivable (AR) | Total AR divided by average daily charges | Under 30 to 40 days |
| Clean claim rate | Claims accepted on first submission divided by claims submitted | 95% or higher |
| Denial rate | Denied claims divided by claims processed | Under 5% |
| AR over 90 days | AR older than 90 days divided by total AR | Watch the trend by office |
| Net collection rate | Payments divided by charges after contractual adjustments | Watch the trend by office |

Agree the definitions before comparing anything: whether charges are counted by date of service or posting date, whether a rejected claim counts as a denial, and which period the averages cover. Keep first-pass acceptance, the share of claims accepted the first time they are sent, separate from [first-pass resolution](/glossary/first-pass-resolution-rate/), the share paid on the first submission without rework. The [days in AR calculator](/tools/days-in-ar-calculator/) is a quick way to check each office on the same basis, and our article on [revenue cycle KPIs](/resources/revenue-cycle-kpis/) explains how to read the measures together.

### An illustrative comparison

The numbers below are made up to show the method, not client data. Two offices have similar patient volume. Office A runs at 28 days in AR with a 4% denial rate. Office B runs at 47 days with an 11% denial rate. Broken down by payer and reason, most of Office B's denials trace to eligibility and frequency limits on two plans. The fix is not more collection calls at Office B. It is a verification step that checks those plans' frequency limits before the visit, followed by a weekly look at whether the denials fall.

## How does a group add a new location smoothly?

1. Confirm provider credentialing and payer enrollment before opening or acquisition close.
2. Map payers and fee schedules into the group standard.
3. Review the acquired office's old unpaid claims and decide who works them.
4. Set up system access and reporting from day one.
5. Review results weekly for the first 90 days.

Two parts of that list cause most of the trouble. The first is enrollment. If an acquisition changes the billing entity's tax ID or its organizational National Provider Identifier (NPI), payers usually need updated enrollment and sometimes new contracts, and electronic remittance and payment enrollment has to be updated so money reaches the right account. Agree early who owns credentialing and enrollment, whether that is an internal team or a specialist firm. The second is old receivables. Claims from before the close are still subject to each payer's [timely filing limit](/glossary/timely-filing-limit/), so the seller and the group need to settle quickly who owns them and who works them.

## How do different practice systems affect a group?

A shared practice management system makes consistent reporting much easier, but it is rarely where a growing group starts. Until systems are consolidated, decide which reports are pulled from each one, map local procedure and adjustment codes to the group standard, and reconcile totals monthly so leadership sees one picture. At ConvergeFlow, automated eligibility checks and write-back start with [Open Dental](/open-dental-billing-services/). In other practice management and electronic health record systems, our specialists work through the user access each practice approves, and systems are confirmed during scoping.

## What does good oversight look like across locations?

A daily queue review catches the day's exceptions, such as unverified patients, rejected claims and unposted remittances. A weekly trend review looks across offices and payers for patterns, such as one plan's denials rising at three locations at once. Every handoff should have a named owner and a documented status, and evidence such as portal captures, payer references and submission proof should be kept so any balance can be explained later. These are the rhythms described on [how it works](/how-it-works/) and on our page for [DSOs and multi-location groups](/industries/dso/).

Contracts need the same care. Each practice that shares patient data with an outside billing team needs a Business Associate Agreement in place. Where a DSO itself acts as a business associate of its affiliated practices, the vendors it brings in to handle patient data are subcontractors and need their own agreements with it. If you are weighing whether to centralize, a [free revenue cycle assessment](/assessment/) reviews how the revenue cycle works today and gives you a written summary of what to fix first.

## Sources

- [NPPES, the NPI registry](https://nppes.cms.hhs.gov/): National Provider Identifiers for individual providers and organizations.
- [CMS, Medicare provider enrollment](https://www.cms.gov/medicare/enrollment-renewal/providers-suppliers): enrolling providers and reporting changes such as new locations and ownership.
- [CAQH ProView](https://www.caqh.org/solutions/caqh-proview): the provider data profile many payers use for credentialing.
- [HHS, HIPAA business associates](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/index.html): business associate agreements, including subcontractors.

## Frequently asked questions

**What is a DSO?**
A dental service organization provides business and administrative support, such as billing, HR and purchasing, to affiliated dental practices.

**When should a group centralize billing?**
Often at three to five locations, when differences between offices start to affect collections and reporting.

**Can a group outsource billing for only some locations?**
Yes. Many start with new or under-performing offices and extend from there.

**Does centralization work if locations use different software?**
It is harder. A common practice management system, or a partner able to work across systems, makes consistent reporting possible.

**Which measures should a group report each month?**
Days in AR, clean claim rate, denial rate, AR over 90 days and net collection rate for each office, broken down by payer, with the same definitions everywhere.

## How ConvergeFlow helps

ConvergeFlow is a managed revenue cycle service for dental practices, DSOs and medical practice groups. One accountable team works to the same standard across your locations, with scope agreed per practice. [Get a free revenue cycle assessment](/assessment/).
`;

export default body;
