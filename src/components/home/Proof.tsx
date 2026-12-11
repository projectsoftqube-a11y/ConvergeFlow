import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/site/Icon";
import { SectionHead, TitleText } from "@/components/site/Title";
import { PostCard } from "@/components/blog/PostCard";
import { Photo } from "@/components/ui/Photo";
import { CASE_STUDIES, CLIENT_DESCRIPTORS, HOME_AUDIENCES, HOME_OPERATOR, HOME_TRUST, RESULTS } from "@/content/site/home";
import styles from "./Proof.module.css";

/** The trust bar under the hero: confirmed facts only (no client count or certification until confirmed). */
export function TrustBar() {
  return (
    <section className={styles.trust} aria-label="What you can count on">
      <ul className={`container ${styles.trustList}`} data-anim="stagger">
        {HOME_TRUST.map((t) => (
          <li key={t.text}>
            <span className={styles.trustIcon} aria-hidden="true">
              <Icon name={t.icon} />
            </span>
            {t.text}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Who we help: dental and medical side by side, then multi-location groups and DSOs. */
export function Audiences() {
  const a = HOME_AUDIENCES;
  return (
    <section className={`section ${styles.audiences}`} aria-labelledby="audiences-title">
      <div className="container">
        <SectionHead id="audiences-title" eyebrow={a.eyebrow} title={a.title} accent={a.accent} intro={a.intro} align="split" />
        <ul className={styles.audienceGrid}>
          {a.items.map((it, k) => (
            <li key={it.href}>
              <PostCard item={{ href: it.href, title: it.title, body: it.body, tag: it.tag, icon: it.icon, go: it.go }} k={k} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The operator story, a short band that leads to About. */
export function OperatorBand() {
  const o = HOME_OPERATOR;
  return (
    <section className={`section ${styles.operator}`} aria-labelledby="operator-title">
      <div className={`container ${styles.operatorInner}`}>
        <p className="eyebrow" data-anim="fade">
          {o.eyebrow}
        </p>
        <h2 id="operator-title" className={styles.operatorTitle} data-anim="words">
          <TitleText title={o.text} accent={o.accent} />
        </h2>
        <p className={styles.operatorBody} data-anim="fade">
          {o.body}
        </p>
        <div data-anim="fade">
          <ButtonLink href={o.link.href} variant="secondary">
            {o.link.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

/**
 * Results strip (update note 2.8): three or four operational numbers, each with
 * its source. Renders nothing until RESULTS holds approved, sourced figures.
 */
export function ResultsStrip() {
  if (!RESULTS.length) return null;
  return (
    <section className={styles.results} aria-label="Results">
      <dl className={`container ${styles.resultsList}`} data-anim="stagger">
        {RESULTS.map((r) => (
          <div key={r.label} className={styles.result}>
            <dt>{r.label}</dt>
            <dd>
              <span className={`num ${styles.resultValue}`}>{r.value}</span>
              <small>{r.source}</small>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/**
 * Client results (update note 2.9): a case study with its quote and outcomes.
 * Renders nothing until a case study is marked approved by the client.
 */
export function ClientResults() {
  const studies = CASE_STUDIES.filter((c) => c.approved);
  if (!studies.length) return null;
  return (
    <section className={`section ${styles.cases}`} aria-labelledby="cases-title">
      <div className="container">
        <SectionHead id="cases-title" eyebrow="Client results" title="In our clients'" accent="own words." />
        <ul className={styles.caseGrid}>
          {studies.map((c) => (
            <li key={c.client} className={styles.case} data-anim="fade">
              <p className={styles.caseTag}>{c.practice}</p>
              <blockquote className={styles.caseQuote}>
                <p>&ldquo;{c.quote}&rdquo;</p>
              </blockquote>
              <p className={styles.casePerson}>
                {c.photo && (
                  <span className={styles.casePhoto}>
                    <Photo src={c.photo} alt={c.person} fill sizes="48px" />
                  </span>
                )}
                <b>{c.person}</b>
                <span>
                  {c.role}, {c.client}
                </span>
              </p>
              {c.outcomes.length > 0 && (
                <ul className={styles.caseOutcomes}>
                  {c.outcomes.map((o) => (
                    <li key={o}>
                      <Icon name="check" />
                      {o}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * Who we work with, as anonymised descriptors (action plan U9). Renders
 * nothing until at least three are approved in CLIENT_DESCRIPTORS.
 */
export function ClientDescriptors() {
  if (CLIENT_DESCRIPTORS.length < 3) return null;
  return (
    <section className={styles.descriptors} aria-label="Practices we work with">
      <ul className={`container ${styles.descriptorList}`}>
        {CLIENT_DESCRIPTORS.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
    </section>
  );
}
