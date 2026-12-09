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
 * A post's hero: breadcrumbs, the audience, the headline (lead and accent as on
 * the other pages), the summary and the post's date and reading time. Unlike
 * the marketing heroes, the text is visible from the first paint (a reading
 * page should not wait for an intro); only the light behind it fades up, and
 * the headline settles in place, once the loading screen lifts.
 */
export function PostHero({ title, audience, lead, date, dateLabel, minutes }: { title: string; audience: string; lead: string; date: string | null; dateLabel: string | null; minutes: number }) {
  const ref = useRef<HTMLElement>(null);
  const [head, accent] = splitHeadline(title);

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
            <li>
              <SmartLink href="/">Home</SmartLink>
            </li>
            <li>
              <SmartLink href="/resources/">Resources</SmartLink>
            </li>
            <li>
              <SmartLink href="/resources/#articles">Articles</SmartLink>
            </li>
          </ol>
        </nav>
        <p className="eyebrow">
          {audience}
        </p>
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
        <p className={styles.lead}>
          {lead}
        </p>
        <ul className={styles.meta}>
          <li>
            <Icon name="calendar" />
            {date && dateLabel ? <time dateTime={date}>{dateLabel}</time> : "Draft, in specialist review"}
          </li>
          <li>
            <Icon name="clock" />
            {minutes} min read
          </li>
          <li>
            <Icon name="users" />
            By the ConvergeFlow team
          </li>
        </ul>
      </div>
    </section>
  );
}
