/**
 * Email for the website's forms (server only: imported by Server Actions).
 * SMTP settings come from the environment; see .env.example.
 */
import nodemailer from "nodemailer";

/** Every request goes here unless ENQUIRY_TO overrides it. */
const DEFAULT_TO = "hari@convergeflow.si";

export const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
export const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();

/** SMTP settings from the environment, or the names of the ones missing. */
export function smtpConfig() {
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

export type SmtpReady = Required<Pick<ReturnType<typeof smtpConfig>, "transport" | "from" | "to">>;

export const createTransport = (config: SmtpReady) => nodemailer.createTransport(config.transport);

/** The submitted details as an HTML table, for the team's copy of a request. */
export const rowsHtml = (rows: [string, string][]) =>
  `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
${rows.map(([k, v]) => `<tr><th align="left" valign="top" style="border-bottom:1px solid #e5e5e5">${escapeHtml(k)}</th><td style="border-bottom:1px solid #e5e5e5;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`).join("\n")}
</table>`;

export const rowsText = (rows: [string, string][]) => rows.map(([k, v]) => `${k}: ${v}`).join("\n");
