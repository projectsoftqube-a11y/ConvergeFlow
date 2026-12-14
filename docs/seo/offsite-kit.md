# ConvergeFlow off-site kit (December 2026)

Internal working document for the team. Nothing in this file is published on
the website. Every piece of ready-to-paste copy stays inside the facts in
`docs/seo/content-brief.md`. Anything in [square brackets] is a fact the team
must fill in or approve before it is used.

## Before you paste anything

- **Never let the name travel alone (added 14 December 2026).** Two unrelated
  live businesses also trade as "ConvergeFlow" (a collaboration platform at
  convergeflow.ai and a lead-generation service at convergeflow.io), and
  convergeflow.com is parked for resale. Search engines and AI models decide
  which ConvergeFlow is meant from the category next to the name. So every
  bio, headline and first sentence says "ConvergeFlow, managed revenue cycle
  management for US dental and medical practices", never "ConvergeFlow" on its
  own. The Name field in the listing record stays exactly "ConvergeFlow".
- **O1 to O3 are now priority work.** The owned profiles (Open Dental vendor
  directory, LinkedIn, Clutch, G2, Crunchbase), each added to `SAME_AS` in
  `src/lib/site.ts` (see S8), are how the web learns that this ConvergeFlow is
  the dental and medical billing company. Do them before the other off-site
  rows.
- **Facts only from the content brief.** Managed revenue cycle management (RCM)
  for dental and medical practices, DSOs and multi-location groups in the United
  States; AI agents do the portal work, specialists own the outcome; Open Dental
  first for automated checks and write-back; the nine stages; HIPAA business
  associate with a Business Associate Agreement (BAA) before any patient data is
  shared; two pricing models with no figures; free assessment and demo.
- **Never state:** a street address or city (not yet approved), "US-based" or
  where staff are located, client names or counts, years in business, founding
  date, staff numbers, results, percentages achieved, testimonials, awards, SOC 2
  or any certification, "Open Dental authorized vendor" or any partnership, a
  price, percentage or range.
- **Never offer:** credentialing, payer contract negotiation, patient
  collections agency work, hospital or inpatient billing.
- **Spelling:** "ConvergeFlow" (one word, capital C and F). "Open Dental" (two
  words). No em dashes, no exclamation marks.
- **Profile fields that ask for a forbidden fact** (founding year, employee
  count, headquarters city, minimum project size, hourly rate): leave blank or
  choose "undisclosed" where the platform allows it. If a field is required,
  ask [approver name] before entering anything.

### Master listing record (NAP: name, address, phone)

Use these values exactly, character for character, on every profile.

| Field | Value |
| --- | --- |
| Name | ConvergeFlow |
| Website | https://www.convergeflow.si/ |
| Phone | +1 (512) 733-3085 [confirm: as shown on /contact/] |
| Public email | [listings email, e.g. a shared inbox; confirm] |
| Address | [Business address: not approved yet; leave blank everywhere] |
| Hours | [confirm: the site shows Monday to Friday, 9am to 5pm Central Time] |
| Logo | [path to approved square logo file, at least 400 x 400 px] |
| Profile owner account | [company account, not a personal one] |

### Reusable descriptions

One line (under 100 characters):

```text
Managed revenue cycle management for US dental and medical practices.
```

Short (under 160 characters):

```text
ConvergeFlow is a managed revenue cycle management service for dental and medical practices, DSOs and multi-location groups across the United States.
```

---

## G6. Google Business Profile

> **Status: dropped, ineligible (SEO verification, 14 December 2026).** A
> fully remote team has no compliant route to a profile, and a suspended
> profile is a worse signal than none. The US geo signal comes instead from
> hreflang (G1), the US address and legal entity in the footer and schema
> once approved (B3), consistent name, address and phone on US directories
> such as the Open Dental vendor listing, Clutch, G2 and Crunchbase (O1, O3),
> and US backlinks (G8). The notes below are kept only in case the business
> later meets clients in person at a staffed office.

### Eligibility first

- Google only allows a Business Profile for a business that makes **in-person
  contact with customers during its stated hours**, either at a staffed location
  or by visiting customers. Online-only businesses are not eligible. Because
  ConvergeFlow serves practices remotely, confirm with [owner] that this applies
  (for example, staff meet clients in person at a staffed office or visit
  practices). If it does not apply, **skip G6**: an ineligible profile is likely
  to be suspended and can harm other listings.
- A service-area business (no storefront customers visit) still needs a **real
  US street address where the business operates**. Google uses it to verify the
  business and then hides it from the public.
- **Do not use a virtual office, coworking mail drop, PO box or mailbox store
  address.** These break Google's guidelines and lead to suspension.
- Google expects a service area roughly within a couple of hours' drive of where
  the business is based. A Business Profile will not represent a national
  service; treat it as a supporting listing, not a main channel.

### Step by step

1. Confirm eligibility and get the approved address from [owner].
2. Sign in to Google Business Profile (business.google.com) with the company
   account in the master record.
3. Business name: **ConvergeFlow**. Do not add keywords or locations to the name.
4. Choose the primary category (see below), then add up to two or three
   additional ones.
