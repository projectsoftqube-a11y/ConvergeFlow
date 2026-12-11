/**
 * How it works, technology, security and company pages.
 * Sources: RCM brochure pp. 2, 6; Dental billing brochure pp. 2, 6; V2 outlines 14–23.
 * Security statements: the brochure's stated practices (RCM brochure p. 6:
 * encrypted credentials, full audit trail, role-based access to evidence,
 * minimum-necessary PHI) plus the plain statements update note 2.7 asks for
 * (HIPAA business associate, BAA before any data is shared, encryption in
 * transit and at rest, data location and retention set in the agreement).
 * Hari to confirm these before launch. No certification, SOC 2 or badge is claimed. The Open Dental page is held (V2 plan) and
 * Open Dental is covered within Technology and How It Works.
 */
import type { SitePage } from "./types";

const DEMO = { label: "Request a Demo", href: "/demo/" };

export const CONTACT = {
  name: "Hari Patel",
  /** What Hari does for a visitor; his job title can replace this once confirmed. */
  role: "Your contact for scope and proposals",
  email: "hari@convergeflow.si",
  phone: "+1 (512) 733-3085",
  tel: "+15127333085",
  /** Shown with the phone number in the footer and on Contact. Hari to confirm (update note, P3). */
  hours: "Monday to Friday, 9am to 5pm Central Time",
  /** The business address, one line. Shown in the footer and on About once set (update note 2.10). */
  address: null as string | null,
};

/**
 * The founding clinical partner for About (update note 2.10), once they have
 * approved being named. Named team members live in src/content/site/people.ts.
 */
export const CLINICAL_PARTNER: { name: string; description: string } | null = null;

