"use client";

import { Suspense, useId, useRef, useState, useTransition, type ChangeEvent, type CSSProperties, type FocusEvent, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { sendDemoRequest, type DemoResult } from "@/app/demo/actions";
import { useMotion } from "@/components/motion/useMotion";
import { gsap } from "@/lib/gsap";
import { CONTROLS, FIELDS, TRAP_NAME, check, demoTopics, stagesFromQuery, type Field } from "@/lib/demoForm";
import { onSiteReady } from "@/lib/siteReady";
import { CONTACT } from "@/content/site/company";
import { DEMO_FORM, FORM_NOTICE } from "@/content/site/forms";
import type { IconName, Section, SitePage } from "@/content/site/types";
import { Aurora } from "@/components/fx/Aurora";
import { Icon } from "@/components/site/Icon";
import { SiteSection } from "@/components/site/Sections";
import { SectionHead } from "@/components/site/Title";
import { HeroCopy, useHeroIntro } from "@/components/services/InnerPage";
import { pad } from "@/components/services/stageMeta";
import inner from "@/components/services/InnerPage.module.css";
import styles from "./DemoPage.module.css";

type Of<K extends Section["kind"]> = Extract<Section, { kind: K }>;
type FieldEl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** The demo form in three short steps: about you, your practice, what to discuss. */
const STEPS: WizardConfig["steps"] = [
  { title: "About you", icon: "user", fields: ["First name", "Last name", "Work email"] },
  { title: "Your practice", icon: "building", fields: ["Practice or organization", "Practice type", "Primary PMS or EHR"] },
  { title: "Your workflow", icon: "route", fields: ["What would you like to discuss?"] },
];

const STEP_ICONS: IconName[] = ["inbox", "chat", "route", "file"];

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" style={back ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M3 8h9.5M8.5 4l4 4-4 4" />
    </svg>
  );
}

/* ------------------------------------------------------------------ form */

/*
 * Proposal mode: the Pricing page's "Request a proposal" opens this form at
 * /demo/?intent=proposal&stages=…, and the stages chosen there come with it.
 * These read the URL, so each sits in its own <Suspense> (the rest of the form
 * is prerendered as usual); the fallback is the plain demo form.
 */
const isProposal = (params: URLSearchParams) => params.get("intent") === "proposal";

function FormTitle() {
  return <>{isProposal(useSearchParams()) ? "Request a proposal" : DEMO_FORM.title}</>;
}

function SubmitLabel() {
  return <>{isProposal(useSearchParams()) ? "Request a Proposal" : DEMO_FORM.submit}</>;
}

/** The stages chosen on the Pricing page, ticked (untick any to leave it out), and the request marked as a proposal request. */
function ProposalScope() {
  const id = useId();
  const params = useSearchParams();
  if (!isProposal(params)) return null;
  const stages = stagesFromQuery(params.get("stages"));
  return (
    <div className={styles.topics} role="group" aria-labelledby={`${id}-scope`}>
      <input type="hidden" name="intent" value="proposal" />
      <p id={`${id}-scope`} className={styles.topicsLabel}>
        Stages for your proposal <span className={styles.optional}>(chosen on the Pricing page)</span>
      </p>
      {stages.length ? (
        <div className={styles.topicChips}>
          {stages.map((st) => (
            <label key={st} className={styles.topic}>
              <input type="checkbox" name="stages" value={st} defaultChecked />
              <Icon name="check" />
              {st}
            </label>
          ))}
        </div>
      ) : (
        <p className={styles.optional}>No stages chosen yet. Tell us above which work you&rsquo;d like our team to own.</p>
      )}
    </div>
  );
}

/** The topics to cover, as chips (the browser keeps their state; the chips style themselves from :checked). */
export function TopicChips({ topics, label = "Topics to cover" }: { topics: string[]; label?: string }) {
  const id = useId();
  if (!topics.length) return null;
  return (
    <div className={styles.topics} role="group" aria-labelledby={`${id}-topics`}>
      <p id={`${id}-topics`} className={styles.topicsLabel}>
        {label} <span className={styles.optional}>(optional)</span>
      </p>
      <div className={styles.topicChips}>
        {topics.map((t) => (
          <label key={t} className={styles.topic}>
            <input type="checkbox" name="topics" value={t} />
            <Icon name="check" />
            {t}
          </label>
        ))}
      </div>
    </div>
  );
}

/** What a request form needs: its steps and fields, its labels, the Server Action that sends it and any extras for the last step. */
export type WizardConfig = {
  steps: { title: string; icon: IconName; fields: string[] }[];
  fields: Field[];
  title: ReactNode;
  submit: ReactNode;
  sentTitle: string;
  sentBody: string;
  send: (data: FormData) => Promise<DemoResult>;
  extras?: ReactNode;
};

