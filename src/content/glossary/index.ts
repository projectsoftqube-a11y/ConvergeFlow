/**
 * The glossary, for server code (definitions included). Browser code uses
 * ./slugs. The check below fails the build if the terms file and the slug list
 * disagree, so links to /glossary/<slug>/ can never break.
 */
import { GLOSSARY_SLUGS } from "./slugs";
import { TERMS } from "./terms";
import type { GlossaryTerm } from "./types";

export type { GlossaryTerm } from "./types";
export { glossaryRoute } from "./slugs";

const missing = GLOSSARY_SLUGS.filter((s) => !TERMS.some((t) => t.slug === s));
const extra = TERMS.filter((t) => !GLOSSARY_SLUGS.includes(t.slug)).map((t) => t.slug);
if (missing.length || extra.length) throw new Error(`Glossary terms and slugs.ts disagree. Missing: ${missing.join(", ") || "none"}. Extra: ${extra.join(", ") || "none"}.`);

/** Every term, A to Z by display name. */
export const GLOSSARY: GlossaryTerm[] = [...TERMS].sort((a, b) => a.term.localeCompare(b.term, "en", { sensitivity: "base" }));

export const getTerm = (slug: string) => TERMS.find((t) => t.slug === slug);