5. When asked whether customers can visit a location, answer **No** unless an
   approved office is staffed for client visits. Enter the approved address for
   verification only; it stays hidden.
6. Service areas: add the approved areas near the business address [list].
7. Phone and website exactly as in the master record.
8. Complete verification (Google may ask for a video showing the business
   location, signage or tools of the trade; prepare this before starting).
9. After verification, add the description, services list, hours and logo. Use
   only real photos; no stock images presented as the team or office.
10. Leave "Opening date" blank (founding date is not approved).
11. Add the profile URL to the sameAs list (see S8).

### Categories to consider

Google's category list changes, so type each term into the category picker and
use the closest real match. Never choose a clinical category (Dentist, Medical
clinic and so on).

- Primary, first choice: a medical billing category, if the picker offers one
  (search "billing").
- Alternatives or additional: "Business management consultant", "Health
  consultant", or another billing or bookkeeping-type category the picker offers
  that honestly describes the service.

### Description (750 characters maximum, no links, no prices)

```text
ConvergeFlow is a managed revenue cycle management service for dental and medical practices, dental service organizations and multi-location groups across the United States. AI agents check eligibility and benefits across payer portals ahead of appointments and capture proof of what the payer showed. Specialists review the results and own every exception. Practices choose the stages in scope, from patient registration and insurance verification to prior authorization, coding, claims, payment posting, denials and A/R follow-up. Automated checks and write-back start with Open Dental. We work as each practice's HIPAA business associate and sign a Business Associate Agreement before any patient data is shared.
```

### Services list

Add each as a custom service (descriptions are under 300 characters).

| Service | Description |
| --- | --- |
| Eligibility and benefits verification | AI agents check coverage and benefits in payer portals ahead of appointments, capture what the payer showed with the reference and date, and write the result back to the practice system. Specialists handle every exception. |
| Dental insurance verification | Checks of eligibility, annual maximum, deductible, frequencies, waiting periods and plan clauses before the visit, with evidence kept for each check. |
| Patient registration | Patient and subscriber details checked and entered so claims start with the right demographic and insurance data. |
| Prior authorization and predetermination | Requests prepared, submitted and tracked to a decision, with the result recorded for the claim. |
| Dental coding (CDT) and claim preparation | CDT codes checked against the clinical record and claims prepared with the attachments and narratives the payer asks for. |
| Medical coding and charge entry | CPT, ICD-10-CM and HCPCS Level II coding and charge entry, reviewed before claims are submitted. |
| Claims submission and status follow-up | Claims submitted and followed until the payer issues a decision. |
| Payment posting and reconciliation | Insurance payments and adjustments posted to the right claim and reconciled with deposits. |
| Denial management and appeals | Denials worked by cause, corrected or appealed, and repeat causes reported back to the practice. |
| A/R follow-up and reporting | Unpaid claims followed up by age and payer, with regular reports on what is outstanding and why. |
| Free revenue cycle assessment | A review of how the practice's revenue cycle works today, with a written summary of what to fix first. |

### NAP consistency rule

Name, address and phone must match the master record exactly on the website,
Google, Bing Places (if used), LinkedIn, Clutch, G2, Crunchbase and any
directory: same spelling, same phone format, same website URL. Change the master
record first, then every profile on the same day, and log the change. Until an
address is approved, no profile shows one.

---

## D8. Bing Webmaster Tools (and Google Search Console)

The site reads two environment variables and renders the verification meta tags
when they are set:

- `BING_SITE_VERIFICATION`: the content value of Bing's
  `<meta name="msvalidate.01" content="...">` tag.
- `GOOGLE_SITE_VERIFICATION`: the content value of Google's HTML tag method.

### First, confirm Google Search Console is verified

The live site carries no `google-site-verification` tag and the domain's only
DNS TXT record is the Hostinger mail SPF record (checked 14 December 2026), so
there is no outside evidence that Search Console is set up. It may still be
verified by HTML file, Analytics or Tag Manager. Whoever holds the Google
account opens Search Console and checks that `convergeflow.si` is listed as a
verified property. If it is not, do "Verify Google" below first: the Bing
import and the D9 baseline exports both depend on it.

### Verify Bing

1. Sign in to Bing Webmaster Tools (bing.com/webmasters) with the company
   Microsoft account [owner].
2. **Fastest option:** if Google Search Console is already verified, choose
   "Import from Google Search Console". It imports the site and its sitemaps;
   skip to "Submit the sitemap" below.
3. **Otherwise:** add the site manually as `https://www.convergeflow.si/` and
   choose the **HTML Meta Tag** method.
4. Copy only the value inside `content="..."` from the tag Bing shows.
5. In Vercel: Project, Settings, Environment Variables. Add
   `BING_SITE_VERIFICATION` with that value for the **Production** environment.
6. Redeploy production (environment variables apply on the next deployment).
7. Open https://www.convergeflow.si/, view the page source and search for
   `msvalidate.01` to confirm the tag is there.
8. Back in Bing Webmaster Tools, click **Verify**. Keep the variable set
   afterwards; removing it can un-verify the site.

### Verify Google (if not done yet)

