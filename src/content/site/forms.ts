/** Demo request form (V2: concise; name, email and organization required). */
export const DEMO_FORM = {
  title: "Request a demo",
  fields: [
    { label: "First name", required: true },
    { label: "Last name", required: true },
    { label: "Work email", required: true },
    { label: "Practice or organization", required: true },
    { label: "Practice type", required: false },
    { label: "Primary PMS or EHR", required: false },
    { label: "What would you like to discuss?", required: false },
  ],
  submit: "Request a Demo",
  sentTitle: "Thank you. Your request is on its way.",
  sentBody: "Our team will be in touch to arrange a time. We'll reply to",
};

export const PRACTICE_TYPES = ["Dental practice", "DSO or group practice", "Medical practice", "Other"];

/** Free revenue cycle assessment request (update note 2.1): practice, specialty, locations, system, contact. */
export const ASSESSMENT_FORM = {
  title: "Get a free revenue cycle assessment",
  fields: [
    { label: "Practice name", required: true },
    { label: "Practice type", required: true },
    { label: "Specialty", required: false },
    { label: "Number of locations", required: true },
    { label: "Primary PMS or EHR", required: false },
    { label: "First name", required: true },
    { label: "Last name", required: true },
    { label: "Work email", required: true },
    { label: "Phone", required: false },
    { label: "What should we look at first?", required: false },
  ],
  submit: "Request my assessment",
  sentTitle: "Thank you. Your assessment request is in.",
  sentBody: "We've sent a confirmation, and we'll be in touch to arrange a short scoping call. We'll reply to",
};

export const LOCATION_COUNTS = ["1", "2 to 5", "6 to 20", "More than 20"];

/** Shown above the submit button. */
export const FORM_NOTICE = "Business contact details only. Please don't include patient names, identifiers, insurance documents or clinical information.";
