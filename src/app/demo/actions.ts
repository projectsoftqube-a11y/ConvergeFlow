"use server";

import { getSitePage } from "@/content/site";
import { CONTROLS, FIELDS, STAGE_LABELS, TRAP_NAME, check, demoTopics } from "@/lib/demoForm";
import { createTransport, escapeHtml, oneLine, rowsHtml, rowsText, smtpConfig, type SmtpReady } from "@/lib/mail";
import { SITE_URL } from "@/lib/site";

export type DemoResult = { ok: true } | { ok: false; error: string; fields?: Record<string, string> };

const FAILED = "Sorry, we couldn't send your request just now.";

/**
 * Checks a Request a Demo submission again and emails it to the team. From the
 * Pricing page's "Request a proposal" it arrives as a proposal request, with the
 * stages the visitor chose.
 */
export async function sendDemoRequest(data: FormData): Promise<DemoResult> {
  // A filled-in trap means a bot: report success so it moves on, but send nothing.
  if (String(data.get(TRAP_NAME) ?? "").trim()) return { ok: true };

  const values: Record<string, string> = {};
  const fields: Record<string, string> = {};
  for (const f of FIELDS) {
    const name = CONTROLS[f.label]?.name ?? "";
    const value = String(data.get(name) ?? "").trim();
    const msg = check(f, value);
    if (msg) fields[f.label] = msg;
    values[f.label] = value;
  }
  if (Object.keys(fields).length) return { ok: false, error: "Some details need another look.", fields };

  const allowed = demoTopics(getSitePage("/demo/"));
  const topics = data
    .getAll("topics")
    .map(String)
    .filter((t) => allowed.includes(t));
  const proposal = data.get("intent") === "proposal";
  const stages = data
    .getAll("stages")
    .map(String)
    .filter((s) => STAGE_LABELS.includes(s));

  const config = smtpConfig();
  if (!config.transport) {
    console.error(`[demo request] SMTP is not configured. Missing: ${config.missing.join(", ")}`);
    return { ok: false, error: FAILED };
  }

  const kind = proposal ? "proposal request" : "demo request";
  const Kind = proposal ? "Proposal request" : "Demo request";
  const name = oneLine(`${values["First name"]} ${values["Last name"]}`);
  const org = oneLine(values["Practice or organization"]);
  const rows: [string, string][] = [
    ...FIELDS.map((f): [string, string] => [f.label, values[f.label] || "—"]),
    ...(proposal ? [["Stages in scope (from Pricing)", stages.join(", ") || "None chosen"] as [string, string]] : []),
    ["Topics to cover", topics.join(", ") || "—"],
  ];
  const source = SITE_URL ? ` (${SITE_URL}/demo/)` : "";

  try {
    await createTransport(config as SmtpReady).sendMail({
      from: config.from,
      to: config.to,
      replyTo: { name, address: values["Work email"] },
      subject: `${Kind}: ${org} (${name})`,
      text: `New ${kind} from the website.\n\n${rowsText(rows)}\n\nReply to this email to answer ${name} directly.\nSent from the Request a Demo form${source}.`,
      html: `<p>New ${kind} from the website.</p>
${rowsHtml(rows)}
<p style="font-family:Arial,sans-serif;font-size:13px;color:#666">Reply to this email to answer ${escapeHtml(name)} directly. Sent from the Request a Demo form${escapeHtml(source)}.</p>`,
    });
    return { ok: true };
  } catch (err) {
    console.error("[demo request] Sending failed:", err);
    return { ok: false, error: FAILED };
  }
}