1. In Google Search Console, add a **URL prefix** property for
   `https://www.convergeflow.si/` and choose the **HTML tag** method.
2. Copy the content value into `GOOGLE_SITE_VERIFICATION` (Production) in
   Vercel, redeploy, check the page source for `google-site-verification`, then
   click Verify.
3. If someone has DNS access, a **Domain** property verified by a DNS TXT
   record is better: it covers every subdomain and protocol.

### Submit the sitemap

- Bing Webmaster Tools: Sitemaps, Submit sitemap:
  `https://www.convergeflow.si/sitemap.xml`
- Google Search Console: Sitemaps, add `sitemap.xml`.
- The site's robots.txt already points crawlers to the sitemap. Check both tools
  a few days later for "Success" and the number of discovered URLs.

### IndexNow (optional)

IndexNow lets the site tell Bing and other participating engines the moment a
URL changes. It is not set up on the site. If wanted, a developer would generate
a key, host the key file at the site root and send changed URLs to the IndexNow
endpoint on each deploy. The sitemap's last-modified dates already cover the
basics, so treat this as a later improvement, not a launch task.

---

## O1. Open Dental vendor directory

### Where to look

- **Third-party vendors:** https://www.opendental.com/site/vendorsthirdparty.html
  Open Dental says it lists vendors there who have an available product with a
  verified API status, grouped by status.
- **Supplemental services:** https://www.opendental.com/site/vendorssupplementalservices.html
  Service vendors grouped by type, including revenue cycle. This is the most
  likely fit for a managed service.
- **Consultants:** https://opendental.com/site/vendorsconsultant.html

### How to apply

1. Ask engineering how ConvergeFlow's automated checks and write-back connect to
   Open Dental (for example, the Open Dental API) and what developer status that
   gives us [confirm]. The third-party vendors page depends on it.
2. Check the vendor pages for the current contact. At the time of writing, Open
   Dental's vendor page directs listing requests to its vendor relations team at
   vendor.relations@opendental.com.
3. Send the email below from a company address, with [name] as the contact.
4. Log the date, reply and any criteria Open Dental gives.

### Rules

- **Do not claim an existing partnership, authorization or endorsement** in the
  email, on the site or on any profile.
- Even if Open Dental lists ConvergeFlow, the content brief still forbids
  "Open Dental authorized vendor" and partnership wording. Update the brief only
  after [approver] and Open Dental confirm the exact wording allowed.

### Application email

```text
Subject: Listing request: ConvergeFlow, revenue cycle services for Open Dental practices

Hello Open Dental vendor relations team,

I'm writing to ask how ConvergeFlow can be considered for a listing on your vendor pages, most likely under supplemental services (revenue cycle) [and the third-party vendors page, if our API status qualifies].

ConvergeFlow is a managed revenue cycle management service for dental and medical practices, dental service organizations and multi-location groups in the United States. For practices on Open Dental, AI agents check eligibility and benefits across payer portals ahead of appointments, capture a screenshot or PDF of what the payer showed with the payer reference and date, and write the result back to Open Dental. Our specialists review the results and own every exception, such as portal changes, multi-factor authentication prompts and unclear records.

Practices choose the stages in scope: patient registration, eligibility and benefits verification, prior authorization and predetermination, dental coding (CDT) and claim preparation, claims submission and status follow-up, payment posting and reconciliation, denial management and appeals, and A/R follow-up and reporting. We work as each practice's HIPAA business associate and sign a Business Associate Agreement before any patient data is shared.

[How ConvergeFlow connects to Open Dental, our developer status, and which data we read and write. Confirm with engineering before sending.]

Could you tell us what you need from us to be reviewed for a listing, and whether there are criteria we should meet first?

Website: https://www.convergeflow.si/

[Name], [Title]
ConvergeFlow
[Phone] | [Email]
```

Listing text, if Open Dental asks for a short description:

```text
Managed revenue cycle management for dental and medical practices. AI agents verify eligibility and benefits in payer portals and write results back to Open Dental; specialists own every exception, claim and follow-up.
```

---

## O2. LinkedIn company page

### Setup steps

1. From a personal LinkedIn account of [admin], go to For Business, Create a
   Company Page, Company.
2. Name: **ConvergeFlow**. Public URL: `linkedin.com/company/convergeflow`
   [check availability].
3. Website: https://www.convergeflow.si/
4. Industry: the closest option in LinkedIn's list, for example "Business
   Consulting and Services" or "Hospitals and Health Care" [choose one]. Avoid
   industries that imply where staff are located.
5. Company size and type: company size is required. Ask [approver] which range
   to select (the brief forbids publishing staff numbers elsewhere). Type:
   Privately held [confirm].
6. Location and founded year: leave blank until approved.
7. Logo (square, 300 x 300 px or larger) and cover image (1128 x 191 px).
8. Add the tagline, About text and specialties below.
9. Add a second admin [name] so the page is never tied to one person.
10. Add the page URL to the sameAs list (see S8).

### Tagline (120 characters maximum)

```text
Managed RCM for US dental and medical practices: AI agents do the portal work, specialists own the outcome.
```

