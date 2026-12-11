import { SmartLink } from "@/components/ui/SmartLink";
import { SectionHead } from "@/components/site/Title";
import type { Section } from "@/content/site/types";
import { parseArticle } from "@/lib/markdown";
import { ArticleSections } from "./Blocks";
import post from "@/components/blog/Post.module.css";
import styles from "./Longform.module.css";

type Longform = Extract<Section, { kind: "longform" }>;

/**
 * Long-form detail on a service or industry page (action plan X1, X2): the
 * section heading and its contents kept in view on the left, the Markdown
 * laid out as an article column on the right.
 */
export function LongformSection({ s }: { s: Longform }) {
  const article = parseArticle(s.markdown);
  const id = s.id ?? "in-depth";
  return (
    <section id={id} className={`section ${styles.section}`}>
      <div className={`container ${styles.layout}`}>
        <div className={styles.head}>
          <SectionHead eyebrow={s.eyebrow} title={s.title} accent={s.accent} intro={s.intro} />
          {article.sections.length > 2 && (
            <nav className={styles.toc} aria-label={`${s.title} ${s.accent ?? ""}`.trim()}>
              <ol>
                {article.sections.map((sec) => (
                  <li key={sec.id}>
                    <SmartLink href={`#${sec.id}`}>{sec.title}</SmartLink>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </div>
        <div className={`${post.body} ${styles.body}`}>
          <ArticleSections article={article} />
        </div>
      </div>
    </section>
  );
}
