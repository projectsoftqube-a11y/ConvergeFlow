"use client";

import { sendAssessmentRequest } from "@/app/assessment/actions";
import { ASSESSMENT_FIELDS, demoTopics } from "@/lib/demoForm";
import { ASSESSMENT_FORM } from "@/content/site/forms";
import type { SitePage } from "@/content/site/types";
import { SiteSection } from "@/components/site/Sections";
import { StageStatement } from "@/components/services/StageFeatures";
import { AfterRequest, Agenda, RequestHero, TopicChips, type WizardConfig } from "./DemoPage";

/** The assessment form in three short steps: the practice, the person, what to look at first. */
const STEPS: WizardConfig["steps"] = [
  { title: "Your practice", icon: "building", fields: ["Practice name", "Practice type", "Specialty", "Number of locations", "Primary PMS or EHR"] },
  { title: "About you", icon: "user", fields: ["First name", "Last name", "Work email", "Phone"] },
  { title: "Your priorities", icon: "route", fields: ["What should we look at first?"] },
];

/**
 * Free revenue cycle assessment (update notes 2.1 and 2.2): the request form in
 * the hero, as on Request a Demo; then what the assessment reviews (the areas a
 * visitor can tick on the form), how it works, and the FAQ. Requests go to the
 * team, and the visitor gets a confirmation.
 */
export function AssessmentPage({ page }: { page: SitePage }) {
  const areas = demoTopics(page);
  const config: WizardConfig = {
    steps: STEPS,
    fields: ASSESSMENT_FIELDS,
    title: ASSESSMENT_FORM.title,
    submit: ASSESSMENT_FORM.submit,
    sentTitle: ASSESSMENT_FORM.sentTitle,
    sentBody: ASSESSMENT_FORM.sentBody,
    send: sendAssessmentRequest,
    extras: <TopicChips topics={areas} label="Areas to review" />,
  };
  return (
    <>
      <RequestHero page={page} config={config} />
      {page.sections.map((s, k) => {
        if (s.kind === "cards") return <Agenda key={k} s={s} sheet={{ title: "Assessment scope", sub: "Tick the areas on the form; we confirm them on the scoping call" }} />;
        if (s.kind === "steps") return <AfterRequest key={k} s={s} />;
        if (s.kind === "statement") return <StageStatement key={k} s={s} />;
        return <SiteSection key={k} s={s} />;
      })}
    </>
  );
}