### About (2,000 characters maximum)

```text
ConvergeFlow is a managed revenue cycle management (RCM) service for dental and medical practices, dental service organizations (DSOs) and multi-location groups across the United States.

AI agents do the portal work; specialists own the outcome. Agents check eligibility and benefits across payer portals ahead of appointments, capture a screenshot or PDF of what the payer showed with the payer reference and date, and write the result back to the practice system. Our specialists review the results and own every exception: portal changes, multi-factor authentication prompts, unclear records and appeals.

Practices choose the stages in scope:
- Patient registration
- Eligibility and benefits verification
- Prior authorization and predetermination
- Dental coding (CDT) and claim preparation
- Medical coding (CPT, ICD-10-CM, HCPCS Level II) and charge entry
- Claims submission and status follow-up
- Payment posting and reconciliation
- Denial management and appeals
- A/R follow-up and reporting

Before work starts, we agree scope, owners, escalation contacts and reporting. Queues are reviewed daily and trends weekly. Every handoff has a named owner and a documented status, and evidence is kept for every step: portal captures, payer references, timestamps and submission proof.

Automated checks and write-back start with Open Dental. In other practice management and EHR systems, our specialists work through the user access the practice approves.

We work as each practice's HIPAA business associate and sign a Business Associate Agreement before any patient data is shared.

Start with a free revenue cycle assessment: https://www.convergeflow.si/assessment/
```

### Specialties

LinkedIn allows up to 20. Enter these:

- Revenue cycle management
- Dental billing
- Medical billing
- Dental insurance verification
- Eligibility and benefits verification
- Prior authorization
- Dental coding
- Medical coding
- Claims submission
- Payment posting
- Denial management
- Accounts receivable follow-up
- Patient registration
- Open Dental
- DSO revenue cycle management
- AI agents for revenue cycle

### First four posts (outlines)

Rules for every post: facts from the brief only, no client names or results, no
patient data in any image (use mock data clearly marked as an example), one
link per post, no em dashes.

1. **Introduction: how ConvergeFlow works.** Hook: who does the payer portal
   work, and who owns the result? Body: agents check eligibility and benefits
   ahead of appointments and capture proof of what the payer showed; specialists
   review and own every exception; every handoff has a named owner. Close:
   "How it works" link: https://www.convergeflow.si/how-it-works/
2. **Educational: the dental insurance verification check.** Hook: the ten
   things to confirm before a patient sits down. Body: list eligibility,
   effective dates, plan type and network, annual maximum, deductible, coverage
   percentages, frequency limits, waiting periods, plan clauses, coordination of
   benefits. Close: link to the checklist article
   https://www.convergeflow.si/resources/dental-insurance-verification-checklist/
3. **Educational: six revenue cycle KPIs.** Hook: six numbers that show whether
   a practice is paid on time. Body: days in A/R, clean claim rate, denial rate,
   net collection rate, receivables over 90 days, verification completed before
   the visit; commonly cited ranges only (days in A/R under 30 to 40, clean claim
   rate 95%+, denial rate under 5%). Close:
   https://www.convergeflow.si/resources/revenue-cycle-kpis/
4. **Offer: the free revenue cycle assessment.** Hook: where do claims and
   payments stall in your practice? Body: what the assessment is (a review of
   how the revenue cycle works today, with a written summary of what to fix
   first), how it starts (short form, scoping call), the reminder not to send
   patient information through the form. No turnaround time. Close:
   https://www.convergeflow.si/assessment/

### Employee-linking checklist

- [ ] [Approver] confirms that staff may list ConvergeFlow as their employer.
      Personal profiles show each person's location publicly, and the brief
      keeps staff locations off company channels; decide this once, in writing.
- [ ] Each employee sets their current position with the **ConvergeFlow company
      page selected** from the dropdown, so the logo links to the page (typing
      the name without selecting it creates an unlinked entry).
- [ ] Job titles follow an agreed list [titles].
- [ ] Personal headlines and posts do not state client names, results, prices,
      certifications or partnerships.
- [ ] Employees disclose that they work at ConvergeFlow when they comment on
      billing topics (see O7).
- [ ] Page admins: at least two, reviewed every quarter.

---

## O3. Clutch, G2 and Crunchbase

### Short description (use on all three)

```text
ConvergeFlow is a managed revenue cycle management service for dental and medical practices, DSOs and multi-location groups across the United States.
```

### Long description (use on all three)

```text
ConvergeFlow is a managed revenue cycle management (RCM) service for dental and medical practices, dental service organizations (DSOs) and multi-location groups across the United States. AI agents do the payer portal work: they check eligibility and benefits ahead of appointments, capture a screenshot or PDF of what the payer showed with the payer reference and date, and write the result back to the practice system. Specialists review the results and own every exception. Practices choose the stages in scope, from patient registration, insurance verification and prior authorization to dental and medical coding, claims submission, payment posting, denial management and A/R follow-up. Automated checks and write-back start with Open Dental. ConvergeFlow works as each practice's HIPAA business associate and signs a Business Associate Agreement before any patient data is shared. Pricing is set in a written proposal: dedicated staffing billed hourly or a percentage of collections.
```

