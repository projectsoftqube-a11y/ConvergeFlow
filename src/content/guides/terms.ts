import type { GuidePage } from "./types";

/*
 * Website terms of use. DRAFT for legal review: renders with noindex and stays
 * out of menus, links and the sitemap until a lawyer approves it and draft is
 * removed. Square-bracket placeholders must be filled in or confirmed first.
 * Related cards point to live pages only (/privacy-policy/ is not live yet).
 */
const body = `
**Draft for legal review. Not legal advice.**

These terms apply when you visit or use the ConvergeFlow website. The website gives general information about revenue cycle management and about our managed service. It is not professional, medical, legal or billing advice for your practice, and the content may not reflect the latest code sets or payer rules. Our managed service is provided only under a separate written agreement. By using the website, you agree to these terms.

## Who we are

[Legal entity name] ("ConvergeFlow", "we", "us" or "our"), of [Business address], operates the website at www.convergeflow.si (the "website").

## Accepting these terms

By accessing or using the website, you agree to these terms and to our website privacy policy [add link once the privacy policy is published]. If you do not agree, please do not use the website. If you use the website for a practice or other organization, you confirm that you are authorized to accept these terms for it.

## How may you use the website?

You may view, download and print pages for your own information and internal business use, such as evaluating our services. When you use the website, you agree not to:

- Use it in a way that breaks any law or regulation.
- Submit patient information or any other protected health information (PHI) through its forms or by email.
- Submit false details, or someone else's contact details without their permission.
- Try to gain unauthorized access to the website, its servers or connected systems, or interfere with how it works, for example by introducing malicious code or overloading it.
- Copy or harvest content or contact details by automated means, other than search engine indexing that follows the website's robots instructions [confirm position on AI crawlers].
- Use it to send spam or other unsolicited messages.
- Frame or mirror the website, or present its content as your own.

We may suspend or restrict access to the website at any time.

## Is the content professional advice?

No. The content on the website, including articles, guides, glossary entries, calculators and checklists, is general information about revenue cycle management, billing and coding. It is not medical, legal, billing, coding, tax or other professional advice, and reading it does not create a client relationship with ConvergeFlow. Decisions about coding, billing, appeals and compliance for your practice should be made with qualified professionals who know your circumstances, and clinical decisions stay with licensed providers. Calculators give estimates from the figures you enter and are for illustration only.

## How accurate is the content?

We work to keep the content accurate and current, but we do not guarantee that it is complete, accurate or up to date. Coding and payer rules change often. The Current Dental Terminology (CDT), Current Procedural Terminology (CPT), International Classification of Diseases, Tenth Revision, Clinical Modification (ICD-10-CM) and Healthcare Common Procedure Coding System (HCPCS) code sets are revised on regular cycles, and payers change their policies, forms, filing limits and portal requirements. Content reflects our understanding when it was written or last updated. Before acting on anything you read here, check the current code set and the payer's own policies.

## Who owns the content?

The website and its content, including text, graphics, logos, page design and the ConvergeFlow name, are owned by or licensed to [Legal entity name] and are protected by intellectual property laws. Apart from the use allowed above, you may not copy, reproduce, change, distribute or create derivative works from the website without our written permission. You may quote short excerpts with attribution and a link to the page they come from [confirm].

Code sets, product names and trademarks of others belong to their owners. For example, CDT is published by the American Dental Association and CPT by the American Medical Association. A mention of a third-party product, such as Open Dental, does not mean that its owner endorses ConvergeFlow or has a partnership with us.

## What about links to other websites?

The website links to third-party websites, such as government agencies, standards organizations and software vendors. We do not control those websites and are not responsible for their content, availability or privacy practices. A link does not mean we endorse the website or its owner. Your use of a third-party website is governed by its own terms.

## Disclaimers

The website and its content are provided "as is" and "as available". To the fullest extent permitted by law, we disclaim all warranties, express or implied, including warranties of merchantability, fitness for a particular purpose, title and non-infringement. We do not warrant that the website will be available without interruption, secure or free of errors or harmful components.

## Limitation of liability

To the fullest extent permitted by law, ConvergeFlow and its owners, officers, employees and suppliers will not be liable for any indirect, incidental, special, consequential or punitive damages, or for any loss of revenue, profits, data or goodwill, arising from or related to your use of, or inability to use, the website or its content, even if we were told such damages were possible. Our total liability for any claim relating to the website is limited to [liability cap amount]. Some states do not allow certain warranty exclusions or liability limits, so some of the limits above may not apply to you.

## Which law applies?

These terms are governed by the laws of the State of [governing law state], without regard to its conflict of laws rules. Any dispute relating to the website will be brought only in the state or federal courts located in [governing law state] [confirm venue], and you consent to the jurisdiction of those courts.

## Are our services covered by these terms?

No. These terms cover the website only. ConvergeFlow's managed revenue cycle management service is provided only under a separate written agreement with each client practice, together with a Business Associate Agreement signed before any patient data is shared. If those agreements conflict with these terms, the agreements control. Nothing on the website, including descriptions of our services, our pricing models or the free revenue cycle assessment, is an offer that creates a contract. Scope and fees are set in a written proposal, and final payment of any claim depends on payer adjudication.

## Changes to these terms

We may change these terms by posting an updated version on this page with a new date. Changes apply from the date they are posted. If you keep using the website after a change, you accept the updated terms.

## General terms

If any part of these terms is found unenforceable, the rest stays in effect. If we do not enforce a term, that is not a waiver of it. These terms and our website privacy policy are the entire agreement between you and us about the website.

## How can you contact us?

For questions about these terms, contact us:

- **Email.** [legal contact email]
- **Mail.** [Legal entity name], [Business address]
- **Online.** Through our [contact page](/contact/).
`;

const page: GuidePage = {
  route: "/terms/",
  label: "Terms of use",
  kind: "legal",
  draft: true,
  seo: {
    title: "Website Terms of Use | ConvergeFlow",
    description:
      "The terms for using the ConvergeFlow website: acceptable use, no professional advice, content accuracy, intellectual property and limits on liability.",
  },
  hero: {
    eyebrow: "Legal",
    title: "The terms for",
    accent: "using this website.",
    lead: "The rules that apply when you visit or use the ConvergeFlow website. Our managed revenue cycle service is provided under a separate written agreement with each practice.",
  },
  related: ["/contact/", "/technology/security/"],
  updated: "2026-12-11",
  body,
  cta: {
    title: "Questions about",
    accent: "these terms?",
    body: "Contact the team and we'll route your question to the right person.",
    actions: [{ label: "Contact the team", href: "/contact/" }],
  },
};

export default page;
