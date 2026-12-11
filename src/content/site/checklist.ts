/**
 * The dental insurance verification checklist offered as a download
 * (action plan X9). The ten items match the published article
 * /resources/dental-insurance-verification-checklist/.
 */
export const VERIFICATION_CHECKLIST: { item: string; record: string }[] = [
  { item: "Eligibility status on the date of service", record: "Active / inactive, payer reference" },
  { item: "Effective and termination dates", record: "Dates, and whether the plan renews on a calendar or plan year" },
  { item: "Plan type and network status", record: "PPO, HMO/DHMO or indemnity; in or out of network" },
  { item: "Annual maximum, used and remaining", record: "Maximum, amount used, amount remaining" },
  { item: "Deductible, individual and family, met and remaining", record: "Amounts, and which categories it applies to" },
  { item: "Coverage percentages by category", record: "Preventive, basic, major, orthodontic" },
  { item: "Frequency limits and service history", record: "Exams, cleanings, bitewings, full-mouth X-rays, fluoride, with last dates" },
  { item: "Waiting periods", record: "Categories affected and the date each ends" },
  { item: "Plan clauses", record: "Missing tooth clause, replacement rules, downgrades (e.g. composite to amalgam)" },
  { item: "Coordination of benefits", record: "Primary and secondary plan, subscriber details for each" },
];

export const CHECKLIST_EVIDENCE = ["Payer name and the portal or phone number used", "Payer reference or call reference number", "Date and time of the check, and who did it", "A screenshot or PDF of the benefits shown", "A note in the practice system on the appointment"];
