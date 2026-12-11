import { Photo } from "@/components/ui/Photo";
import type { Person } from "@/content/site/people";
import styles from "./AuthorCard.module.css";

/**
 * The visible half of the author schema (action plan U4, S3, S7): photo, name,
 * title, credentials, LinkedIn and a two-line bio, plus the reviewer when the
 * article has one. Renders nothing until the people are named in people.ts.
 */
export function AuthorCard({ author, reviewer }: { author?: Person; reviewer?: Person }) {
  if (!author && !reviewer) return null;
  const people = [author && { p: author, role: "Written by" }, reviewer && { p: reviewer, role: "Reviewed by" }].filter(Boolean) as { p: Person; role: string }[];
  return (
    <aside className={styles.wrap} aria-label="About the author">
      {people.map(({ p, role }) => (
        <div key={`${role}-${p.slug}`} className={styles.card}>
          <span className={styles.face}>{p.photo ? <Photo src={p.photo} alt={p.name} fill sizes="72px" /> : p.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>
          <div className={styles.text}>
            <p className={styles.role}>{role}</p>
            <p className={styles.name}>
              <a href={`/about/#${p.slug}`}>{p.name}</a>
              {p.credentials.length > 0 && <span>, {p.credentials.join(", ")}</span>}
            </p>
            <p className={styles.title}>{p.title}</p>
            <p className={styles.bio}>{p.bio}</p>
            {p.linkedin && (
              <a className={styles.linkedin} href={p.linkedin} target="_blank" rel="noopener">
                LinkedIn profile<span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      ))}
    </aside>
  );
}
