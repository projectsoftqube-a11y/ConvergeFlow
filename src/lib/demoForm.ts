/**
 * The demo request form's fields and rules, shared by the form (instant
 * feedback) and the Server Action that sends it (requests can be posted
 * without the form, so the server checks again).
 */
import { DEMO_FORM, PRACTICE_TYPES } from "@/content/site/forms";
import type { Section, SitePage } from "@/content/site/types";

export type Field = { label: string; required: boolean };
export type Control = {
  name: string;
  type?: string;
  autoComplete?: string;
  kind?: "select" | "textarea";
  options?: string[];
  min?: number;
  max?: number;
  pattern?: RegExp;
  patternMsg?: string;
};

export const FIELDS = DEMO_FORM.fields as Field[];

/** Letters (any language), then letters, spaces, hyphens, apostrophes or full stops. */
const NAME = /^\p{L}[\p{L}\p{M}' ’.-]*$/u;
const NAME_MSG = "Please use letters, spaces, hyphens or apostrophes only.";
const EMAIL = /^[A-Za-z0-9_%+-]+(?:\.[A-Za-z0-9_%+-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;

/** How each approved field is rendered and checked. */
export const CONTROLS: Record<string, Control> = {
  "First name": { name: "firstName", autoComplete: "given-name", min: 2, max: 50, pattern: NAME, patternMsg: NAME_MSG },
  "Last name": { name: "lastName", autoComplete: "family-name", min: 2, max: 50, pattern: NAME, patternMsg: NAME_MSG },
  "Work email": { name: "email", type: "email", autoComplete: "email", max: 254, pattern: EMAIL, patternMsg: "Please enter a valid email address, like name@practice.com." },
  "Practice or organization": { name: "organization", autoComplete: "organization", min: 2, max: 100, pattern: /[\p{L}\p{N}]/u, patternMsg: "Please enter your practice or organization name." },
  "Practice type": { name: "practiceType", kind: "select", options: PRACTICE_TYPES },
  "Primary PMS or EHR": { name: "pmsEhr", max: 100 },
  "What would you like to discuss?": { name: "discuss", kind: "textarea", max: 600 },
};

/** Hidden spam trap: people never see it, bots fill it in. */
export const TRAP_NAME = "cf-website";

/** The first problem with a field's value, or "" when it's valid. */
export function check(f: Field, raw: string) {
  const spec = CONTROLS[f.label];
  const v = raw.trim();
  if (!v) return f.required ? `Please ${spec?.kind === "select" ? "choose" : "enter"} your ${f.label.toLowerCase()}.` : "";
  if (spec?.options && !spec.options.includes(v)) return "Please choose an option from the list.";
  if (spec?.min && v.length < spec.min) return `${f.label} must be at least ${spec.min} characters.`;
  if (spec?.max && v.length > spec.max) return `${f.label} must be ${spec.max} characters or fewer.`;
  if (spec?.pattern && !spec.pattern.test(v)) return spec.patternMsg ?? `Please check your ${f.label.toLowerCase()}.`;
  return "";
}

/** The topics a visitor can tick: the titles of the demo page's agenda cards. */
export function demoTopics(page: SitePage | undefined) {
  const covers = page?.sections.find((x): x is Extract<Section, { kind: "cards" }> => x.kind === "cards");
  return (covers?.items ?? []).map((it) => it.title);
}
