/**
 * Each post's Markdown body, by slug. Kept apart from the metadata in
 * posts.ts so modules that only need titles and routes (navigation, which
 * ships to the browser) never pull in the article text.
 */
import how_to_choose_rcm_partner from "./posts/how-to-choose-rcm-partner";
import dental_insurance_verification_checklist from "./posts/dental-insurance-verification-checklist";
import dental_claim_denial_reasons from "./posts/dental-claim-denial-reasons";
import in_house_vs_outsourced_dental_billing from "./posts/in-house-vs-outsourced-dental-billing";
import revenue_cycle_kpis from "./posts/revenue-cycle-kpis";
import how_to_appeal_denied_claim from "./posts/how-to-appeal-denied-claim";
import ai_agents_revenue_cycle_management from "./posts/ai-agents-revenue-cycle-management";
import cdt_coding_mistakes from "./posts/cdt-coding-mistakes";
import prior_authorization_guide from "./posts/prior-authorization-guide";
import cpt_icd_10_hcpcs_cdt_explained from "./posts/cpt-icd-10-hcpcs-cdt-explained";
import rcm_for_dsos_multi_location_groups from "./posts/rcm-for-dsos-multi-location-groups";
import era_eft_payment_posting_explained from "./posts/era-eft-payment-posting-explained";

export const BODIES: Record<string, string> = {
  "how-to-choose-rcm-partner": how_to_choose_rcm_partner,
  "dental-insurance-verification-checklist": dental_insurance_verification_checklist,
  "dental-claim-denial-reasons": dental_claim_denial_reasons,
  "in-house-vs-outsourced-dental-billing": in_house_vs_outsourced_dental_billing,
  "revenue-cycle-kpis": revenue_cycle_kpis,
  "how-to-appeal-denied-claim": how_to_appeal_denied_claim,
  "ai-agents-revenue-cycle-management": ai_agents_revenue_cycle_management,
  "cdt-coding-mistakes": cdt_coding_mistakes,
  "prior-authorization-guide": prior_authorization_guide,
  "cpt-icd-10-hcpcs-cdt-explained": cpt_icd_10_hcpcs_cdt_explained,
  "rcm-for-dsos-multi-location-groups": rcm_for_dsos_multi_location_groups,
  "era-eft-payment-posting-explained": era_eft_payment_posting_explained,
};
