"use client";

import { useId, useMemo, useState } from "react";
import styles from "./Tools.module.css";

const usd = (n: number) => (Number.isFinite(n) ? n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }) : "–");
const num = (v: string) => {
  const n = Number(v.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
};

function Field({ label, hint, value, onChange, prefix, suffix }: { label: string; hint?: string; value: string; onChange: (v: string) => void; prefix?: string; suffix?: string }) {
  const id = useId();
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <div className={styles.inputWrap}>
        {prefix && <span aria-hidden="true">{prefix}</span>}
        <input id={id} inputMode="decimal" value={value} onChange={(e) => onChange(e.currentTarget.value)} aria-describedby={hint ? `${id}-hint` : undefined} />
        {suffix && <span aria-hidden="true">{suffix}</span>}
      </div>
      {hint && (
        <p id={`${id}-hint`} className={styles.hint}>
          {hint}
        </p>
      )}
    </div>
  );
}

/** Days in A/R = total accounts receivable ÷ average daily gross charges (action plan X9). */
export function DaysInArCalculator() {
  const [ar, setAr] = useState("180000");
  const [charges, setCharges] = useState("540000");
  const [days, setDays] = useState("90");
  const result = useMemo(() => {
    const daily = num(charges) / Math.max(1, num(days));
    return daily > 0 ? num(ar) / daily : NaN;
  }, [ar, charges, days]);
  const band = !Number.isFinite(result) ? null : result < 30 ? "Under 30 days" : result <= 40 ? "30 to 40 days" : result <= 50 ? "40 to 50 days" : "Over 50 days";
  const note = !Number.isFinite(result)
    ? "Enter your charges to see the result."
    : result <= 40
      ? "Within the range commonly cited for a healthy practice (under 30 to 40 days). Watch the trend month to month."
      : "Above the commonly cited range of 30 to 40 days. Look at your oldest balances by payer first: they usually explain most of it.";
  return (
    <div className={styles.calc}>
      <div className={styles.inputs}>
        <Field label="Total accounts receivable today" prefix="$" value={ar} onChange={setAr} hint="Everything owed by payers and patients, from your aging report." />
        <Field label="Gross charges in the period" prefix="$" value={charges} onChange={setCharges} hint="Total billed before adjustments, from your production report." />
        <Field label="Days in the period" suffix="days" value={days} onChange={setDays} hint="90 days smooths out a busy or quiet month." />
      </div>
      <div className={styles.result} aria-live="polite">
        <p className={styles.resultLabel}>Days in A/R</p>
        <p className={styles.resultValue}>{Number.isFinite(result) ? result.toFixed(1) : "–"}</p>
        {band && <p className={styles.resultBand}>{band}</p>}
        <p className={styles.resultNote}>{note}</p>
        <p className={styles.formula}>
          Average daily charges: <b>{usd(num(charges) / Math.max(1, num(days)))}</b>
        </p>
      </div>
    </div>
  );
}

/**
 * In-house vs outsourced billing cost, from the visitor's own figures only
 * (action plan X9). No ConvergeFlow prices are built in.
 */
export function BillingCostCalculator() {
  const [staff, setStaff] = useState("2");
  const [salary, setSalary] = useState("45000");
  const [benefits, setBenefits] = useState("25");
  const [software, setSoftware] = useState("600");
  const [turnover, setTurnover] = useState("5000");
  const [collections, setCollections] = useState("150000");
  const [fee, setFee] = useState("");
  const r = useMemo(() => {
    const people = num(staff) * num(salary) * (1 + num(benefits) / 100);
    const inHouse = people + num(software) * 12 + num(turnover);
    const outsourced = num(collections) * 12 * (num(fee) / 100);
    return { people, inHouse, outsourced, hasFee: num(fee) > 0 };
  }, [staff, salary, benefits, software, turnover, collections, fee]);
  return (
    <div className={styles.calc}>
      <div className={styles.inputs}>
        <p className={styles.group}>In-house billing</p>
        <Field label="Billing staff (full-time equivalents)" value={staff} onChange={setStaff} />
        <Field label="Average salary per person" prefix="$" value={salary} onChange={setSalary} />
        <Field label="Payroll taxes and benefits" suffix="% of salary" value={benefits} onChange={setBenefits} hint="Use your own figure; ask your accountant if unsure." />
        <Field label="Software and clearinghouse fees" prefix="$" suffix="/ month" value={software} onChange={setSoftware} />
        <Field label="Training, cover and rehiring" prefix="$" suffix="/ year" value={turnover} onChange={setTurnover} />
        <p className={styles.group}>Outsourced billing</p>
        <Field label="Monthly insurance and patient collections" prefix="$" value={collections} onChange={setCollections} />
        <Field label="Percentage-of-collections fee you were quoted" suffix="%" value={fee} onChange={setFee} hint="Enter the rate from a written proposal; we don't assume one." />
      </div>
      <div className={styles.result} aria-live="polite">
        <p className={styles.resultLabel}>In-house, per year</p>
        <p className={styles.resultValue}>{usd(r.inHouse)}</p>
        <p className={styles.formula}>
          Staff cost <b>{usd(r.people)}</b> + software <b>{usd(num(software) * 12)}</b> + training and cover <b>{usd(num(turnover))}</b>
        </p>
        <p className={styles.resultLabel}>Outsourced, per year</p>
        <p className={styles.resultValue}>{r.hasFee ? usd(r.outsourced) : "Enter a quoted fee"}</p>
        {r.hasFee && (
          <p className={styles.resultNote}>
            {r.outsourced < r.inHouse ? `About ${usd(r.inHouse - r.outsourced)} a year less than in-house, before counting revenue recovered from unworked claims.` : `About ${usd(r.outsourced - r.inHouse)} a year more than in-house; weigh it against cover for absences and claims that go unworked today.`}
          </p>
        )}
        <p className={styles.formula}>An estimate from your figures only. A written proposal sets the real fee and what it covers.</p>
      </div>
    </div>
  );
}
