"use client";

import Link from "next/link";
import { useId, useState, useTransition, type FormEvent } from "react";
import { requestChecklist } from "@/app/tools/verification-checklist/actions";
import { CONTROLS, TRAP_NAME } from "@/lib/demoForm";
import { CHECKLIST_EVIDENCE, VERIFICATION_CHECKLIST } from "@/content/site/checklist";
import styles from "./Tools.module.css";

/** The email gate for the checklist download (action plan X9). */
export function ChecklistGate() {
  const id = useId();
  const [sending, start] = useTransition();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState("");
  const [sentTo, setSentTo] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setFailure("");
    start(async () => {
      try {
        const res = await requestChecklist(data);
        if (res.ok) return setSentTo(String(data.get("email") ?? ""));
        setErrors(res.fields ?? {});
        setFailure(res.error);
      } catch {
        setFailure("Sorry, we couldn't send the checklist just now.");
      }
    });
  };

  if (sentTo)
    return (
      <div className={styles.gate} role="status">
        <p className={styles.resultLabel}>On its way</p>
        <p className={styles.resultNote}>
          We&rsquo;ve sent the checklist to <b>{sentTo}</b>. You can also <Link href="/tools/verification-checklist/print/">open it now</Link>.
        </p>
      </div>
    );

  const field = (label: string, required: boolean, type = "text") => {
    const spec = CONTROLS[label];
    const err = errors[label];
    return (
      <div className={styles.field}>
        <label htmlFor={`${id}-${spec.name}`}>
          {label}
          {!required && <span className={styles.hint}> (optional)</span>}
        </label>
        <div className={styles.inputWrap}>
          <input id={`${id}-${spec.name}`} name={spec.name} type={type} autoComplete={spec.autoComplete} required={required} aria-invalid={err ? true : undefined} />
        </div>
        {err && <p className={styles.error}>{err}</p>}
      </div>
    );
  };

  return (
    <div className={styles.gate}>
      <p className={styles.resultLabel}>Get the printable checklist</p>
      <form onSubmit={onSubmit} noValidate>
        {field("First name", true)}
        {field("Work email", true, "email")}
        {field("Practice or organization", false)}
        <div className="visually-hidden" aria-hidden="true">
          <label htmlFor={`${id}-trap`}>Leave this field empty</label>
          <input id={`${id}-trap`} name={TRAP_NAME} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>
        <p className={styles.notice}>Business details only. We&rsquo;ll email you the link and may follow up once; no patient information, please.</p>
        {failure && (
          <p className={styles.error} role="alert">
            {failure}
          </p>
        )}
        <button type="submit" className={styles.submit} disabled={sending}>
          {sending ? "Sending…" : "Email me the checklist"}
        </button>
      </form>
    </div>
  );
}

/** The printable checklist itself. */
export function ChecklistSheet() {
  return (
    <div className={styles.sheet}>
      <h2>Dental insurance verification checklist</h2>
      <p>Complete before every appointment, ideally two business days ahead. Patient: ____________________ Date of service: ____________</p>
      <table>
        <thead>
          <tr>
            <th scope="col">Done</th>
            <th scope="col">Check</th>
            <th scope="col">Record</th>
          </tr>
        </thead>
        <tbody>
          {VERIFICATION_CHECKLIST.map((c) => (
            <tr key={c.item}>
              <td>
                <span className={styles.box} aria-hidden="true" />
              </td>
              <td>{c.item}</td>
              <td>{c.record}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>Evidence to keep</h2>
      <ul>
        {CHECKLIST_EVIDENCE.map((e) => (
          <li key={e}>□ {e}</li>
        ))}
      </ul>
      <p>A verification confirms benefits on that date; final payment depends on the payer&rsquo;s review of the claim. ConvergeFlow · convergeflow.si</p>
      <button type="button" className={styles.print} onClick={() => window.print()}>
        Print or save as PDF
      </button>
    </div>
  );
}
