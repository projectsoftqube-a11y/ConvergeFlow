import { ToolPage } from "@/components/tools/ToolPage";
import { DaysInArCalculator } from "@/components/tools/Calculators";
import { metadataFor } from "@/components/site/SitePage";

const route = "/tools/days-in-ar-calculator/";
const seo = {
  title: "Days in A/R Calculator for Dental & Medical Practices",
  description: "Work out your practice's days in accounts receivable from total A/R and gross charges, compare it with commonly cited ranges, and see what to check next.",
};

export const metadata = metadataFor(seo, route);

const body = `
## How days in A/R is calculated

Days in accounts receivable is total A/R divided by average daily gross charges. Average daily charges are your gross charges for a period divided by the number of days in it. A 90-day period smooths out an unusually busy or quiet month. See the [days in A/R definition](/glossary/days-in-accounts-receivable/) for more detail.

| Input | Where to find it |
| --- | --- |
| Total accounts receivable | The total on your aging report, insurance and patient balances together |
| Gross charges for the period | Your production or charges report, before adjustments |
| Days in the period | Usually 90 |

## How to read the result

Many practices aim for under 30 to 40 days, and dental practices that send most claims electronically often run lower. Your own trend matters more than any single benchmark: a number that creeps up month after month is the signal. When it rises, look at [A/R aging](/glossary/accounts-receivable-aging/) by payer and at the [six revenue cycle KPIs](/resources/revenue-cycle-kpis/) together.

## What usually moves it

- **Late or rejected claims.** Days in A/R starts counting at the date of service, so claims that wait to be sent, or bounce back, add days.
- **Unworked denials.** A denied claim stays in A/R until it is corrected, appealed or written off. See [how to appeal a denied claim](/resources/how-to-appeal-denied-claim/).
- **Aging balances nobody owns.** Balances over 90 days rarely resolve on their own; [A/R follow-up](/services/ar-management/) works them by age and value.

## Frequently asked questions

**Should I include patient balances?**
Yes, if you want one practice-wide figure. Track insurance and patient A/R separately as well, since they move for different reasons.

**Why use gross charges instead of collections?**
Days in A/R measures how long billed work takes to turn into payment, so it is based on what was billed. Collections are measured by the net collection rate.

**How often should I check it?**
Monthly, on the same day each month, so the trend is comparable.
`;

export default function Page() {
  return (
    <ToolPage
      route={route}
      label="Days in A/R calculator"
      seo={seo}
      hero={{ eyebrow: "Free tool", title: "Days in A/R", accent: "calculator.", lead: "Enter three numbers from your reports to see how long it takes your practice to get paid, and what to check next." }}
      related="/services/ar-management/"
      body={body}
    >
      <DaysInArCalculator />
    </ToolPage>
  );
}
