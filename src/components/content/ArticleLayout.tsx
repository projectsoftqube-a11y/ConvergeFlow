import type { ReactNode } from "react";
import { SmartLink } from "@/components/ui/SmartLink";
import { ButtonLink } from "@/components/ui/Button";
import type { Article } from "@/content/blog/types";
import type { SitePage } from "@/content/site/types";
import { ArticleSections } from "./Blocks";
import styles from "@/components/blog/Post.module.css";

/** The label over the sidebar link, by the kind of page it leads to. */
const SIDE_KICKER = { services: "The service", audiences: "Who we help", company: "From ConvergeFlow" } as const;

/** The link to a related site page (a service, an audience or a company page). */
export function ServiceLink({ page, className = "" }: { page: SitePage; className?: string }) {
  return (
    <SmartLink href={page.route} className={`${styles.sideCard} ${className}`}>
      <span className={styles.sideKicker}>{SIDE_KICKER[page.group]}</span>
      <b>{page.label}</b>
      <span className={styles.sideGo}>
        {page.group === "services" ? "See how we run it" : "Read more"}
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 8h9.5M8.5 4l4 4-4 4" />
        </svg>
      </span>
    </SmartLink>
  );
}

/** The free assessment card for the rail. */
export function AssessmentCard() {
  return (
    <div className={styles.railCard}>
      <span className={styles.sideKicker}>Free assessment</span>
      <b>See where claims and payments stall.</b>
      <p>A free review of your revenue cycle, with a written summary of what to fix first.</p>
      <ButtonLink href="/assessment/" size="sm">
        Get my assessment
      </ButtonLink>
    </div>
  );
}

/** "On this page": every section, plus the FAQ when there is one. */
function TocList({ article }: { article: Article }) {
  return (
    <ol>
      {article.quick && (
        <li>
          <SmartLink href="#quick-answer">Quick answer</SmartLink>
        </li>
      )}
      {article.sections.map((s) => (
        <li key={s.id}>
          <SmartLink href={`#${s.id}`}>{s.title}</SmartLink>
        </li>
      ))}
      {article.faq.length > 0 && (
        <li>
          <SmartLink href="#faq">Frequently asked questions</SmartLink>
        </li>
      )}
    </ol>
  );
}

/**
 * A Markdown article between a sticky "On this page" list (left) and, on wide
 * screens, a sticky rail (right). Phones get the contents as a collapsible list
 * above the article and the related link after it.
 */
export function ArticleLayout({ article, related, rail, after }: { article: Article; related?: SitePage; rail?: ReactNode; after?: ReactNode }) {
  return (
    <section className={`section ${styles.article}`} aria-label="Article">
      <div className={`container ${styles.wrap} ${styles.layout}`}>
        <aside className={styles.side}>
          <nav className={styles.toc} aria-label="On this page">
            <p className={styles.tocHead}>On this page</p>
            <TocList article={article} />
          </nav>
          {related && <ServiceLink page={related} className={styles.sideOnly} />}
        </aside>

        <article className={styles.body}>
          {article.sections.length > 2 && (
            <details className={styles.tocMobile}>
              <summary>On this page</summary>
              <TocList article={article} />
            </details>
          )}
          <ArticleSections article={article} />
          {after}
        </article>

        <aside className={styles.rail} aria-label="Next steps">
          {rail ?? <AssessmentCard />}
          {related && <ServiceLink page={related} />}
        </aside>
      </div>
    </section>
  );
}