export const COMPANY_PAGES: SitePage[] = [
  /* -------------------------------------------------------- how it works */
  {
    route: "/how-it-works/",
    label: "Service delivery",
    group: "company",
    seo: {
      title: "How Outsourced Revenue Cycle Management Works | ConvergeFlow",
      description:
        "How the work starts: agree scope and owners, set up approved access, map your payers, confirm launch criteria, then run daily queues and weekly trend reports.",
    },
    hero: {
      eyebrow: "How it works",
      title: "An operating model",
      accent: "you can see.",
      lead: "Before we start, we agree on scope, owners and how we'll report, so you always know where every claim stands. Onboarding comes first; then the day-to-day work runs on an agreed rhythm.",
      actions: [DEMO, { label: "See the services", href: "/services/" }],
      visual: {
        kind: "photo",
        photo: { src: "/assets/photos/v2/how-it-works.jpg", alt: "Practice manager shaking hands with her account team across a meeting table", caption: "Your named team" },
        note: "Owners agreed before day one",
      },
    },
    sections: [
      {
        kind: "steps",
        eyebrow: "Getting started",
        title: "Onboarding",
        accent: "in five steps.",
        intro: "No fixed timeline is promised; the pace depends on your scope, systems and payers.",
        items: [
          { title: "Agree the scope and owners", body: "The stages we own, the work your practice keeps and who escalates to whom." },
          { title: "Prepare practice inputs", body: "Complete clinical records, provider details, payer contracts and a route for timely clarification." },
          { title: "Set up approved access", body: "Approved system access, starting with Open Dental; payer credentials encrypted in our vault with role-based access." },
          { title: "Map your payers once", body: "Each carrier routed to the right workflow, so verifications and follow-up run consistently." },
          { title: "Confirm launch criteria", body: "Work queues, escalation contacts, reporting cadence and acceptance criteria confirmed together." },
        ],
      },
      {
        kind: "cards",
        eyebrow: "Day to day",
        title: "Once we're live,",
        accent: "the work runs on schedule.",
        cols: 4,
        items: [
          { icon: "shield", title: "Verifications", body: "Run on schedule, ahead of every visit, with evidence recorded." },
          { icon: "send", title: "Claims", body: "Prepared, scrubbed and submitted with proof of transmission." },
          { icon: "coins", title: "Payments", body: "Remittances posted and matched to deposits." },
          { icon: "chart", title: "Follow-up", body: "Denials and aging balances worked by priority." },
        ],
      },
      {
        kind: "cards",
        eyebrow: "Handling exceptions",
        title: "When something doesn't fit,",
        accent: "a person handles it.",
        cols: 3,
        items: [
          { icon: "refresh", title: "Portal changes & MFA", body: "Specialists resolve portal changes, multi-factor prompts and access exceptions." },
          { icon: "chat", title: "Unclear records", body: "When a record is unclear, we ask the dentist or provider rather than guess." },
          { icon: "flag", title: "Holds", body: "Every hold is assigned an owner and cleared; nothing waits unowned." },
        ],
      },
      {
        kind: "cadence",
        eyebrow: "Reviewing agreed reports",
        title: "Quality controls",
        accent: "and client reporting.",
        items: [
          { icon: "clock", title: "Daily", body: "Incomplete records, claims on hold, rejections and unposted receipts." },
          { icon: "calendar", title: "Weekly", body: "Denial causes, aging balances, underpayments and attachment delays." },
          { icon: "chart", title: "Defined measures", body: "Charge lag, claim acceptance, denial rate and collections, defined with you." },
        ],
        note: "Targets are set from your baseline and agreed scope. No reimbursement outcome is guaranteed.",
      },
    ],
    faq: [
      { q: "How long does onboarding take?", a: "It depends on the stages in scope, your systems and the number of payers to map. We'll discuss a realistic plan in the demo rather than promise a fixed duration." },
      { q: "What do we need to provide?", a: "Complete clinical records, provider details, payer contracts, approved system and portal access, and someone who can answer clarification questions." },
      { q: "Who do we contact day to day?", a: "Escalation contacts are confirmed at the launch review, so your team knows who owns each kind of question." },
    ],
    cta: {
      title: "See the operating model",
      accent: "for your practice.",
      body: "We'll walk through scope, owners and reporting using your workflow.",
      actions: [DEMO, { label: "Technology", href: "/technology/" }],
    },
  },

  /* ---------------------------------------------------------- technology */
  {
    route: "/technology/",
    label: "Technology",
    group: "company",
    seo: {
      title: "AI Agents for Dental & Medical Billing | ConvergeFlow",
      description:
        "AI agents run payer-portal checks ahead of each appointment, capture proof of every result and write it back to your practice system. Specialists own the outcome.",
    },
    hero: {
      eyebrow: "Technology",
      title: "AI agents do the portal work.",
      accent: "Our specialists own the outcome.",
      lead: "Agents check eligibility and benefits across payer portals ahead of each appointment, capture proof of what the payer showed and write the result back to your practice system, starting with Open Dental. Our specialists review the results and own every exception.",
      actions: [DEMO, { label: "Security & data handling", href: "/technology/security/" }],
      visual: {
        kind: "document",
        doc: {
          kind: "insurance",
          title: "Verification result",
          ref: "Written back to your practice system",
          rows: [
            ["Source", "Payer portal"],
            ["Run", "Ahead of the visit"],
            ["Reviewed by", "Specialist"],
            ["Evidence", "Capture + reference"],
            ["Exceptions", "Routed to a person"],
            ["Delivered to", "Practice system"],
          ],
          stamp: "Returned",
          note: "Where staff already look",
        },
      },
    },
    sections: [
      {
        kind: "steps",
        eyebrow: "How information moves",
        title: "From your schedule",
        accent: "back to your system.",
        items: [
          { title: "Practice system", body: "Secure access to appointments and insurance data, starting with Open Dental." },
          { title: "Payer portals", body: "Checks and follow-up run across payer portals and approved channels." },
          { title: "Specialist review", body: "People review results and handle anything automation can't." },
          { title: "Evidence recorded", body: "Portal captures, reference numbers and timestamps stored securely." },
          { title: "Results written back", body: "Written back to your practice system, with the evidence behind each result." },
        ],
      },
      {
        kind: "cards",
        eyebrow: "What the AI agents do",
        title: "Agents for the repeatable steps,",
        accent: "people for the judgment.",
        intro: "Payer-portal work is high volume and the same every time, which suits automation. Exceptions, clinical questions and appeals stay with a trained person.",
        cols: 3,
        items: [
          { icon: "calendar", title: "Run checks ahead of appointments", body: "Agents work through the schedule ahead of each visit, checking eligibility and benefits across payer portals." },
          { icon: "eye", title: "Capture the proof", body: "Each result is saved with a screenshot or PDF of what the payer showed, the payer reference and the date." },
          { icon: "link", title: "Write results back", body: "The result and a note go into your practice system, starting with Open Dental, where your staff already look." },
        ],
      },
      {
        kind: "record",
        eyebrow: "Evidence you keep",
        title: "What a verification record",
        accent: "looks like.",
        body: ["Every check leaves a record your team can open: who the payer was, what it said and when, the proof captured at the time, and the note written into your practice system."],
        points: ["Payer reference number", "Date and time of the check", "Screenshot or PDF of the payer's response", "Note written into the practice system", "Specialist review of any exception"],
        doc: {
          kind: "insurance",
          title: "Verification record",
          ref: "Payer ref. 4471-2093",
          rows: [
            ["Checked", "03/12 · 2 days before visit"],
            ["Coverage", "Active · benefits recorded"],
            ["Proof", "Portal capture + PDF"],
            ["Written to", "Appointment note"],
            ["Reviewed by", "Specialist"],
          ],
          stamp: "Recorded",
          note: "Note added to the appointment",
        },
      },
      {
        kind: "split",
        eyebrow: "Workflow technology and specialist actions",
        title: "What runs automatically,",
        accent: "what a person owns.",
        practice: { title: "Workflow technology", items: ["Scheduled verification runs", "Moving information between systems", "Recording evidence and timestamps", "Queues, holds and status"] },
        team: { title: "Specialists", items: ["Portal changes, MFA and exceptions", "Coding review and provider queries", "Denial classification and appeals", "Payer contacts and account closure"] },
        note: "Automation supports staff review. Final payment always depends on payer adjudication.",
      },
      {
        kind: "evidence",
        eyebrow: "Evidence returned to the practice",
        title: "Evidence for",
        accent: "every check.",
        items: [
          { icon: "eye", title: "Portal captures", body: "What the payer showed at the time." },
          { icon: "stamp", title: "Reference numbers", body: "Payer references kept with the record." },
          { icon: "clock", title: "Timestamps", body: "When each check or submission happened." },
          { icon: "send", title: "Submission proof", body: "Batch, claim ID and attachment linkage." },
        ],
      },
      {
        kind: "feature",
        eyebrow: "Open Dental relationship",
        title: "Built into your PMS,",
        accent: "starting with Open Dental.",
        body: [
          "We start with [Open Dental](/open-dental-billing-services/) practices. Access to appointments and insurance data is approved by your practice, and results are written back where your staff already look.",
          "The supported versions, the information read and written, and how failures are handled are confirmed with you during setup. Other practice systems are confirmed during scoping.",
        ],
        points: ["Secure access to appointments and insurance data", "Results written back with evidence", "Setup details confirmed with your practice"],
        link: { label: "Security & data handling", href: "/technology/security/" },
      },
    ],
    faq: [
      { q: "Is the service fully automated?", a: "No. AI agents run the repeatable portal steps; specialists review the results and own decisions and exceptions. Final payment always depends on payer adjudication." },
      { q: "What do the AI agents actually do?", a: "They check eligibility and benefits across payer portals ahead of appointments, capture a screenshot or PDF of each result with the payer reference and date, and write the result back to your practice system. Read more in [AI agents in revenue cycle management](/resources/ai-agents-revenue-cycle-management/)." },
      { q: "Which practice systems do you support?", a: "We start with Open Dental. If your practice uses another system, we'll confirm what is supported during scoping." },
      { q: "What happens when a payer portal changes?", a: "Specialists resolve portal changes and MFA prompts so checks keep moving, and anything unresolved is visible in the daily queue." },
    ],
    cta: {
      title: "Results where your staff",
      accent: "already look.",
      body: "We'll show you how information moves for your practice, step by step.",
      actions: [DEMO, { label: "Security & data handling", href: "/technology/security/" }],
    },
  },

  /* ------------------------------------------------------------ security */
  {
    route: "/technology/security/",
    label: "Security & data handling",
    group: "company",
    seo: {
      title: "HIPAA Security & Data Handling for RCM | ConvergeFlow",
      description:
        "HIPAA business associate: BAA signed before any data is shared, encryption in transit and at rest, role-based access, audit logs and minimum-necessary PHI.",
    },
    hero: {
      eyebrow: "Security & data handling",
      title: "How we handle",
      accent: "your practice's information.",
      lead: "We work as your HIPAA business associate. A Business Associate Agreement is signed before any patient data is shared; data is encrypted in transit and at rest; access is limited by role; and every action leaves an audit trail.",
      actions: [{ label: "Request documentation", href: "/contact/" }, DEMO],
      visual: { kind: "none" },
      // Update note 2.7: plain statements. Hari to confirm before launch; no certification or badge is claimed.
      facts: ["BAA before any data is shared", "Full audit trail", "Role-based access", "Minimum-necessary PHI"],
    },
    sections: [
      {
        kind: "cards",
        eyebrow: "Information involved in the service",
        title: "What we work with,",
        accent: "and why.",
        cols: 4,
        items: [
          { icon: "calendar", title: "Appointments", body: "To verify coverage and prepare work ahead of each visit." },
          { icon: "shield", title: "Insurance details", body: "To check eligibility, benefits and authorization requirements." },
          { icon: "file", title: "Claims & remittances", body: "To prepare, submit, post and follow up on claims." },
          { icon: "key", title: "Payer credentials", body: "To access payer portals on your practice's behalf." },
        ],
      },
      {
        kind: "cards",
        eyebrow: "How we protect it",
        title: "The practices",
        accent: "we operate.",
        cols: 3,
        items: [
          { icon: "stamp", title: "HIPAA and a BAA first", body: "We work as your HIPAA business associate and sign a Business Associate Agreement with your practice before any patient data is shared." },
          { icon: "lock", title: "Encrypted in transit and at rest", body: "Data is encrypted when it moves and where it is stored. Payer credentials are kept in an encrypted vault." },
          { icon: "eye", title: "Role-based access", body: "People see only the accounts and evidence their role requires, through the system and payer access your practice approves." },
          { icon: "layers", title: "Audit logs", body: "Activity on checks, submissions and follow-up is logged, with portal captures, payer reference numbers and timestamps kept." },
          { icon: "shield", title: "Minimum-necessary PHI", body: "We work only with the information the agreed service requires: appointments, insurance details, claims and remittances." },
          { icon: "refresh", title: "Retention and return", body: "Evidence is kept for the term of your agreement. When the service ends, data is returned or deleted as the agreement sets out." },
        ],
      },
      {
        kind: "feature",
        eyebrow: "Data location and documentation",
        title: "Where your data lives,",
        accent: "in writing.",
        body: [
          "Patient information stays in your practice system and the payer portals. The evidence we keep is stored encrypted, and where it is stored and who may access it are stated in your agreement.",
          "If your security or compliance team needs documentation, request it through the contact page and we'll route it to the right person.",
        ],
        link: { label: "Request documentation", href: "/contact/" },
      },
      {
        kind: "statement",
        text: "We describe only the practices we operate.",
        accent: "No certifications or badges are claimed here.",
        sub: "Ask for the documentation your reviewers need, and we'll provide what applies to your agreement.",
      },
    ],
    faq: [
      { q: "Do you sign a Business Associate Agreement?", a: "Yes. We work as your HIPAA business associate, and the Business Associate Agreement is signed before any patient data is shared." },
      { q: "How are payer credentials stored?", a: "Encrypted in our vault, with access limited by role. How they are shared with us is agreed during access setup, before the service starts." },
      { q: "Is data encrypted?", a: "Yes, in transit and at rest." },
      { q: "Can we see what was done on our accounts?", a: "Yes. Activity is recorded in an audit log, and evidence such as portal captures, payer reference numbers and timestamps is retained for your review." },
      { q: "Do you hold SOC 2 or another certification?", a: "We don't claim a SOC 2 report or any certification badge. Ask for the security documentation your reviewers need and we'll provide what applies to your agreement." },
      { q: "What happens to our data if we leave?", a: "It is returned or deleted as your agreement sets out, and the record of the work already sits in your own practice system." },
    ],
    cta: {
      title: "Bring your security questions",
      accent: "to the conversation.",
      body: "We'll answer them directly and point you to the documentation that applies.",
      actions: [{ label: "Contact the team", href: "/contact/" }, DEMO],
    },
  },

  /* ----------------------------------------------------------------- why */
  {
    route: "/why-convergeflow/",
    label: "Why ConvergeFlow",
    group: "company",
    seo: {
      title: "Why ConvergeFlow | Specialists Who Own the Work",
      description:
        "Specialists who own the work, dental-specific coding detail, evidence for every step and a named owner on every handoff. See how the team works.",
    },
    hero: {
      eyebrow: "Why ConvergeFlow",
      title: "We don't just report the problem.",
      accent: "We fix it.",
      lead: "ConvergeFlow is a fully managed service: our specialists own the agreed work, not just a dashboard. Workflow technology supports them; results land where your staff already look.",
      actions: [DEMO, { label: "How it works", href: "/how-it-works/" }],
      visual: {
        kind: "photo",
        photo: { src: "/assets/photos/v2/why-avatar.jpg", alt: "Revenue cycle specialist with a headset at her desk", caption: "The team owns the work" },
        note: "Not just a dashboard",
      },
    },
    sections: [
      {
        kind: "cards",
        eyebrow: "What's different",
        title: "Six reasons",
        accent: "to hand the work over.",
        cols: 3,
        items: [
          { icon: "users", title: "Fully managed service", body: "Our specialists own the work, not just a dashboard." },
          { icon: "link", title: "Built into your PMS", body: "Starting with Open Dental, results land where staff already look." },
          { icon: "tooth", title: "Dental-specific expertise", body: "CDT codes, tooth and surface detail, narratives and attachments." },
          { icon: "user", title: "Clear accountability", body: "Every handoff has a named owner and a documented status." },
          { icon: "fileCheck", title: "Evidence for every step", body: "Payer references, dates and submission proof retained." },
          { icon: "chart", title: "Reporting you can act on", body: "Daily queues and weekly trends, on measures we agree together." },
        ],
      },
      {
        kind: "anatomy",
        eyebrow: "A concrete example",
        title: "One check,",
        accent: "done properly.",
        body: "A restoration on tooth 30 with mesial and occlusal surfaces must match what the clinical record shows. That check happens before the claim leaves.",
      },
      {
        kind: "cadence",
        eyebrow: "Visible accountability",
        title: "You always know",
        accent: "where every claim stands.",
        items: [
          { icon: "clock", title: "Daily", body: "Incomplete records, claims on hold, rejections and unposted receipts." },
          { icon: "calendar", title: "Weekly", body: "Denial causes, aging balances, underpayments and attachment delays." },
          { icon: "chart", title: "Defined measures", body: "Measures agreed with you, set from your baseline." },
        ],
      },
    ],
    faq: [
      { q: "How is this different from billing software?", a: "Software gives you a dashboard; ConvergeFlow's team does the agreed work, with technology supporting them and evidence recorded for every step." },
      { q: "Do we lose visibility when we hand the work over?", a: "No. Every handoff has an owner and a documented status, and you receive daily queues and weekly reviews." },
      { q: "Can you promise better results?", a: "We set targets from your baseline and agreed scope. No reimbursement outcome is guaranteed, because payment depends on payer adjudication." },
      // Update note 2.13: onboarding, who does the work, access, proof, exit.
      {
        q: "Who actually does the work?",
        a: "Our specialists. AI agents run the repeatable payer-portal steps; verification, coding, payment and A/R specialists review the results and own every exception, with a named owner on each handoff.",
      },
      {
        q: "How long does onboarding take?",
        a: "It depends on the stages in scope, your systems and the number of payers to map. We agree a written plan with responsibilities on both sides before we start, rather than promise a fixed duration.",
      },
      {
        q: "What access to our systems do you need?",
        a: "Only the access your practice approves: your practice system, starting with Open Dental, and the payer portals in scope. Payer credentials are encrypted in our vault, with role-based access.",
      },
      {
        q: "What do we keep as proof of the work?",
        a: "Payer reference numbers, dates, portal captures and submission proof for each step, with results written back to your practice system, so the record stays with you.",
      },
      {
        q: "What if we want to stop?",
        a: "Notice, data return and retention are set out in your written agreement before the service starts. Because results are written into your own practice system, the record of the work stays with you.",
      },
    ],
    cta: {
      title: "Let the team own the work.",
      accent: "Keep the visibility.",
      body: "We'll show you what handing over the revenue cycle looks like for your practice.",
      actions: [DEMO, { label: "About ConvergeFlow", href: "/about/" }],
    },
  },

  /* --------------------------------------------------------------- about */
  {
    route: "/about/",
    label: "About",
    group: "company",
    seo: {
      title: "About ConvergeFlow | Managed Revenue Cycle Services",
      description:
        "Who runs ConvergeFlow's managed revenue cycle service, how the specialist team owns the work, and how to reach us.",
    },
    hero: {
      eyebrow: "About ConvergeFlow",
      title: "The team that",
      accent: "owns the work.",
      lead: "ConvergeFlow provides managed revenue cycle services for dental and medical practices across the United States, combining workflow technology with specialists who handle verification, claims, payments and follow-up.",
      actions: [{ label: "Contact the team", href: "/contact/" }, DEMO],
      visual: {
        kind: "photo",
        photo: { src: "/assets/photos/v2/about-hero.jpg", alt: "A revenue cycle team at work in a bright open office", caption: "Specialists, side by side" },
        note: "From appointments to verified coverage",
      },
    },
    sections: [
      {
        kind: "feature",
        eyebrow: "Company and service role",
        title: "A managed service,",
        accent: "not just a dashboard.",
        body: [
          "Practices hand over agreed parts of the revenue cycle, from verified coverage before the visit to a reconciled account after it.",
          "We agree scope, owners and reporting before we start, and keep the practice informed through daily queues and weekly reviews.",
        ],
        photo: { src: "/assets/photos/v2/about-band.jpg", alt: "Dental practice front desk preparing the day before opening", caption: "Before the visit" },
      },
      // The operator story (update notes 2.10 and P3). Leadership names, titles, the
      // founding clinical partner and the business address wait for Hari's input.
      {
        kind: "statement",
        id: "story",
        text: "Built and run by people",
        accent: "who operate practices and businesses.",
        sub: "We know what an unpaid claim costs a practice, and what it takes to chase one. So AI agents do the repeatable portal work, specialists own the outcome, and every step leaves evidence your team can see.",
      },
      {
        kind: "cards",
        eyebrow: "Who performs the work",
        title: "Specialists behind",
        accent: "every stage.",
        cols: 3,
        items: [
          { icon: "shield", title: "Verification specialists", body: "Registration review and benefits checks before the visit; portal changes, MFA and exceptions resolved." },
          { icon: "tooth", title: "Coding and claim specialists", body: "Documentation reviewed, codes matched to the record, claims scrubbed and sent." },
          { icon: "coins", title: "Payment and A/R specialists", body: "Posting, denials and balances followed to resolution." },
        ],
      },
      {
        kind: "steps",
        eyebrow: "How accountability is organized",
        title: "Every handoff",
        accent: "has an owner.",
        items: [
          { title: "Scope agreed", body: "The stages we own and the work your practice keeps." },
          { title: "Owners named", body: "A named owner and documented status for each handoff." },
          { title: "Escalations clear", body: "Escalation contacts confirmed at launch." },
          { title: "Reports reviewed", body: "Daily queues and weekly trends on agreed measures." },
        ],
      },
      {
        kind: "people",
        id: "people",
        eyebrow: "Who you'll work with",
        title: "Named people,",
        accent: "not a ticket queue.",
        intro: "You start with one person, and every handoff after that has a named owner, confirmed at launch.",
      },
      { kind: "related", eyebrow: "Practices we support", title: "Who we", accent: "help.", routes: ["/industries/dental/", "/industries/medical/", "/industries/dso/"] },
    ],
    faq: [
      { q: "Which practices do you work with?", a: "Dental practices, DSOs and group practices, and medical practices, with scope confirmed for each." },
      { q: "Who will we speak to?", a: "Start with Hari Patel through the contact page; your named team and escalation contacts are confirmed during onboarding." },
    ],
    cta: {
      title: "Meet the team",
      accent: "behind the work.",
      body: "Tell us about your practice and we'll show you how the team would work with you.",
      actions: [{ label: "Contact the team", href: "/contact/" }, DEMO],
    },
  },

  /* ------------------------------------------------------------- pricing */
  {
    route: "/pricing/",
    label: "Pricing",
    group: "company",
    seo: {
      title: "Dental & Medical Billing Pricing Models | ConvergeFlow",
      description:
        "Two pricing models: dedicated staffing billed hourly, or a percentage of collections. See what shapes a proposal and how to request one.",
    },
    hero: {
      eyebrow: "Pricing",
      title: "Pricing built around",
      accent: "your scope.",
      lead: "Fees follow one of two models, dedicated staffing billed hourly or a percentage of collections, and the figures are set in a written proposal for the work your practice wants our team to own.",
      actions: [],
      visual: { kind: "none" },
    },
    sections: [
      // Update note 2.12: the two commercial models, in words, without figures.
      {
        kind: "cards",
        id: "models",
        eyebrow: "How fees work",
        title: "Two ways",
        accent: "to work with us.",
        intro: "Your proposal uses one of two commercial models. The figures depend on your scope, so they are set out in writing before any work starts.",
        cols: 2,
        items: [
          {
            icon: "users",
            title: "Dedicated staffing, billed hourly",
            body: "Specialists assigned to your practice for the agreed stages, billed by the hour. Suits practices that want a set team and predictable capacity.",
          },
          {
            icon: "coins",
            title: "A percentage of collections",
            body: "A fee calculated as a percentage of what is collected on the work in scope. Suits practices that want fees tied to what is collected.",
          },
        ],
      },
      // Action plan P10: what each stage covers, and tools to size the decision.
      {
        kind: "feature",
        eyebrow: "What a proposal covers",
        title: "Price the same work",
        accent: "across every option.",
        body: [
          "A proposal is built from the stages you choose: [registration](/services/patient-registration/), [eligibility and benefits verification](/services/eligibility-verification/), [prior authorization](/services/prior-authorization/), [dental coding](/services/dental-coding/) or [medical coding](/services/medical-coding/), [claims submission](/services/claims-submission/), [payment posting](/services/payment-posting/), [denial management](/services/denial-management/) and [A/R follow-up](/services/ar-management/).",
          "To compare options on your own numbers, use the [billing cost calculator](/tools/billing-cost-calculator/), read [how to choose an RCM partner](/resources/how-to-choose-rcm-partner/), or start with a [free assessment](/assessment/).",
        ],
      },
      {
        kind: "steps",
        eyebrow: "How to request a proposal",
        title: "From conversation",
        accent: "to proposal.",
        items: [
          { title: "Share your workflow", body: "Tell us your practice type, systems and where the work stalls today." },
          { title: "Scope discussion", body: "Agree which stages our team would own and what stays with you." },
          { title: "Proposal", body: "A written proposal based on that scope." },
          { title: "Terms confirmed", body: "Term, support and responsibilities confirmed before work begins." },
        ],
      },
      {
        kind: "cards",
        eyebrow: "What shapes scope",
        title: "What we'll",
        accent: "ask about.",
        cols: 3,
        items: [
          { icon: "layers", title: "Stages in scope", body: "Which of the eight stages our team would own." },
          { icon: "building", title: "Practices and locations", body: "How many practices and locations are included." },
          { icon: "shield", title: "Payer mix and portals", body: "The payers and portals your practice works with." },
          { icon: "link", title: "Practice systems", body: "Your practice management system, starting with Open Dental." },
          { icon: "chart", title: "Reporting needs", body: "The measures and cadence your team wants to review." },
          { icon: "alert", title: "Current backlog", body: "Open claims, denials and aging balances to work through." },
        ],
      },
      {
        kind: "table",
        eyebrow: "Before you sign",
        title: "Questions to settle",
        accent: "in every proposal.",
        head: ["Topic", "What to confirm"],
        rows: [
          ["Included work", "Which stages and tasks the fee covers"],
          ["Separate work", "Anything priced or handled separately"],
          ["Onboarding", "Setup, access and payer mapping responsibilities"],
          ["Term and changes", "Term, renewal and how scope changes are handled"],
          ["Reporting", "Measures, cadence and who receives them"],
        ],
      },
    ],
    faq: [
      {
        q: "Is there a free assessment?",
        a: "Yes. A [free revenue cycle assessment](/assessment/) reviews how your revenue cycle works today and gives you a written summary of what to fix first. Any starting arrangement after that is confirmed in writing.",
      },
      { q: "Do you charge per claim or per provider?", a: "No. Fees follow one of two models: dedicated staffing billed hourly, or a percentage of collections. Your proposal states which applies and how it is calculated for your scope; the [billing cost calculator](/tools/billing-cost-calculator/) helps you compare it with in-house costs." },
      { q: "Can we start with one stage and add more later?", a: "Yes. Scope is agreed per practice and can be extended once the first stages are running." },
    ],
    cta: {
      title: "Get a proposal",
      accent: "for your scope.",
      body: "Tell us which stages you want help with and we'll prepare a proposal around them.",
      actions: [{ label: "Request a demo and proposal", href: "/demo/" }, { label: "Contact the team", href: "/contact/" }],
    },
  },

  /* ------------------------------------------------------------- contact */
  {
    route: "/contact/",
    label: "Contact",
    group: "company",
    seo: {
      title: "Contact ConvergeFlow | Talk to the RCM Team",
      description: "Talk to the ConvergeFlow team about managed revenue cycle work for your practice. Email or call Hari Patel, or request a demo of how we'd work.",
    },
    hero: {
      eyebrow: "Contact",
      title: "Talk to",
      accent: "the team.",
      lead: "For questions about managed revenue cycle services for your US dental or medical practice, contact Hari Patel directly or request a demo.",
      actions: [],
      visual: { kind: "contact" },
    },
    sections: [
      {
        kind: "cards",
        eyebrow: "Who this channel is for",
        title: "The right door",
        accent: "for your question.",
        cols: 3,
        items: [
          { icon: "building", title: "Practices and groups", body: "Questions about managed RCM, scope and proposals: contact Hari." },
          { icon: "users", title: "Existing clients", body: "Use the escalation contacts agreed at launch, or write to Hari directly." },
          { icon: "user", title: "Patients", body: "For bills or appointments, please contact your dental or medical practice directly." },
        ],
      },
      {
        kind: "chips",
        eyebrow: "Before you write",
        title: "What to",
        accent: "include.",
        chips: [
          "Your name, role and practice or organization",
          "Practice type and number of locations",
          "Your practice management system",
          "The stages you'd like help with",
          "Where claims stall today",
        ],
      },
      {
        kind: "feature",
        eyebrow: "Data safety",
        title: "Keep patient and account data",
        accent: "out of email.",
        body: [
          "Please don't send patient information, account numbers or payer portal credentials by email or phone. If access is needed, we'll agree a secure way to share it during setup.",
        ],
      },
      // Action plan P10: give visitors (and crawlers) somewhere to go next.
      {
        kind: "feature",
        eyebrow: "Before you write",
        title: "Answers you may",
        accent: "already need.",
        body: [
          "Most first questions are answered in [how it works](/how-it-works/), [pricing](/pricing/) and [security and data handling](/technology/security/). The [services](/services/) page lists the eight stages our team can own, and [dental billing services](/dental-billing-services/) and [medical billing services](/medical-billing-services/) explain each in depth.",
          "If you'd rather see where your own claims stall, start with a [free revenue cycle assessment](/assessment/), or browse the [articles and guides](/resources/) for practice teams.",
        ],
      },
    ],
    faq: [],
    cta: {
      title: "Prefer a walkthrough?",
      accent: "Request a demo.",
      body: "We'll walk through how the team would handle your practice's revenue cycle.",
      actions: [DEMO, { label: "See the services", href: "/services/" }],
    },
  },

  /* ---------------------------------------------------------------- demo */
  {
    route: "/demo/",
    label: "Request a Demo",
    group: "company",
    seo: {
      title: "Request a Managed RCM Demo | ConvergeFlow",
      description: "Request a conversation about your practice workflow: the stages our specialists would own, how you'd see each handoff, and what a proposal covers.",
    },
    hero: {
      eyebrow: "Request a demo",
      title: "See how the team would work",
      accent: "for your practice.",
      lead: "We'll walk through how verification, coding, claims, posting and follow-up would work for your practice, and which parts our team would own.",
      actions: [],
      visual: { kind: "form" },
    },
    sections: [
      {
        kind: "cards",
        eyebrow: "What the conversation covers",
        title: "A conversation about",
        accent: "your workflow.",
        cols: 3,
        items: [
          { icon: "route", title: "Your current workflow", body: "Where claims, denials and balances stall today." },
          { icon: "layers", title: "The stages we'd own", body: "Which of the eight stages fit your practice." },
          { icon: "chart", title: "Owners and reporting", body: "How handoffs, escalation and reporting would work." },
        ],
      },
      {
        kind: "steps",
        eyebrow: "What happens after a request",
        title: "A request,",
        accent: "then a conversation.",
        items: [
          { title: "Request received", body: "We review the details you share." },
          { title: "We reply", body: "We contact you to arrange a time; a request is not a booked appointment." },
          { title: "Walkthrough", body: "We walk through your workflow and the stages in question." },
          { title: "Scope summary", body: "You receive a summary of the scope we discussed." },
        ],
      },
      // Action plan P10: preparation links.
      {
        kind: "feature",
        eyebrow: "Prepare for the conversation",
        title: "A little reading",
        accent: "goes a long way.",
        body: [
          "See [how the work runs day to day](/how-it-works/), what the [AI agents and specialists](/technology/) each do, and how fees are set on the [pricing](/pricing/) page. If you use Open Dental, [Open Dental billing services](/open-dental-billing-services/) explains how results are written back.",
          "Not ready for a demo? A [free revenue cycle assessment](/assessment/) looks at where claims and payments stall in your practice today, and the [days in A/R calculator](/tools/days-in-ar-calculator/) gives you a first number in a minute.",
        ],
      },
    ],
    faq: [
      { q: "Is the demo a booked appointment?", a: "No. Submitting a request lets us contact you to arrange a time that suits your team." },
      { q: "What should we prepare?", a: "Your practice type, systems, main payers and the stages you want help with. Please don't send patient information." },
    ],
    cta: {
      title: "Prefer to talk first?",
      accent: "Contact Hari directly.",
      body: `Email ${CONTACT.email} or call ${CONTACT.phone.replace(/ /g, "\u00a0")}.`,
      actions: [{ label: "Contact the team", href: "/contact/" }, { label: "See the services", href: "/services/" }],
    },
  },

  /* ---------------------------------------------------------- assessment */
  // Update notes 2.1 and 2.2. The scope follows the stages the site describes;
  // no turnaround is promised: the date for the summary is agreed on the call.
  {
    route: "/assessment/",
    label: "Free assessment",
    group: "company",
    seo: {
      title: "Free Revenue Cycle Assessment for Practices | ConvergeFlow",
      description: "A free review of your practice's revenue cycle: where claims, denials and payments stall, and what to fix first. For dental and medical practices.",
    },
    hero: {
      eyebrow: "Free revenue cycle assessment",
      title: "See where claims",
      accent: "and payments stall.",
      lead: "A free review of how your practice verifies coverage, prepares claims, works denials and follows up balances, with a written summary of what to fix first. For dental and medical practices, and groups with several locations.",
      actions: [],
      visual: { kind: "form" },
    },
    sections: [
      {
        kind: "cards",
        eyebrow: "What we review",
        title: "Your revenue cycle,",
        accent: "stage by stage.",
        cols: 3,
        items: [
          { icon: "shield", title: "Verification and registration", body: "How coverage and patient details are checked before the visit, and where gaps reach the claim." },
          { icon: "fileCheck", title: "Authorizations", body: "Which services need approval, and how requests are tracked to a decision." },
          { icon: "clipboard", title: "Coding and claim preparation", body: "Whether codes, documentation and attachments match before claims go out." },
          { icon: "alert", title: "Denials", body: "Your most common denial reasons, and the step upstream that causes them." },
          { icon: "coins", title: "Payment posting", body: "How remittances are posted, matched to deposits and checked for underpayment." },
          { icon: "chart", title: "A/R and reporting", body: "How aging balances are worked, and the measures you can see today." },
        ],
      },
      {
        kind: "steps",
        eyebrow: "How it works",
        title: "A short form,",
        accent: "then a written summary.",
        items: [
          { title: "Tell us about your practice", body: "Practice type, specialty, locations and the system you use." },
          { title: "Scoping call", body: "We agree what to review and which reports would help, and set a date for your summary." },
          { title: "Review", body: "Our specialists look at the areas you chose, using the reports you share." },
          { title: "Written summary", body: "Where claims and payments stall, what to fix first, and which work our team could own." },
        ],
      },
      // Action plan P10: the detail behind each area reviewed.
      {
        kind: "feature",
        eyebrow: "Go deeper",
        title: "The detail behind",
        accent: "each area we review.",
        body: [
          "Each area of the assessment maps to a stage our team runs every day: [insurance verification](/services/eligibility-verification/), [prior authorization](/services/prior-authorization/), [coding and claim preparation](/services/dental-coding/), [denial management](/services/denial-management/), [payment posting](/services/payment-posting/) and [A/R follow-up](/services/ar-management/).",
          "Want a first number before the call? The [days in A/R calculator](/tools/days-in-ar-calculator/) takes three figures from your reports, and the [six revenue cycle KPIs](/resources/revenue-cycle-kpis/) explain what to look at next.",
        ],
      },
      {
        kind: "statement",
        text: "The assessment is free.",
        accent: "What you do with it is up to you.",
        sub: "We'll show you what we found and what we'd change. Whether you work with us afterwards is your decision.",
      },
    ],
    faq: [
      { q: "What does the assessment cost?", a: "Nothing. It is a free review of how your revenue cycle works today." },
      {
        q: "What do we need to share?",
        a: "Start with the short form. On the scoping call we agree which reports would help, such as an [A/R aging](/glossary/accounts-receivable-aging/) report or a denial summary, and a secure way to share them. Please don't send patient information through the form or by email.",
      },
      { q: "How long does it take?", a: "It depends on the areas you want reviewed and the reports available. We agree a date for your written summary on the scoping call." },
      { q: "Is this the same as a demo?", a: "No. A [demo](/demo/) shows how ConvergeFlow works. The assessment looks at how your revenue cycle works today. You can ask for both." },
      { q: "Is it for medical practices and groups too?", a: "Yes. The assessment is for dental and medical practices, and for DSOs and groups with several locations." },
    ],
    cta: {
      title: "Prefer to see the service first?",
      accent: "Request a demo.",
      body: "We'll walk through how our team would handle your practice's revenue cycle, stage by stage.",
      actions: [DEMO, { label: "Contact the team", href: "/contact/" }],
    },
  },

  /* ----------------------------------------------------------- resources */
  {
    route: "/resources/",
    label: "Resources",
    group: "company",
    seo: {
      title: "RCM Guides, Articles & Brochures | ConvergeFlow",
      description: "Guides to dental and medical billing: insurance verification, claim denials, prior authorization, payment posting and choosing an RCM partner. Plus our brochures.",
    },
    hero: {
      eyebrow: "Resources",
      title: "Resources for",
      accent: "your practice team.",
      lead: "Practical articles on verification, claims, denials and payments, the ConvergeFlow brochures, and the pages behind each stage of the revenue cycle.",
      actions: [
        { label: "Read the articles", href: "#articles" },
        { label: "Download brochures", href: "#downloads" },
      ],
      visual: { kind: "none" },
    },
    sections: [
      {
        kind: "articles",
        id: "articles",
        eyebrow: "Articles",
        title: "Practical guides",
        accent: "for practice teams.",
        intro: "Plain answers to the billing questions dental and medical practices ask most, from the team that works the revenue cycle every day.",
      },
      {
        kind: "downloads",
        id: "downloads",
        eyebrow: "Brochures",
        title: "Take ConvergeFlow",
        accent: "to your team.",
        items: [
          {
            title: "Revenue Cycle Management brochure",
            body: "The managed revenue cycle for dental and medical practices: before care, after care and submission, payment and resolution, and getting started.",
            href: "/resources/convergeflow-rcm-brochure.pdf",
            meta: "PDF · 6 pages",
          },
          {
            title: "Dental Coding & Billing brochure",
            body: "Dental billing from the chair to a closed account: benefits, CDT coding, attachments, claim balances, specialty workflows and working together.",
            href: "/resources/convergeflow-dental-billing-brochure.pdf",
            meta: "PDF · 6 pages",
          },
        ],
      },
      {
        kind: "related",
        id: "guides",
        eyebrow: "Guides",
        title: "Explore",
        accent: "the workflow.",
        routes: ["/how-it-works/", "/services/", "/industries/dental/", "/technology/", "/technology/security/", "/pricing/"],
      },
    ],
    faq: [],
    cta: {
      title: "Have a question",
      accent: "for your practice?",
      body: "Talk to the team about your workflow and the stages you need help with.",
      actions: [{ label: "Contact the team", href: "/contact/" }, DEMO],
    },
  },
];
