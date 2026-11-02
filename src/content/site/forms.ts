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

/** Shown above the submit button. */
export const FORM_NOTICE = "Business contact details only. Please don't include patient names, identifiers, insurance documents or clinical information.";
