"use server";

import { CONTACT } from "@/content/site/company";
import { CONTROLS, TRAP_NAME, check, type Field } from "@/lib/demoForm";
import { createTransport, escapeHtml, oneLine, rowsHtml, rowsText, smtpConfig, type SmtpReady } from "@/lib/mail";
import { SITE_URL } from "@/lib/site";

export type ChecklistResult = { ok: true } | { ok: false; error: string; fields?: Record<string, string> };

const FIELDS: Field[] = [
  { label: "First name", required: true },
  { label: "Work email", required: true },
  { label: "Practice or organization", required: false },
];

const FAILED = "Sorry, we couldn't send the checklist just now.";

/**
 * The checklist download (action plan X9): checks the details, sends the
 * visitor a link to the printable checklist and tells the team who asked.
 * The visitor's email is fixed text that repeats only their first name.
 */
export async function requestChecklist(data: FormData): Promise<ChecklistResult> {
  if (String(data.get(TRAP_NAME) ?? "").trim()) return { ok: true };

  const values: Record<string, string> = {};
  const fields: Record<string, string> = {};
  for (const f of FIELDS) {
    const value = String(data.get(CONTROLS[f.label]?.name ?? "") ?? "").trim();
    const msg = check(f, value);
    if (msg) fields[f.label] = msg;
    values[f.label] = value;
  }
  if (Object.keys(fields).length) return { ok: false, error: "Some details need another look.", fields };

  const config = smtpConfig();
  if (!config.transport) {
    console.error(`[checklist] SMTP is not configured. Missing: ${config.missing.join(", ")}`);
    return { ok: false, error: FAILED };
  }
  const transport = createTransport(config as SmtpReady);
  const first = oneLine(values["First name"]);
  const email = values["Work email"];
  const link = `${SITE_URL ?? "https://www.convergeflow.si"}/tools/verification-checklist/print/`;
  const rows: [string, string][] = FIELDS.map((f) => [f.label, values[f.label] || "—"]);

  try {
    await transport.sendMail({
      from: config.from,
      to: { name: first, address: email },
      replyTo: { name: CONTACT.name, address: CONTACT.email },
      subject: "Your dental insurance verification checklist",
      text: `Hello ${first},\n\nHere is your dental insurance verification checklist: ${link}\n\nOpen it and print it, or save it as a PDF from your browser.\n\nIf you would like a second pair of eyes on how verification works at your practice today, our free revenue cycle assessment is at ${SITE_URL ?? "https://www.convergeflow.si"}/assessment/.\n\n${CONTACT.name}\nConvergeFlow`,
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.55;color:#1d2b29"><p>Hello ${escapeHtml(first)},</p><p>Here is your dental insurance verification checklist: <a href="${link}">${link}</a></p><p>Open it and print it, or save it as a PDF from your browser.</p><p>If you would like a second pair of eyes on how verification works at your practice today, our <a href="${SITE_URL ?? "https://www.convergeflow.si"}/assessment/">free revenue cycle assessment</a> is the place to start.</p><p>${escapeHtml(CONTACT.name)}<br>ConvergeFlow</p></div>`,
    });
  } catch (err) {
    console.error("[checklist] Sending to the visitor failed:", err);
    return { ok: false, error: FAILED };
  }
  try {
    await transport.sendMail({
      from: config.from,
      to: config.to,
      replyTo: { name: first, address: email },
      subject: `Checklist download: ${oneLine(values["Practice or organization"]) || first}`,
      text: `Someone downloaded the dental insurance verification checklist.\n\n${rowsText(rows)}`,
      html: `<p>Someone downloaded the dental insurance verification checklist.</p>${rowsHtml(rows)}`,
    });
  } catch (err) {
    console.error("[checklist] Team notification failed:", err);
  }
  return { ok: true };
}
