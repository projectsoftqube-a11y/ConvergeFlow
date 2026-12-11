import type { GuidePage } from "./types";

/*
 * Website privacy policy. DRAFT for legal review: renders with noindex and stays
 * out of menus, links and the sitemap until a lawyer approves it and draft is
 * removed. Square-bracket placeholders must be filled in or confirmed first.
 */
const body = `
**Draft for legal review. Not legal advice.**

This policy explains what information the ConvergeFlow website collects, how we use it, who we share it with and the choices you have. The website collects the business contact details you choose to send us through its forms, plus basic technical data recorded when you visit. Please do not send patient information through this website. Patient information that we handle for client practices in our managed service is governed by the Business Associate Agreement we sign with each practice, not by this policy.

## Who we are

[Legal entity name] ("ConvergeFlow", "we", "us" or "our") provides a managed revenue cycle management (RCM) service to dental and medical practices, dental service organizations (DSOs) and multi-location groups in the United States. Our business address is [Business address].

This policy applies to the website at www.convergeflow.si (the "website") and to information you send us when you contact us about our services. It does not apply to protected health information (PHI) that we handle on behalf of client practices, which is covered in the section on patient information below.

## What information does the website collect?

### Information you give us

When you fill in a form on the website, we collect the details you enter. The forms ask for business contact details only.

- **Request a demo form.** First name, last name, work email and practice or organization, and, if you choose to give them, practice type, primary practice management system (PMS) or electronic health record (EHR) system, what you would like to discuss and the topics you would like the demo to cover.
- **Proposal request.** When you request a proposal from the Pricing page, the same details as a demo request, plus the revenue cycle stages you selected.
- **Free revenue cycle assessment form.** Practice name, practice type, number of locations, first name, last name and work email, and, if you choose to give them, specialty, primary PMS or EHR system, phone number, what you would like us to look at first and the areas you would like reviewed.
- **Email and phone.** If you email or call us, we receive your name, your contact details and anything you choose to tell us.

Each form also contains a hidden field that people do not see. It helps us recognize automated spam and is not used to collect information about you.

### Information collected automatically

When you visit the website, the provider that hosts it records technical data in its server logs, such as your Internet Protocol (IP) address, browser and device type, the pages you request, the page that referred you and the date and time of each request. This data is used to deliver the website, keep it secure and diagnose problems.

## How do we use this information?

- To respond to your demo, proposal or assessment request and arrange a call.
- To send you a confirmation email when you request a free assessment.
- To prepare a proposal or an assessment summary that you asked for.
- To keep in touch with you about our services where you have asked us to or the law allows it [confirm whether marketing emails are sent and how recipients opt out].
- To operate, secure and improve the website, including filtering spam and preventing misuse.
- To comply with legal obligations and to establish, exercise or defend legal claims.

## How are form submissions delivered?

When you submit a form, the website sends your details by email to our team through an email delivery service provider, and the message is kept in our business email system. When you request a free assessment, the same provider also sends a confirmation to the email address you entered. These providers process the information on our behalf to deliver and store our email. [List the email delivery and email hosting providers if counsel advises naming them.]

## Does the website use cookies or analytics?

[confirm analytics tools] If we use analytics, it is to understand how visitors use the website, such as which pages are viewed and how visitors arrive. [Describe each tool, whether it sets cookies or similar technologies, what it collects and how to opt out.]

The website may use cookies or browser storage that are strictly necessary for it to work [confirm]. [Confirm: the website does not use advertising cookies or cross-site tracking.] You can set your browser to block or delete cookies, although some parts of the website may not work as intended if you do.

[Confirm how the website responds to Global Privacy Control and Do Not Track browser signals.]

## How long do we keep information?

We keep form submissions and related email for as long as we need them to respond to you and, if your practice becomes a client, to manage our business relationship. After that we keep them for [retention period] unless the law requires a longer period. Our hosting provider keeps server logs for [log retention period]. When information is no longer needed, we delete it or make it anonymous.

## Who do we share information with?

We do not sell personal information collected through the website, and we do not share it for cross-context behavioral advertising [confirm both statements]. We share it only in these cases:

- **Service providers.** Companies that host the website, deliver and store our email, [provide analytics] and support our business, under contracts that limit how they may use the information.
- **Professional advisers.** Lawyers, accountants, auditors and insurers, where needed for their work for us.
- **Legal requirements.** When required by law, legal process or a valid government request, or to protect the rights, property or safety of ConvergeFlow, our clients or others.
- **Business transfers.** As part of a merger, acquisition, financing or sale of assets, subject to confidentiality protections.
- **With your permission.** In any other case where you ask us to or agree.

## How do we protect information?

We use reasonable administrative, technical and physical safeguards to protect the information we collect through the website, including encrypted connections to the website and access limited to the people who need it [confirm]. No website or email system is completely secure, so we cannot guarantee absolute security. How we protect practice and patient data in our managed service is described on our [security and data handling page](/technology/security/).

## What privacy rights do you have?

Depending on the state you live in, state privacy laws may give you rights over your personal information, such as the right to:

- Know about and access the personal information we hold about you.
- Correct inaccurate personal information.
- Delete personal information.
- Receive a copy of your personal information in a portable format.
- Opt out of the sale of personal information, its sharing for targeted advertising, or profiling.
- Appeal our decision on your request.

Whether these rights apply depends on the law of your state and whether that law applies to us [confirm which state laws apply]. To make a request, contact us using the details below. We will verify your request before acting on it, and you may use an authorized agent where state law allows. We will not discriminate against you for exercising your privacy rights.

## Children's privacy

The website is intended for people acting for practices and other businesses. It is not directed to children under 13, and we do not knowingly collect personal information from children. If you believe a child has sent us personal information, contact us and we will delete it.

## Can you send patient information through the website?

No. The website is not for submitting patient information. Please do not include patient names, dates of birth, member or account numbers, insurance documents, clinical details or any other protected health information in a form, an email or a phone message. If reports are needed for an assessment or a proposal, we agree a secure way to share them first.

If patient information reaches us through the website by mistake, we will [describe handling, for example: delete it and tell the sender] [confirm process].

When a practice engages ConvergeFlow for our managed service, we work as the practice's business associate under the Health Insurance Portability and Accountability Act (HIPAA) and sign a Business Associate Agreement (BAA) before any patient data is shared. PHI we handle in that service is governed by the BAA with each client practice and by HIPAA, not by this website privacy policy. If you are a patient of a practice we work with, please contact your practice about your health information. The practice is responsible for answering requests about it.

## How can you contact us about privacy?

To ask a question about this policy or make a privacy request, contact us:

- **Email.** [privacy contact email]
- **Mail.** [Legal entity name], [Business address]
- **Online.** Through our [contact page](/contact/).

## Changes to this policy

We may update this policy when the website, our practices or the law change. When we do, we will post the updated policy on this page with a new date and, for significant changes, take reasonable steps to let you know.
`;

const page: GuidePage = {
  route: "/privacy-policy/",
  label: "Privacy policy",
  kind: "legal",
  draft: true,
  seo: {
    title: "Website Privacy Policy | ConvergeFlow",
    description:
      "How the ConvergeFlow website handles the details you send through its forms, technical data, cookies, sharing, retention and your state privacy rights.",
  },
  hero: {
    eyebrow: "Legal",
    title: "How we handle",
    accent: "information from this website.",
    lead: "What the ConvergeFlow website collects, why, who we share it with and the choices you have. Patient information in our managed service is covered by each practice's Business Associate Agreement.",
  },
  related: ["/technology/security/", "/contact/"],
  updated: "2026-12-11",
  body,
  cta: {
    title: "Questions about",
    accent: "your data?",
    body: "Contact the team and we'll route your question to the right person.",
    actions: [{ label: "Contact the team", href: "/contact/" }],
  },
};

export default page;
