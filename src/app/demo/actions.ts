"use server";

import nodemailer from "nodemailer";
import { getSitePage } from "@/content/site";
import { CONTROLS, FIELDS, TRAP_NAME, check, demoTopics } from "@/lib/demoForm";
import { SITE_URL } from "@/lib/site";

/** Every demo request goes here unless ENQUIRY_TO overrides it. */
const DEFAULT_TO = "hari@convergeflow.si";

export type DemoResult = { ok: true } | { ok: false; error: string; fields?: Record<string, string> };

const FAILED = "Sorry, we couldn't send your request just now.";

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();

/** SMTP settings from the environment, or the names of the ones missing. */
function smtpConfig() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, ENQUIRY_TO } = process.env;
  const missing = Object.entries({ SMTP_HOST, SMTP_USER, SMTP_PASS })
    .filter(([, v]) => !v)
    .map(([k]) => k);
  if (missing.length) return { missing };
  const port = Number(SMTP_PORT || 587);
  return {
    transport: {
      host: SMTP_HOST!,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER!, pass: SMTP_PASS! },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    },
    from: SMTP_FROM || { name: "ConvergeFlow website", address: SMTP_USER! },
    to: ENQUIRY_TO || DEFAULT_TO,
  };
}

/** Checks a Request a Demo submission again and emails it to the team. */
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

  const config = smtpConfig();
  if (!config.transport) {
    console.error(`[demo request] SMTP is not configured. Missing: ${config.missing.join(", ")}`);
    return { ok: false, error: FAILED };
  }

  const name = oneLine(`${values["First name"]} ${values["Last name"]}`);
  const org = oneLine(values["Practice or organization"]);
  const rows: [string, string][] = [
    ...FIELDS.map((f): [string, string] => [f.label, values[f.label] || "—"]),
    ["Topics to cover", topics.join(", ") || "—"],
  ];
  const source = SITE_URL ? ` (${SITE_URL}/demo/)` : "";

  try {
    await nodemailer.createTransport(config.transport).sendMail({
      from: config.from,
      to: config.to,
      replyTo: { name, address: values["Work email"] },
      subject: `Demo request: ${org} (${name})`,
      text: `New demo request from the website.\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nReply to this email to answer ${name} directly.\nSent from the Request a Demo form${source}.`,
      html: `<p>New demo request from the website.</p>
<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
${rows.map(([k, v]) => `<tr><th align="left" valign="top" style="border-bottom:1px solid #e5e5e5">${escape(k)}</th><td style="border-bottom:1px solid #e5e5e5;white-space:pre-wrap">${escape(v)}</td></tr>`).join("\n")}
</table>
<p style="font-family:Arial,sans-serif;font-size:13px;color:#666">Reply to this email to answer ${escape(name)} directly. Sent from the Request a Demo form${escape(source)}.</p>`,
    });
    return { ok: true };
  } catch (err) {
    console.error("[demo request] Sending failed:", err);
    return { ok: false, error: FAILED };
  }
}
