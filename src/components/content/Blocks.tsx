import { Fragment } from "react";
import { Rich } from "@/components/content/Rich";
import { Icon } from "@/components/site/Icon";
import type { Article, Block } from "@/content/blog/types";
import styles from "@/components/blog/Post.module.css";

/** One Markdown block: paragraph, subheading, list or table (tables stack as cards on phones). */
export function BlockView({ b, label }: { b: Block; label: string }) {
  switch (b.kind) {
    case "p":
      return (
        <p>
          <Rich text={b.text} />
        </p>
      );
    case "h3":
      return (
        <h3 id={b.id} className={styles.h3}>
          {b.text}
        </h3>
      );
    case "ul":
      return (
        <ul className={styles.ul}>
          {b.items.map((it) => (
            <li key={it}>
              <Rich text={it} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className={styles.ol}>
          {b.items.map((it, k) => (
            <li key={it}>
              <span className={styles.olNum} aria-hidden="true">
                {k + 1}
              </span>
              <span>
                <Rich text={it} />
              </span>
            </li>
          ))}
        </ol>
      );
    case "table": {
      const numbered = b.head[0] === "#";
      return (
        // Wide tables scroll sideways on small screens; the region can be focused and scrolled by keyboard.
        <div className={styles.tableWrap} role="region" aria-label={label} tabIndex={0}>
          <table className={styles.table} data-numbered={numbered || undefined}>
            <thead>
              <tr>
                {b.head.map((h, k) => (
                  <th key={k} scope="col">
                    {h || <span className="visually-hidden">Item</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, k) => (
                    // the label heads each cell when rows stack on a phone
                    <td key={k} data-label={b.head[k] || undefined}>
                      <Rich text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
  }
}

/** The quick answer box (the extractable summary answer engines cite) and every section. */
export function ArticleSections({ article }: { article: Article }) {
  return (
    <>
      {article.quick && (
        <div id="quick-answer" className={styles.quick}>
          <p className={styles.quickLabel}>
            <Icon name="check" />
            Quick answer
          </p>
          <p>
            <Rich text={article.quick} />
          </p>
        </div>
      )}
      {article.intro.map((b, k) => (
        <BlockView key={`intro-${k}`} b={b} label="Introduction" />
      ))}
      {article.sections.map((s) => (
        <Fragment key={s.id}>
          <h2 id={s.id} className={styles.h2}>
            {s.title}
          </h2>
          {s.blocks.map((b, k) => (
            <BlockView key={k} b={b} label={s.title} />
          ))}
        </Fragment>
      ))}
    </>
  );
}
