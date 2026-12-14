/**
 * Structured data shared by every page (server only). One organization entity
 * (ProfessionalService) with a stable @id, referenced from every page; images
 * as ImageObject; breadcrumbs, services, FAQs and people built the same way
 * everywhere so the graph never contradicts itself.
 */
import { plain } from "@/components/content/Rich";
import { CONTACT } from "@/content/site/company";
import type { Faq } from "@/content/site/types";
import type { Person } from "@/content/site/people";
import { ORG, SAME_AS, SITE_URL } from "@/lib/site";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
const ORG_TYPE = ["Organization", "ProfessionalService"];

/** The share image used across the site. */
export const OG_IMAGE = { url: "/og/convergeflow-1200x630.png", width: 1200, height: 630, alt: "ConvergeFlow: managed revenue cycle for dental and medical practices" };

/** A schema.org ImageObject for a site path (S6: no bare image strings). */
export const imageObject = (path: string, width: number, height: number, caption?: string) => ({
  "@type": "ImageObject",
  url: `${SITE_URL}${path}`,
  contentUrl: `${SITE_URL}${path}`,
  width,
  height,
  ...(caption ? { caption } : {}),
});

/** What the organization is known for: the services it actually runs. */
const KNOWS_ABOUT = [
  "Revenue cycle management",
  "Dental billing",
  "Medical billing",
  "Dental insurance verification",
  "Insurance eligibility and benefits verification",
  "Prior authorization",
  "CDT coding",
  "CPT coding",
  "ICD-10-CM coding",
  "HCPCS Level II coding",
  "Claims submission",
  "Payment posting and reconciliation",
  "Denial management",
  "Accounts receivable follow-up",
  "Open Dental",
];

/** A short reference to the organization (the full node lives on the home page under the same @id). */
export const orgRef = () => ({ "@type": ORG_TYPE, "@id": ORG_ID, name: "ConvergeFlow", url: `${SITE_URL}/` });

/*
 * Other unrelated businesses also trade as "ConvergeFlow" (December 2026), so
 * the name never travels without its category: search engines and AI models
 * use these fields to tell which ConvergeFlow this is (SEO open items, G7).
 */
const ALTERNATE_NAMES = ["ConvergeFlow RCM", "ConvergeFlow revenue cycle management"];
const DISAMBIGUATION =
  "ConvergeFlow at convergeflow.si: a managed revenue cycle management (RCM) service for dental and medical practices, DSOs and multi-location groups in the United States, covering insurance verification, dental and medical coding, claims, payment posting, denials and A/R follow-up.";

/**
 * The full organization (S1). Facts not yet confirmed for publication (legal
 * name, address, founding date, staff count, price range, external profiles)
 * live in ORG and SAME_AS in src/lib/site.ts and appear here once set.
 */
export function organizationNode() {
  return {
    "@type": ORG_TYPE,
    "@id": ORG_ID,
    name: "ConvergeFlow",
    alternateName: ALTERNATE_NAMES,
    disambiguatingDescription: DISAMBIGUATION,
    url: `${SITE_URL}/`,
    logo: imageObject("/assets/logos/convergeflow-light.png", 1024, 177, "ConvergeFlow"),
    image: imageObject(OG_IMAGE.url, OG_IMAGE.width, OG_IMAGE.height, OG_IMAGE.alt),
    description:
      "Managed revenue cycle management for US dental and medical practices: AI agents do the payer-portal work and specialists own verification, coding, claims, payments and follow-up.",
    slogan: "Your revenue cycle, fully managed.",
    areaServed: { "@type": "Country", name: "United States" },
    knowsAbout: KNOWS_ABOUT,
    email: CONTACT.email,
    telephone: CONTACT.tel,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      name: CONTACT.name,
      email: CONTACT.email,
      telephone: CONTACT.tel,
      areaServed: "US",
      availableLanguage: "en",
    },
    ...(ORG.legalName ? { legalName: ORG.legalName } : {}),
    ...(ORG.address ? { address: { "@type": "PostalAddress", ...ORG.address } } : {}),
    ...(ORG.foundingDate ? { foundingDate: ORG.foundingDate } : {}),
    ...(ORG.numberOfEmployees ? { numberOfEmployees: { "@type": "QuantitativeValue", value: ORG.numberOfEmployees } } : {}),
    ...(ORG.priceRange ? { priceRange: ORG.priceRange } : {}),
    ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
  };
}

export const websiteNode = () => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: "ConvergeFlow",
  alternateName: ALTERNATE_NAMES,
  description: "Managed revenue cycle management for US dental and medical practices.",
  publisher: { "@id": ORG_ID },
  inLanguage: "en-US",
});

/** A WebPage node tied to the site and the organization. */
export const webPageNode = (route: string, name: string, description: string, extra: Record<string, unknown> = {}) => ({
  "@type": "WebPage",
  "@id": `${SITE_URL}${route}#webpage`,
  url: `${SITE_URL}${route}`,
  name,
  description,
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": ORG_ID },
  inLanguage: "en-US",
  breadcrumb: { "@id": `${SITE_URL}${route}#breadcrumb` },
  ...extra,
});

/** Home > … > this page, from [name, route] pairs (the last is the page itself). */
export const breadcrumbNode = (route: string, trail: [string, string][]) => ({
  "@type": "BreadcrumbList",
  "@id": `${SITE_URL}${route}#breadcrumb`,
  itemListElement: [["Home", "/"] as [string, string], ...trail].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${path}` })),
});

/** A Service the organization provides, to US practices. */
export const serviceNode = (route: string, name: string, serviceType: string, description: string) => ({
  "@type": "Service",
  "@id": `${SITE_URL}${route}#service`,
  name,
  serviceType,
  description,
  provider: { "@id": ORG_ID },
  areaServed: { "@type": "Country", name: "United States" },
  audience: { "@type": "BusinessAudience", audienceType: "Dental and medical practices" },
  url: `${SITE_URL}${route}`,
});

export const faqSchema = (items: Faq[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: plain(f.q), acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
});

/** A named person (author, reviewer, team member), tied to the organization (S3, S7, P5). */
export const personNode = (p: Person) => ({
  "@type": "Person",
  "@id": `${SITE_URL}/about/#${p.slug}`,
  name: p.name,
  jobTitle: p.title,
  description: p.bio,
  worksFor: { "@id": ORG_ID },
  ...(p.photo ? { image: imageObject(p.photo, 480, 480, p.name) } : {}),
  ...(p.linkedin ? { sameAs: [p.linkedin] } : {}),
  ...(p.credentials.length
    ? { hasCredential: p.credentials.map((c) => ({ "@type": "EducationalOccupationalCredential", credentialCategory: "certification", name: c })) }
    : {}),
});