### Clutch

1. Create the profile through Clutch's "get listed" page with the company
   account.
2. Service lines: pick the closest options Clutch offers for business process
   or back-office outsourcing and healthcare-related services [confirm the exact
   names in Clutch's picker].
3. Industry focus: medical and healthcare. Client focus: small and midmarket
   practices and groups [confirm].
4. Minimum project size and hourly rate: choose "undisclosed" if offered. Never
   enter a figure without approval; the brief forbids publishing prices.
5. Clutch builds reviews from verified client references. Follow O4 before
   inviting anyone.

### G2

1. G2 is mainly a software review site. ConvergeFlow is a managed service, so
   **do not list it in a software category** (such as medical billing software
   or RCM software): that misdescribes what we sell.
2. List it only if G2 offers a services category that fits a managed revenue
   cycle or medical billing service [check G2's current categories]. If none
   fits, skip G2 for now.
3. Claim or create the profile through G2's seller portal with the company
   account.

### Crunchbase

1. Create an organization profile with the company account.
2. Industries: pick from Crunchbase's list, for example Health Care, Medical,
   Dental, Billing, Outsourcing, Artificial Intelligence (AI) [confirm the exact
   names in the picker; choose four to six].
3. Founded date, headquarters location, employee count and funding: leave blank
   until approved.
4. Add the website, LinkedIn page and contact email from the master record.

### Consistency checklist

- [ ] Name exactly "ConvergeFlow" on every platform.
- [ ] Website exactly `https://www.convergeflow.si/` (no tracking parameters in
      the main website field).
- [ ] Phone and email exactly as in the master record.
- [ ] No address, city, founding year, staff count or price fields filled in
      without approval.
- [ ] Same short and long description, word for word.
- [ ] Same logo file.
- [ ] Categories describe a managed RCM service, not software, not a clinical
      provider.
- [ ] No claims of partnership, certification, awards, results or clients.
- [ ] Profile URL logged and added to the sameAs list (S8).

---

## O4. Reviews

### Rules

- **No incentives of any kind.** No discounts, credits, gift cards, donations,
  prize draws or favors in exchange for a review, positive or not. The Federal
  Trade Commission's rule on consumer reviews and testimonials prohibits
  incentives conditioned on what a review says, and most platforms ban review
  incentives entirely.
- **Ask everyone, not only happy clients.** Ask every active client at the same
  milestones. Do not skip a client because you expect a negative review, and do
  not send unhappy clients to a private form instead (review gating breaks
  Google's policy).
- **No patient information.** Ask reviewers not to mention patients, cases or
  anything that could identify a patient. Never post screenshots of client
  systems.
- **Replies never reveal anything about a client's account.** Thank the reviewer
  in general terms and take any specific issue offline. Do not confirm details
  of the relationship, volumes or patient matters in a public reply.
- **No reviews from staff, family, contractors or friends**, and never write a
  review for a client to post or edit one for them.
- **Reviews stay off the website** until the content brief is updated to allow
  testimonials and [approver] signs off.

### When to ask

- After the first full month of reporting following go-live.
- At each [quarterly or six-month] review meeting.
- Never during an open billing dispute or contract negotiation; ask at the next
  scheduled milestone instead, as for every client.

### Process

1. The account owner confirms the client contact is the right person (usually
   the practice owner, office manager or billing lead).
2. Send the email below from the account owner's address, with direct links to
   the platform [Google, Clutch, G2 or LinkedIn recommendation].
3. Send at most one reminder, seven days later.
4. Log the request date, platform and outcome in [tracker].
5. Reply to every review within [number] business days, positive or negative,
   following the rules above.

### Email template

```text
Subject: Would you share a short review of ConvergeFlow?

Hello [First name],

Thank you for working with us on [stages in scope] for [Practice name]. We ask every practice we work with for an honest review at this point, whatever their experience has been.

If you have a few minutes, you can leave a review here:
[Platform link]

A few notes:
- Please don't mention patients, patient details or anything from your practice records.
- There is no reward or discount for reviewing, and you're free to say what you think.
- If something isn't working, I'd also like to hear it directly so we can fix it.

Thank you,
[Account owner name]
ConvergeFlow
```

---

## O5. Roundup outreach

### How to find the articles

1. Search Google (and Bing) in a private window for:
   - "best dental billing companies"
   - "top dental billing companies 2027"
   - "outsourced dental billing services"
   - "dental insurance verification companies"
   - "medical billing companies for small practices"
   - intitle:"dental billing companies"
2. Check which sources AI answers cite for the same questions (Perplexity and
   Copilot show citations; see `ai-visibility-prompts.csv`). Those sources are
   priority targets.
3. Keep only pages that are editorial lists by publishers, associations,
   consultants or software vendors that list several companies. Skip lists
   written by a billing company that ranks itself first unless it invites
   submissions.
4. For each page, log: URL, publisher, author, last updated date, whether it
   ranks on page one, contact route, whether inclusion is paid, status, date
   pitched and follow-up date [tracker].
5. If inclusion is paid, decline unless [approver] agrees it is worth it as
   advertising, and then only with the link marked as sponsored. Never pay for a
   followed link.

### Pitch email template

```text
Subject: A dental billing service for your [article title] list

Hello [Name],

I read your article "[article title]" and found the [specific section] useful. I'd like to suggest ConvergeFlow for the next update.

ConvergeFlow is a managed revenue cycle management service for dental and medical practices, DSOs and multi-location groups across the United States. What may be useful for your readers:

- AI agents check eligibility and benefits in payer portals ahead of appointments and capture a screenshot or PDF of what the payer showed, with the payer reference and date. Specialists own every exception.
- Automated checks and write-back start with Open Dental.
- Practices choose the stages in scope, from verification and coding to payment posting, denials and A/R follow-up.
- We sign a Business Associate Agreement before any patient data is shared.
- Pricing is set in a written proposal, either dedicated staffing billed hourly or a percentage of collections.

Happy to answer questions or provide a short description and logo. Website: https://www.convergeflow.si/

[Name], [Title]
ConvergeFlow
```

Send one follow-up after seven days, then stop.

### Facts you may offer

- Service model: managed RCM; AI agents do the portal work, specialists own the
  outcome.
- Who it is for: dental and medical practices, DSOs and multi-location groups in
  the United States.
- Systems: Open Dental first for automated checks and write-back; other systems
  through user access the practice approves, confirmed during scoping.
- Stages offered (the nine stages in the brief).
- Evidence: portal captures, payer references, timestamps and submission proof
  kept for every step.
- Security as published: HIPAA business associate, BAA before data is shared,
  encryption in transit and at rest, encrypted credential vault with role-based
  access, audit logs, minimum-necessary protected health information (PHI), data
  returned or deleted at the end of the agreement. No certification.
- Pricing models (no figures) and the free revenue cycle assessment.

If a writer asks for client counts, results, prices, founding year or location,
say these are not published.

---

## O6. Guest articles and podcasts

### Six pitch topics

Each one is built on an article already on the site, so the facts and framing
are approved.

1. **What AI agents can and can't do in revenue cycle management.** Which portal
   tasks suit agents, where trained people still decide, and how to check an
   agent's work. Source:
   https://www.convergeflow.si/resources/ai-agents-revenue-cycle-management/
2. **The ten-point dental insurance verification check.** What to confirm
   before every appointment and why it should be finished ahead of the visit.
   Source: https://www.convergeflow.si/resources/dental-insurance-verification-checklist/
3. **In-house or outsourced dental billing: how to decide.** Staff capacity,
   cost of errors, control and the signs it is time to change. Source:
   https://www.convergeflow.si/resources/in-house-vs-outsourced-dental-billing/
4. **Six revenue cycle numbers a practice owner should read every month.** Days
   in A/R, clean claim rate, denial rate, net collection rate, receivables over
   90 days and verification before the visit. Source:
   https://www.convergeflow.si/resources/revenue-cycle-kpis/
5. **Running one billing standard across every location.** What DSOs and
   multi-location groups standardize first and how to compare offices fairly.
   Source: https://www.convergeflow.si/resources/rcm-for-dsos-multi-location-groups/
6. **Reconciling ERA and EFT: how practices catch underpayments.** How payments
   reach the ledger and what to check during reconciliation. Source:
   https://www.convergeflow.si/resources/era-eft-payment-posting-explained/

### Where to pitch

- Dental practice-management publications and their contributor programs
  [list target titles and check each one's contributor guidelines].
- Medical practice-management publications for topics 1, 4 and 6 [list].
- Podcasts for dental office managers, practice owners and DSO leaders [list].
- Associations' newsletters and blogs that accept member or vendor education
  pieces (see G8).

### Pitch template

```text
Subject: Article idea for [publication or podcast]: [topic title]

Hello [Name],

I'm [Name], [Title] at ConvergeFlow, a managed revenue cycle management service for US dental and medical practices. I'd like to offer [an original article / a conversation] for [publication or podcast] on [topic title].

The angle: [one sentence on the reader's problem].

What readers would take away:
- [Takeaway 1]
- [Takeaway 2]
- [Takeaway 3]

It would be practical and vendor-neutral: no product pitch, and every benchmark is a commonly cited range with its source. [For articles: about [word count] words, original and not published elsewhere.]

A related piece we've published: [source article URL]

Thank you for considering it,
[Name], [Title]
ConvergeFlow
https://www.convergeflow.si/
```

Spokesperson bio (fill in, no years in business, staff numbers or results):
[Name] is [title] at ConvergeFlow, a managed revenue cycle management service
for dental and medical practices, DSOs and multi-location groups across the
United States. [One approved sentence on their role.]

---

## O7. Community participation

### Rules

1. **Disclose your affiliation every time** you discuss billing, verification,
   coding or vendors, at the start of the comment: "(I work at ConvergeFlow, a
   dental and medical billing service.)"
2. **No astroturfing.** Use your own real account. No new or anonymous accounts
   created to promote ConvergeFlow, no posts pretending to be a practice, no
   "has anyone tried ConvergeFlow?" questions planted by staff or friends, no
   coordinated upvotes, no paid posts.
3. **Follow each community's rules.** Read the rules or sidebar first. Many
   groups ban self-promotion; there, help without mentioning ConvergeFlow at all.
4. **Help first.** Answer the question fully in the reply itself. Link to a
   ConvergeFlow article only when it adds something and the rules allow it. Aim
   for no more than one contribution in ten mentioning ConvergeFlow.
5. **No patient or client information, ever.** If someone posts patient details,
   do not quote or engage with them; suggest they remove the post.
6. **Facts from the brief only.** No prices, results, guarantees or claims about
   competitors.
7. **No unsolicited direct messages** pitching the service.
8. Log each contribution in [tracker] (community, link, date, topic).

### Where

- Reddit: r/Dentistry, plus r/medicalbilling and r/MedicalCoding for
  medical-side questions.
- Dentaltown message boards, especially practice management and insurance
  topics [check Dentaltown's rules for vendors before posting].
- Facebook groups for dental office managers, billing coordinators and Open
  Dental users [group names; confirm each group's promotion rules].

### Examples of genuinely helpful replies

**Question:** "We keep getting denials for frequency limits on cleanings and
bitewings. How do we stop this?"

```text
(I work at ConvergeFlow, a dental and medical billing service.)

Two things usually fix most of these. First, check how the plan counts the limit, because "twice per calendar year" and "once every six months" deny different appointments. Ask for the last date of service for each limited code, including visits at other offices. Second, record the result in the patient's insurance notes before the visit so the front desk can tell the patient if they may owe for it. If a denial still comes back, compare the payer's history with yours before appealing; sometimes another office billed the service.
```

**Question:** "Our days in A/R is 52. Is that bad?"

```text
(Disclosure: I work at ConvergeFlow, a billing service.)

A commonly cited target is under 30 to 40 days, but your own trend matters more than one number. Days in A/R is total accounts receivable divided by average daily charges, usually over the last 90 days. Split it by payer and by age bucket: if most of it sits over 90 days, the problem is follow-up on old claims; if it's spread evenly, look at how long claims take to go out after the visit and at denials coming back for rework.
```

**Question:** "Thinking of outsourcing billing. What should we ask?"

```text
(I work at ConvergeFlow, so take this with that in mind, but these apply to any vendor including us.)

Ask whether they sign a Business Associate Agreement before seeing any patient data, who is the named person responsible for your account, what record you get of each task (for example, what the payer portal showed and when), how every fee is calculated in writing, and how you get your data back if you leave. Also ask which stages they take on and which stay with your team, so nothing falls between the two.
```

---

## S8. sameAs runbook

Every time a new official profile goes live, add it to the site's Organization
schema so search engines and AI systems can connect the profiles to the site.

1. Check the live profile against the master record: name, website, phone, no
   address unless approved.
2. Copy the profile's clean public URL: `https://`, no tracking parameters, no
   session or edit links. Examples:
   `https://www.linkedin.com/company/[slug]/`,
   `https://www.crunchbase.com/organization/[slug]`,
   `https://clutch.co/profile/[slug]`.
3. Add the URL as a new string in the `SAME_AS` list in `src/lib/site.ts` (the
   code reads it into the Organization schema).
4. Commit with a message such as "Add [platform] profile to sameAs" and redeploy
   production.
5. Check: view the homepage source and find the URL inside `"sameAs"`, then run
   the homepage through Google's Rich Results Test or the Schema.org validator.
6. Record it in the profile log below.
7. If a profile is closed or its URL changes, update or remove it in `SAME_AS`
   and redeploy the same day.

Rules: only profiles ConvergeFlow owns and controls (company pages and claimed
listings), never personal profiles, articles about us or third-party review
pages. Keep NAP identical across every profile in the list.

### Profile log

| Platform | URL | Live date | Owner | NAP checked | Added to SAME_AS |
| --- | --- | --- | --- | --- | --- |
| LinkedIn | [url] | [date] | [owner] | [Y/N] | [date] |
| Crunchbase | [url] | [date] | [owner] | [Y/N] | [date] |
| Clutch | [url] | [date] | [owner] | [Y/N] | [date] |
| G2 (if listed) | [url] | [date] | [owner] | [Y/N] | [date] |
| Google Business Profile (if eligible) | [url] | [date] | [owner] | [Y/N] | [date] |

---

## G7. convergeflow.com defensive domain

> **Status (14 December 2026): do not buy .com yet.** convergeflow.com is
> registered and parked on Afternic (GoDaddy's resale market), so it would be
> an aftermarket negotiation, typically four figures, not a registration fee.
> It would also not solve the name collision, which is with convergeflow.ai and
> convergeflow.io, two live sites run by other businesses. Spend the effort on
> O1 to O3 instead. convergeflow.net was unregistered (about $13.50 a year) and
> is worth taking only as a 301 redirect to stop anyone else using it; steps 2,
> 4 and 5 below apply to it the same way.

1. **Check availability** at [registrar] or with ICANN's lookup tool
   (lookup.icann.org).
2. **If it is available,** register it with the company account, turn on
   auto-renew, registrar lock and privacy, and record the renewal date.
3. **If it is taken,** note who holds it and whether it is for sale. If it is an
   active business using the name, stop and ask counsel before contacting
   anyone. A purchase needs [approver] sign-off on budget and should go through
   an escrow service.
4. **If bought, redirect every path** to the live site with a permanent **301**:
   - Preferred: add `convergeflow.com` and `www.convergeflow.com` to the Vercel
     project as domains set to **redirect** to `www.convergeflow.si` with status
     **301**, and set the DNS records Vercel shows.
   - Only use registrar forwarding if it is a permanent 301 that keeps the path
     and does not frame or mask the destination.
5. **Test** that each of these returns one 301 to the matching
   `https://www.convergeflow.si/...` URL:
   - `http://convergeflow.com/`
   - `https://convergeflow.com/services/`
   - `https://www.convergeflow.com/resources/revenue-cycle-kpis/`
   - `https://convergeflow.com/demo/?x=1`
6. **No content of its own:** no pages, no separate sitemap, never used on
   profiles or in `SAME_AS`. The canonical site is https://www.convergeflow.si.
7. If the domain will not send email, publish DNS records that block spoofing:
   a null MX record, SPF `v=spf1 -all` and DMARC `v=DMARC1; p=reject`.

---

## G8. US backlink targets

### Categories

1. **US dental associations and state dental societies:** vendor, exhibitor,
   affiliate-member and member-benefit directories; annual meeting exhibitor
   lists; newsletters that accept education pieces. Also specialty associations
   matching the specialty workflows (orthodontics, periodontics, prosthodontics)
   and dental office manager associations [list targets].
2. **Dental practice-management publications:** contributed articles (O6),
   expert comments and roundup inclusion (O5). Medical practice-management
   publications for medical-side topics.
3. **Open Dental community:** Open Dental's vendor pages (O1) and Open Dental
   user groups and consultants' resource lists [list targets].
4. **US healthcare business directories:** Clutch and Crunchbase (O3), state
   and local business directories for the approved business location once an
   address is approved, and healthcare vendor directories that review
   submissions [list targets].

### Rules

- **Relevance over volume.** One link from a dental or medical practice
  audience is worth more than many from general directories.
- **No paid link schemes.** No buying followed links, no link exchanges, no
  private blog networks, no articles on sites that exist to sell links, no
  sitewide footer links. Paid listings and sponsorships are fine as advertising
  only if the link is marked sponsored or nofollow; never negotiate for a
  followed link.
- **Natural anchor text.** Ask for the brand name or the URL. Never request
  keyword-stuffed anchors.
- **Useful destinations.** Point links to the page that helps the reader most:
  an article, a tool or the homepage.
- **Same facts everywhere.** Every description follows the master record and the
  content brief.
- Log every target and result in [tracker]: URL, category, contact, status,
  link type (followed, nofollow, sponsored), date live.

---

## D9. Baseline exports

A crawl and lab speed baseline were captured on 11 December 2026 in
`docs/seo/baseline-2026-12-11/`:

- `pages.csv` and `pages.json`: every URL in the sitemap (35 pages), with
  status, title and description lengths, H1, schema types, word counts, in-body
  links and robots directives (from `scripts/seo-baseline.mjs`).
- `web-vitals-mobile-lab.txt`: mobile lab First Contentful Paint, Largest
  Contentful Paint, Cumulative Layout Shift, Total Blocking Time and page weight
  for four URLs (from `scripts/web-vitals.mjs`).

Add these exports to the same folder once Search Console and Bing are verified.
Use the file names below so the next baseline can be compared one to one. If a
tool holds less than three months of data, export what it has and note the
start date in the file name.

### Google Search Console

1. **Performance, last 3 months, by query:** Performance, Search results, Date
   "Last 3 months", Search type "Web", Export, Download CSV. Save the Queries
   file as `gsc-performance-queries-last-3-months.csv`.
2. **Performance, last 3 months, by page:** from the same export, save the
   Pages file as `gsc-performance-pages-last-3-months.csv`. Keep the rest of the
   export (Countries, Devices, Dates) in `gsc-performance-last-3-months/`.
3. **Indexing report:** Indexing, Pages, Export. Save as
   `gsc-indexing-pages.csv` (keep the "why pages aren't indexed" detail).
4. **Core Web Vitals report:** Experience, Core Web Vitals, open Mobile, Export,
   save as `gsc-cwv-mobile.csv`; repeat for Desktop as `gsc-cwv-desktop.csv`. If
   the report says there is not enough usage data, save a note saying so in
   `gsc-cwv-status.txt`; that is the baseline.

### Bing Webmaster Tools

5. **Search performance, last 3 months, by page:** Search Performance, last 3
   months, Pages tab, Export. Save as `bing-performance-pages-last-3-months.csv`.
6. **Search performance, last 3 months, by query:** Keywords tab, Export. Save
   as `bing-performance-keywords-last-3-months.csv`.
7. **Indexing:** Site Explorer (or the indexed pages view), Export. Save as
   `bing-indexed-pages.csv`. Bing has no Core Web Vitals report; the Google
   report and the lab file cover it.
