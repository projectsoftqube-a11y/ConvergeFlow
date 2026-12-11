import { ToolPage } from "@/components/tools/ToolPage";
import { BillingCostCalculator } from "@/components/tools/Calculators";
import { metadataFor } from "@/components/site/SitePage";

const route = "/tools/billing-cost-calculator/";
const seo = {
  title: "In-House vs Outsourced Billing Cost Calculator",
  description: "Compare the yearly cost of in-house billing staff with an outsourced billing fee, using your own salaries, software costs, collections and quoted rate.",
};

export const metadata = metadataFor(seo, route);

const body = `
## What the calculator counts

The in-house figure adds salaries, payroll taxes and benefits, software and clearinghouse fees, and the cost of training, cover for absences and rehiring. The outsourced figure applies the percentage-of-collections fee from a written proposal to your monthly collections. The calculator uses only the numbers you enter.

## What it leaves out

- **Revenue that is never collected.** Claims that go unworked during absences or turnover never show up as a cost, but they are often the largest one. See [in-house vs outsourced dental billing](/resources/in-house-vs-outsourced-dental-billing/).
- **Office space and equipment** for in-house staff.
- **Scope differences.** A lower percentage that excludes verification or old claims can cost more than a higher one that covers the full cycle. Compare proposals on the same list of tasks.

## How ConvergeFlow prices

ConvergeFlow works on one of two models: dedicated staffing billed hourly, or a percentage of collections. The figures are set in a written proposal for the stages you choose; see [pricing](/pricing/). The [free revenue cycle assessment](/assessment/) is a good starting point if you want the comparison done with your real reports.

## Frequently asked questions

**Is outsourcing always cheaper?**
No. It depends on your volume, staff costs and what the fee covers. The calculator shows the direct costs; weigh them against cover, specialist depth and the claims that go unworked today.

**What fee should I enter?**
The percentage from a written proposal. We don't assume one, because rates depend on scope, volume and specialty.

**Can I compare an hourly model?**
Multiply the quoted hourly rate by the hours a month you expect, times twelve, and compare it with the in-house total.
`;

export default function Page() {
  return (
    <ToolPage
      route={route}
      label="Billing cost calculator"
      seo={seo}
      hero={{ eyebrow: "Free tool", title: "In-house vs outsourced", accent: "billing cost.", lead: "Put your own figures side by side: what in-house billing costs a year, and what a quoted outsourcing fee would come to." }}
      related="/pricing/"
      body={body}
    >
      <BillingCostCalculator />
    </ToolPage>
  );
}
