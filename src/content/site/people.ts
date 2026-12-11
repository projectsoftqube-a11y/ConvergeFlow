/**
 * The named people behind ConvergeFlow (SEO action plan B2, S3, S7, U4, U5, P5).
 *
 * Empty until the team approves who goes public. Each person added here
 * appears in the About team grid; a post with `author` (or `reviewer`) set to
 * their slug in src/content/blog/posts.ts shows a visible byline and bio card
 * and emits Person schema with their credentials and LinkedIn profile.
 *
 * Example entry:
 *   {
 *     slug: "jane-doe",
 *     name: "Jane Doe",
 *     title: "Head of Revenue Cycle Operations",
 *     credentials: ["Certified Professional Coder (CPC)"],
 *     linkedin: "https://www.linkedin.com/in/…",
 *     photo: "/assets/people/jane-doe.jpg", // square, 480px or larger
 *     bio: "Two lines on experience relevant to dental and medical billing.",
 *   },
 */
export type Person = {
  slug: string;
  name: string;
  title: string;
  credentials: string[];
  linkedin?: string;
  photo?: string;
  bio: string;
};

export const PEOPLE: Person[] = [];

export const getPerson = (slug: string | undefined) => (slug ? PEOPLE.find((p) => p.slug === slug) : undefined);
