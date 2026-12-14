import type { GuidePage } from "./types";

/**
 * /compare/: the hub for the comparison pages (action plan X6a). A draft with
 * the four leaves, so the whole set (hub, leaves, links between them) turns
 * indexable in one change once the competitor facts are confirmed: set draft
 * to false here, in the four leaf files and in routes.ts.
 */
const page: GuidePage = {
  route: "/compare/",
  label: "Compare",
  kind: "compare",
  draft: true,
  seo: {
    title: "Compare Dental Billing & RCM Companies | ConvergeFlow",
    description:
      "Side-by-side comparisons of ConvergeFlow and other dental billing and revenue cycle companies on scope, systems, proof of work, security and pricing.",
  },
  hero: {
    eyebrow: "Compare",
    title: "Compare billing partners",
    accent: "on what they publish.",
    lead: "Side-by-side comparisons of ConvergeFlow and other dental billing and revenue cycle management companies, built only from what each company publishes, so you can check every point yourself.",
  },
  related: [
    "/compare/eassist-alternative/",
    "/compare/dental-claim-support-vs-convergeflow/",
    "/compare/medusind-alternative/",
    "/compare/best-dental-billing-companies/",
  ],
  updated: "2026-12-14",
  body: `**Quick answer:** These pages compare ConvergeFlow with other dental billing and revenue cycle management (RCM) companies using only what each company publishes. Every comparison covers the same ground: services in scope, practice systems, delivery model, proof of work, reporting, security terms and pricing, so you can line vendors up on the same questions and check each point with them.

ConvergeFlow wrote these pages. Treat them as one input, check every point with each company, and judge them against your own practice's numbers.

## What does each comparison cover?

- **Scope.** Which revenue cycle stages each company handles, from verification and coding to claims, payment posting, denials and accounts receivable (A/R) follow-up, and what stays with your team.
- **Practice systems.** Which practice management systems each company names, and how results get back into the patient record.
- **Delivery model.** Software your staff runs, staff you manage, or a managed service where the vendor owns the outcome.
- **Proof of work.** What evidence you receive for each verification, claim and payer follow-up.
- **Reporting.** What you see each day, week and month, and who explains it.
- **Security and agreements.** Whether a Business Associate Agreement (BAA) is offered and what the published security terms say.
- **Pricing transparency.** Whether prices are published or set in a written proposal.

## The comparisons

- [eAssist alternative](/compare/eassist-alternative/): eAssist Dental Solutions and ConvergeFlow side by side.
- [Dental Claim Support vs ConvergeFlow](/compare/dental-claim-support-vs-convergeflow/): two dental billing services compared point by point, including Dental Claim Support's published prices.
- [Medusind alternative](/compare/medusind-alternative/): Medusind and ConvergeFlow for dental and medical practices.
- [Best dental billing companies](/compare/best-dental-billing-companies/): the companies that recur across this year's "best dental billing companies" lists, and how those lists are made.

## How should you use these pages?

Start with your own baseline: claim volume, days in A/R, denial rate and the stages your team struggles to keep up with. Then ask every vendor the same questions, in writing. [How to choose an RCM partner](/resources/how-to-choose-rcm-partner/) lists twelve, covering compliance, accountability, proof of work, pricing and exit terms.

Ask each vendor for a written proposal that names the stages in scope, the reporting you will receive and the terms for leaving. If you want to see where your own claims and payments stall before you compare anyone, a [free revenue cycle assessment](/assessment/) reviews how your revenue cycle works today, with a written summary of what to fix first.

## Frequently asked questions

**Who wrote these comparisons?**
ConvergeFlow wrote them, using each company's own website, press releases and published pricing. Where a detail could not be confirmed from those sources, the page says so instead of guessing.

**How current are they?**
Each page shows the date it was last updated. Vendors change their services and prices, so confirm every point with the company before you sign anything.

**What if a detail about a company is wrong?**
Tell us through the [contact page](/contact/) and we will review it against the company's published information.
`,
  cta: {
    title: "Compare against your own",
    accent: "numbers first.",
    body: "A free revenue cycle assessment reviews where claims and payments stall in your practice today, with a written summary of what to fix first.",
    actions: [
      { label: "Get a free assessment", href: "/assessment/" },
      { label: "Request a Demo", href: "/demo/" },
    ],
  },
};

export default page;
