"use client";

import { useRef } from "react";
import { SmartLink } from "@/components/ui/SmartLink";
import { useMotion } from "@/components/motion/useMotion";
import { gsap } from "@/lib/gsap";
import { onSiteReady } from "@/lib/siteReady";
import { Aurora } from "@/components/fx/Aurora";
import { Icon } from "@/components/site/Icon";
import styles from "./Post.module.css";

/** "Prior Authorization: How to Cut Delays…" -> the lead and the accent (after the colon, else the comma). */
export function splitHeadline(title: string): [string, string] {
  const at = title.indexOf(": ");
  if (at > 0) return [title.slice(0, at + 1), title.slice(at + 2)];
  const comma = title.indexOf(", ");
  if (comma > 0) return [title.slice(0, comma + 1), title.slice(comma + 2)];
  return [title, ""];
}

/**
 * A post's (or long-form page's) hero: breadcrumbs, the eyebrow, the headline
 * (lead and accent as on the other pages), the summary and the page's date,
 * reading time and byline. Unlike the marketing heroes, the text is visible
 * from the first paint (a reading page should not wait for an intro); only the
 * light behind it fades up, and the headline settles in place, once the
 * loading screen lifts.
 */
export function PostHero({
  title,
  accent: accentProp,
  audience,
  lead,
  crumbs = [
    ["Home", "/"],
    ["Resources", "/resources/"],
    ["Articles", "/resources/#articles"],
  ],
  date = null,
  dateLabel = null,
  updated = null,
  updatedLabel = null,
  minutes,
  byline = null,
}: {
  title: string;
  accent?: string;
  audience: string;
  lead: string;
  crumbs?: [string, string][];
  date?: string | null;
  dateLabel?: string | null;
  updated?: string | null;
  updatedLabel?: string | null;
  minutes?: number;
  /** A named author; without one the byline credits the team. Null hides the byline (non-article pages). */
  byline?: { name: string; href: string } | null | false;
}) {
  const ref = useRef<HTMLElement>(null);
  const [head, accent] = accentProp ? [title, accentProp] : splitHeadline(title);

  useMotion(ref, ({ motion }) => {
    if (!motion) return;
    const root = ref.current!;
    const tl = gsap.timeline({ defaults: { ease: "power3.out" }, paused: true });
    tl.from(root.querySelector("[data-aurora]"), { opacity: 0, scale: 1.15, duration: 2.4 }, 0).from(root.querySelectorAll("[data-line]"), { yPercent: 12, duration: 1.4, stagger: 0.12, ease: "expo.out", clearProps: "transform" }, 0.1);
    return onSiteReady(() => tl.play());
  });

  return (
    <section ref={ref} className={styles.hero} aria-labelledby="page-title">
      <div className={styles.heroBg} aria-hidden="true">
        <span className={styles.heroAurora} data-aurora>
          <Aurora green={0.5} />
        </span>
        <span className={styles.heroGrid} />
      </div>

      <div className={`container ${styles.wrap} ${styles.heroInner}`}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <ol>
            {crumbs.map(([label, href]) => (
              <li key={href}>
                <SmartLink href={href}>{label}</SmartLink>
              </li>
            ))}
          </ol>
        </nav>
        <p className="eyebrow">{audience}</p>
        <h1 id="page-title" className={styles.title}>
          <span className={styles.line} data-line>
            {head}
          </span>{" "}
          {accent && (
            <span className={`${styles.line} ${styles.lineAccent}`} data-line>
              {accent}
            </span>
          )}
        </h1>
        <p className={styles.lead}>{lead}</p>
        <ul className={styles.meta}>
          {date && dateLabel && (
            <li>
              <Icon name="calendar" />
              <time dateTime={date}>{dateLabel}</time>
            </li>
          )}
          {updated && updatedLabel && (
            <li>
              <Icon name="refresh" />
              Updated <time dateTime={updated}>{updatedLabel}</time>
            </li>
          )}
          {minutes !== undefined && (
            <li>
              <Icon name="clock" />
              {minutes} min read
            </li>
          )}
          {byline !== false && (
            <li>
              <Icon name="users" />
              {byline ? (
                <>
                  By <SmartLink href={byline.href}>{byline.name}</SmartLink>
                </>
              ) : (
                "By the ConvergeFlow team"
              )}
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
