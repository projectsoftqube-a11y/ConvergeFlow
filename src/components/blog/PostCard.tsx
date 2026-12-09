"use client";

import type { CSSProperties } from "react";
import { SmartLink } from "@/components/ui/SmartLink";
import { FloodLayer } from "@/components/fx/FloodLayer";
import { setFloodOrigin } from "@/components/fx/flood";
import { Icon } from "@/components/site/Icon";
import type { IconName } from "@/content/site/types";
import styles from "./PostCard.module.css";

export type CardItem = {
  href: string;
  title: string;
  body: string;
  /** The small label at the card's top right (the post's audience, or "Service"). */
  tag: string;
  icon: IconName;
  /** The line at the foot of the card. */
  go: string;
  /** Reading time or similar, shown beside the tag. */
  meta?: string;
};

const flood = { "data-flood": "", "data-glow": "", onPointerEnter: setFloodOrigin, onPointerLeave: setFloodOrigin };

/** An article (or service) card that turns light on hover; the whole card is the link. */
export function PostCard({ item, k = 0 }: { item: CardItem; k?: number }) {
  return (
    <article className={styles.card} data-card style={{ "--k": k } as CSSProperties} {...flood}>
      <FloodLayer />
      <div className={styles.top}>
        <span className={styles.icon} aria-hidden="true">
          <Icon name={item.icon} />
        </span>
        <span className={styles.tags}>
          {item.meta && <span className={styles.meta}>{item.meta}</span>}
          <span className={styles.tag}>{item.tag}</span>
        </span>
      </div>
      <h3 className={styles.title}>
        <SmartLink href={item.href} className={styles.link}>
          {item.title}
        </SmartLink>
      </h3>
      <p className={styles.body}>{item.body}</p>
      <span className={styles.go} aria-hidden="true">
        {item.go}
        <svg viewBox="0 0 16 16">
          <path d="M3 8h9.5M8.5 4l4 4-4 4" />
        </svg>
      </span>
    </article>
  );
}
