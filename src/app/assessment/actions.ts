"use server";

import { getSitePage } from "@/content/site";
import { CONTACT } from "@/content/site/company";
import { ASSESSMENT_FIELDS, CONTROLS, TRAP_NAME, check, demoTopics } from "@/lib/demoForm";
import { createTransport, escapeHtml, oneLine, rowsHtml, rowsText, smtpConfig, type SmtpReady } from "@/lib/mail";
import { SITE_URL } from "@/lib/site";
import type { DemoResult } from "@/app/demo/actions";

const FAILED = "Sorry, we couldn't send your request just now.";

/**
 * Checks a free assessment request again, emails it to the team, then sends the
 * visitor a confirmation (update note: "submits, sends a confirmation to the
 * visitor, and notifies sales"). The confirmation is fixed text that repeats
 * only the visitor's first name, so the form can't be used to send other
 * people arbitrary content. If only the confirmation fails, the request still
 * counts as sent: the team has it.
 */
export async function sendAssessmentRequest(data: FormData): Promise<DemoResult> {
  // A filled-in trap means a bot: report success so it moves on, but send nothing.
  if (String(data.get(TRAP_NAME) ?? "").trim()) return { ok: true };

  const values: Record<string, string> = {};
  const fields: Record<string, string> = {};
  for (const f of ASSESSMENT_FIELDS) {
    const name = CONTROLS[f.label]?.name ?? "";
    const value = String(data.get(name) ?? "").trim();
    const msg = check(f, value);
    if (msg) fields[f.label] = msg;
    values[f.label] = value;
  }
  if (Object.keys(fields).length) return { ok: false, error: "Some details need another look.", fields };

  const allowed = demoTopics(getSitePage("/assessment/"));
  const areas = data
    .getAll("topics")
    .map(String)
    .filter((t) => allowed.includes(t));

  const config = smtpConfig();
  if (!config.transport) {
    console.error(`[assessment request] SMTP is not configured. Missing: ${config.missing.join(", ")}`);
    return { ok: false, error: FAILED };
  }

  const first = oneLine(values["First name"]);
  const name = oneLine(`${values["First name"]} ${values["Last name"]}`);
  const org = oneLine(values["Practice name"]);
  const email = values["Work email"];
  const rows: [string, string][] = [...ASSESSMENT_FIELDS.map((f): [string, string] => [f.label, values[f.label] || "—"]), ["Areas to review", areas.join(", ") || "—"]];
  const source = SITE_URL ? ` (${SITE_URL}/assessment/)` : "";
  const transport = createTransport(config as SmtpReady);

  try {
    await transport.sendMail({
      from: config.from,
      to: config.to,
      replyTo: { name, address: email },
      subject: `Free assessment request: ${org} (${name})`,
      text: `New free revenue cycle assessment request from the website.\n\n${rowsText(rows)}\n\nThe visitor has been sent a confirmation. Reply to this email to answer ${name} directly.\nSent from the assessment form${source}.`,
      html: `<p>New free revenue cycle assessment request from the website.</p>
${rowsHtml(rows)}
<p style="font-family:Arial,sans-serif;font-size:13px;color:#666">The visitor has been sent a confirmation. Reply to this email to answer ${escapeHtml(name)} directly. Sent from the assessment form${escapeHtml(source)}.</p>`,
    });
  } catch (err) {
    console.error("[assessment request] Sending to the team failed:", err);
    return { ok: false, error: FAILED };
  }

  try {
    await transport.sendMail({
      from: config.from,
      to: { name, address: email },
      replyTo: { name: CONTACT.name, address: CONTACT.email },
      subject: "Your free revenue cycle assessment request",
      text: `Hello ${first},

Thank you for requesting a free revenue cycle assessment from ConvergeFlow. We've received your request.

What happens next:
1. We'll contact you to arrange a short scoping call.
2. On the call we agree what to review and which reports would help.
3. You receive a written summary: where claims and payments stall, and what to fix first.

Please don't send patient information by email. If reports are needed, we'll agree a secure way to share them.

If you have a question in the meantime, reply to this email or call ${CONTACT.phone}.

${CONTACT.name}
ConvergeFlow`,
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.55;color:#1d2b29">
<p>Hello ${escapeHtml(first)},</p>
<p>Thank you for requesting a free revenue cycle assessment from ConvergeFlow. We've received your request.</p>
<p><b>What happens next</b></p>
<ol>
<li>We'll contact you to arrange a short scoping call.</li>
<li>On the call we agree what to review and which reports would help.</li>
<li>You receive a written summary: where claims and payments stall, and what to fix first.</li>
</ol>
<p>Please don't send patient information by email. If reports are needed, we'll agree a secure way to share them.</p>
<p>If you have a question in the meantime, reply to this email or call ${escapeHtml(CONTACT.phone)}.</p>
<p>${escapeHtml(CONTACT.name)}<br>ConvergeFlow</p>
</div>`,
    });
  } catch (err) {
    // The team has the request; only the visitor's copy failed.
    console.error("[assessment request] Confirmation to the visitor failed:", err);
  }
  return { ok: true };
}