/**
 * A request form as a wide multi-step card: a stepper across the top (the
 * line fills as you go), one short group of fields at a time in a row, Back
 * and Next below. The last step can add extras (topics, proposal stages),
 * then Submit sends the request by email through a Server Action; the card
 * then shows a confirmation, or an error with a direct email link.
 */
export function RequestWizard({ config }: { config: WizardConfig }) {
  const { steps, fields } = config;
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [chars, setChars] = useState(0);
  const [sending, startSending] = useTransition();
  const [failure, setFailure] = useState<{ text: string; mailto: boolean } | null>(null);
  const [sentTo, setSentTo] = useState("");
  const last = steps.length - 1;

  const fieldsOf = (k: number) => steps[k].fields.map((label) => fields.find((f) => f.label === label)).filter((f): f is Field => Boolean(f));

  const setError = (label: string, msg: string) =>
    setErrors((e) => {
      if ((e[label] ?? "") === msg) return e;
      const next = { ...e };
      if (msg) next[label] = msg;
      else delete next[label];
      return next;
    });

  /** Checks every field in the step before moving on, focusing the first one to fix. */
  const validate = (k: number) => {
    const form = formRef.current;
    if (!form) return true;
    const next: Record<string, string> = {};
    for (const f of fieldsOf(k)) {
      const el = form.elements.namedItem(CONTROLS[f.label]?.name ?? "") as FieldEl | null;
      const msg = el ? check(f, el.value) : "";
      if (msg) next[f.label] = msg;
    }
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) (form.elements.namedItem(CONTROLS[first]?.name ?? "") as HTMLElement | null)?.focus();
    return !first;
  };

  const go = (k: number) => {
    if (k > step && !validate(step)) return;
    setErrors({});
    setFailure(null);
    setStep(k);
  };

  // Earlier steps are checked on the way to the last one; the server checks everything again.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending || !validate(last)) return;
    const data = new FormData(e.currentTarget);
    setFailure(null);
    startSending(async () => {
      try {
        const res = await config.send(data);
        if (res.ok) return setSentTo(String(data.get("email") ?? ""));
        if (res.fields) {
          const bad = res.fields;
          setErrors(bad);
          setStep(Math.max(0, steps.findIndex((st) => st.fields.some((label) => bad[label]))));
          return setFailure({ text: res.error, mailto: false });
        }
        setFailure({ text: res.error, mailto: true });
      } catch {
        // network drop, or a page left open across a deploy
        setFailure({ text: "Sorry, we couldn't send your request just now.", mailto: true });
      }
    });
  };

  if (sentTo)
    return (
      <div className={styles.wizard}>
        <div className={styles.sent} role="status">
          <span className={styles.sentIcon} aria-hidden="true">
            <Icon name="check" />
          </span>
          <p className={styles.wizTitle} tabIndex={-1} ref={(el) => el?.focus()}>
            {config.sentTitle}
          </p>
          <p className={styles.sentBody}>
            {config.sentBody} <b>{sentTo}</b>.
          </p>
        </div>
      </div>
    );

  return (
    <form ref={formRef} className={styles.wizard} onSubmit={onSubmit} noValidate aria-labelledby={`${id}-title`}>
      <div className={styles.wizHead}>
        <p id={`${id}-title`} className={styles.wizTitle}>
          {config.title}
        </p>
        <p className={styles.wizStep} aria-live="polite">
          Step {step + 1} of {steps.length}
        </p>
      </div>
      <ol className={styles.stepper} style={vars({ "--p": step / Math.max(1, steps.length - 1) })}>
        <span className={styles.stepLine} aria-hidden="true">
          <i />
        </span>
        {steps.map((st, k) => (
          <li key={st.title}>
            <button type="button" className={styles.stepNode} aria-current={k === step ? "step" : undefined} data-done={k < step || undefined} onClick={() => go(k)} disabled={k > step + 1}>
              <span className={styles.stepDot} aria-hidden="true">
                <Icon name={k < step ? "check" : st.icon} />
              </span>
              <span className={styles.stepName}>
                <small>Step {k + 1}</small>
                {st.title}
              </span>
            </button>
          </li>
        ))}
      </ol>

      {steps.map((st, k) => (
        <fieldset key={st.title} className={styles.panel} hidden={k !== step}>
          <legend className="visually-hidden">{st.title}</legend>
          {fieldsOf(k).map((f) => {
            const spec = CONTROLS[f.label] ?? { name: f.label.toLowerCase().replace(/\W+/g, "-") };
            const fid = `${id}-${spec.name}`;
            const err = errors[f.label];
            const counted = spec.kind === "textarea" && spec.max;
            const describedBy = [err && `${fid}-err`, counted && `${fid}-count`].filter(Boolean).join(" ") || undefined;
            const common = {
              id: fid,
              name: spec.name,
              required: f.required,
              "aria-required": f.required || undefined,
              "aria-invalid": err ? true : undefined,
              "aria-describedby": describedBy,
              // Checked when the visitor leaves the field; once flagged, rechecked as they type so the message clears when fixed.
              onBlur: (e: FocusEvent<FieldEl>) => setError(f.label, check(f, e.currentTarget.value)),
              onChange: (e: ChangeEvent<FieldEl>) => {
                if (counted) setChars(e.currentTarget.value.length);
                if (err) setError(f.label, check(f, e.currentTarget.value));
              },
            };
            return (
              <div key={spec.name} className={styles.field} data-invalid={err ? "" : undefined} data-wide={spec.kind === "textarea" || spec.name === "organization" || undefined}>
                <label htmlFor={fid}>
                  {f.label}
                  {f.required ? <span aria-hidden="true"> *</span> : <span className={styles.optional}> (optional)</span>}
                </label>
                {spec.kind === "select" ? (
                  <div className={styles.selectWrap}>
                    <select {...common} defaultValue="">
                      <option value="" disabled>
                        Select…
                      </option>
                      {spec.options?.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : spec.kind === "textarea" ? (
                  <textarea {...common} rows={4} maxLength={spec.max} />
                ) : (
                  <input {...common} type={spec.type ?? "text"} autoComplete={spec.autoComplete} maxLength={spec.max} />
                )}
                {err && (
                  <p id={`${fid}-err`} className={styles.error}>
                    {err}
                  </p>
                )}
                {counted && (
                  <p id={`${fid}-count`} className={styles.count}>
                    {chars} / {spec.max} characters
                  </p>
                )}
              </div>
            );
          })}
          {k === last && config.extras}
        </fieldset>
      ))}

      <p className={styles.required}>
        <span aria-hidden="true">*</span> Required · business details only
      </p>

      {step === last && (
        <p id={`${id}-notice`} className={styles.notice} role="note">
          <Icon name="lock" />
          {FORM_NOTICE}
        </p>
      )}

      {failure && (
        <p className={styles.failed} role="alert">
          <Icon name="alert" />
          <span>
            {failure.text}
            {failure.mailto && (
              <>
                {" "}
                Please try again, or email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
              </>
            )}
          </span>
        </p>
      )}

      {/* Spam trap: hidden from people and assistive tech, left empty by real visitors. */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor={`${id}-trap`}>Leave this field empty</label>
        <input id={`${id}-trap`} name={TRAP_NAME} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className={styles.wizNav}>
        {step > 0 ? (
          <button type="button" className={styles.back} onClick={() => go(step - 1)}>
            <Arrow back />
            Back
          </button>
        ) : (
          <span />
        )}
        {step < last ? (
          <button type="button" className={styles.next} onClick={() => go(step + 1)}>
            Next: {steps[step + 1].title}
            <Arrow />
          </button>
        ) : (
          <button type="submit" className={styles.next} disabled={sending} aria-describedby={`${id}-notice`}>
            {sending ? "Sending…" : config.submit}
            <Arrow />
          </button>
        )}
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------ hero */

/** The demo form: topics to tick, and in proposal mode the stages chosen on the Pricing page. */
const demoConfig = (topics: string[]): WizardConfig => ({
  steps: STEPS,
  fields: FIELDS,
  title: (
    <Suspense fallback={DEMO_FORM.title}>
      <FormTitle />
    </Suspense>
  ),
  submit: (
    <Suspense fallback={DEMO_FORM.submit}>
      <SubmitLabel />
    </Suspense>
  ),
  sentTitle: DEMO_FORM.sentTitle,
  sentBody: DEMO_FORM.sentBody,
  send: sendDemoRequest,
  extras: (
    <>
      <Suspense fallback={null}>
        <ProposalScope />
      </Suspense>
      <TopicChips topics={topics} />
    </>
  ),
});

/**
 * A request page's hero: the promise centred, then the request form as a wide
 * card below it, lit from above, with a direct line to the team underneath.
 */
export function RequestHero({ page, config }: { page: SitePage; config: WizardConfig }) {
  const ref = useRef<HTMLElement>(null);
  useHeroIntro(ref);

  useMotion(ref, ({ motion }) => {
    if (!motion) return;
    const root = ref.current!;
    const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
    tl.from(root.querySelector("[data-wizard]"), { opacity: 0, y: 80, rotateX: 12, duration: 1.7, clearProps: "opacity,transform" }, 0.7);
    return onSiteReady(() => tl.play());
  });

  return (
    <section ref={ref} className={styles.hero} aria-labelledby="page-title">
      <div className={inner.heroBg} aria-hidden="true">
        <span className={inner.heroAurora} data-aurora>
          <Aurora green={0.5} />
        </span>
        <span className={inner.heroGrid} />
        <span className={styles.beam} />
      </div>

      <div className="container">
        <div className={styles.heroCopy}>
          <HeroCopy page={page} center actions={false} />
        </div>

        <div className={styles.formCol} data-wizard>
          <span className={styles.formGlow} aria-hidden="true" />
          <RequestWizard config={config} />
          <p className={styles.direct}>
            Prefer to talk first? <a href={`mailto:${CONTACT.email}`}>Email {CONTACT.name.split(" ")[0]}</a> or call <a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>
          </p>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- after a request */

/** "What happens after a request": the four steps along a track a light runs down, each a lit node with its note. */
export function AfterRequest({ s }: { s: Of<"steps"> }) {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, ({ motion }) => {
    if (!motion) return;
    const root = ref.current!;
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.querySelector("[data-track]"), start: "top 80%", once: true }, defaults: { ease: "expo.out" } });
    tl.from(root.querySelector("[data-tline]"), { scaleX: 0, duration: 1.6, ease: "power2.inOut", clearProps: "transform" }).from(
      root.querySelectorAll("[data-tstep]"),
      { opacity: 0, y: 40, duration: 1.1, stagger: 0.14, clearProps: "opacity,transform" },
      0.3,
    );
  });

  return (
    <section ref={ref} id={s.id} className={`section ${styles.after}`}>
      <div className="container">
        <SectionHead eyebrow={s.eyebrow} title={s.title} accent={s.accent} intro={s.intro} align="center" />
        <ol className={styles.track} data-track style={vars({ "--n": s.items.length })}>
          <span className={styles.tline} data-tline aria-hidden="true">
            <i />
          </span>
          {s.items.map((it, k) => (
            <li key={it.title} className={styles.tstep} data-tstep>
              <span className={styles.tdot} aria-hidden="true">
                <Icon name={STEP_ICONS[k] ?? "check"} />
              </span>
              <span className={styles.tnum} aria-hidden="true">
                {pad(k + 1)}
              </span>
              <h3 className={styles.ttitle}>{it.title}</h3>
              <p className={styles.tbody}>{it.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- agenda */

/** "What the conversation covers", as an agenda: numbered items on a light sheet, joined by a margin line. */
export function Agenda({ s, sheet = { title: "Demo agenda", sub: "Your workflow, the stages in question, owners and reporting" } }: { s: Of<"cards">; sheet?: { title: string; sub: string } }) {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, ({ motion }) => {
    if (!motion) return;
    const root = ref.current!;
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.querySelector("[data-sheet]"), start: "top 78%", once: true }, defaults: { ease: "expo.out" } });
    tl.from(root.querySelector("[data-sheet]"), { opacity: 0, y: 60, duration: 1.3, clearProps: "opacity,transform" }).from(
      root.querySelectorAll("[data-item]"),
      { opacity: 0, x: 40, duration: 1, stagger: 0.14, clearProps: "opacity,transform" },
      0.3,
    );
  });

  return (
    <section ref={ref} id={s.id} className={`section ${styles.agenda}`}>
      <div className={`container ${styles.agendaLayout}`}>
        <SectionHead eyebrow={s.eyebrow} title={s.title} accent={s.accent} intro={s.intro} />
        <div className={styles.sheet} data-sheet>
          <header className={styles.sheetHead}>
            <span className={styles.sheetIcon} aria-hidden="true">
              <Icon name="calendar" />
            </span>
            <span>
              <b>{sheet.title}</b>
              <small>{sheet.sub}</small>
            </span>
          </header>
          <ol className={styles.items}>
            {s.items.map((it, k) => (
              <li key={it.title} className={styles.item} data-item>
                <span className={styles.itemNum} aria-hidden="true">
                  {pad(k + 1)}
                </span>
                <span className={styles.itemIcon} aria-hidden="true">
                  {it.icon && <Icon name={it.icon} />}
                </span>
                <span className={styles.itemText}>
                  <b>{it.title}</b>
                  <span>{it.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Request a Demo: the centred hero with the wide form, then the agenda and what happens after a request. */
export function DemoPage({ page }: { page: SitePage }) {
  const topics = demoTopics(page);
  return (
    <>
      <RequestHero page={page} config={demoConfig(topics)} />
      {page.sections.map((s, k) => {
        if (s.kind === "cards") return <Agenda key={k} s={s} />;
        if (s.kind === "steps") return <AfterRequest key={k} s={s} />;
        return <SiteSection key={k} s={s} />;
      })}
    </>
  );
}
