import type { Metadata } from "next";
import { ChecklistSheet } from "@/components/tools/ChecklistTools";

/** The printable checklist sent by email (action plan X9): not indexed, not linked from the site. */
export const metadata: Metadata = {
  title: { absolute: "Dental Insurance Verification Checklist | ConvergeFlow" },
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main id="main" tabIndex={-1} style={{ padding: "calc(var(--header-h) + 2rem) 5% 4rem", display: "grid", justifyItems: "center" }}>
      <ChecklistSheet />
    </main>
  );
}
