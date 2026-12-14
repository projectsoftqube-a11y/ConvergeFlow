/**
 * Long-form pages, for server code (bodies included). Browser code uses
 * ./routes, which carries no text. Each page file is imported here; the check
 * below fails the build if a file and the routes list disagree.
 */
import { GUIDE_ROUTES } from "./routes";
import type { GuidePage } from "./types";
import dentalBilling from "./dental-billing-services";
import medicalBilling from "./medical-billing-services";
import openDentalBilling from "./open-dental-billing-services";
import dentalVerification from "./dental-insurance-verification-services";
import oralSurgery from "./oral-surgery-billing";
import orthodontics from "./orthodontic-billing";
import pediatric from "./pediatric-dental-billing";
import perioEndo from "./periodontics-endodontics-billing";
import compareIndex from "./compare-index";
import compareEassist from "./compare-eassist";
import compareDcs from "./compare-dental-claim-support";
import compareMedusind from "./compare-medusind";
import compareRoundup from "./compare-best-dental-billing-companies";
import privacyPolicy from "./privacy-policy";
import terms from "./terms";

export type { GuidePage } from "./types";

export const GUIDES: GuidePage[] = [
  dentalBilling,
  medicalBilling,
  openDentalBilling,
  dentalVerification,
  oralSurgery,
  orthodontics,
  pediatric,
  perioEndo,
  compareIndex,
  compareEassist,
  compareDcs,
  compareMedusind,
  compareRoundup,
  privacyPolicy,
  terms,
];

for (const r of GUIDE_ROUTES) {
  if (!GUIDES.some((g) => g.route === r.route)) throw new Error(`Guide ${r.route} is listed in routes.ts but has no page file in src/content/guides/index.ts`);
}

for (const g of GUIDES) {
  const listed = GUIDE_ROUTES.find((r) => r.route === g.route);
  if (!listed) throw new Error(`Guide ${g.route} is missing from src/content/guides/routes.ts`);
  if (Boolean(listed.draft) !== Boolean(g.draft)) throw new Error(`Guide ${g.route}: draft flag differs between the page file and routes.ts`);
}

export const getGuide = (route: string) => GUIDES.find((g) => g.route === route);

export const LIVE_GUIDES = GUIDES.filter((g) => !g.draft);
