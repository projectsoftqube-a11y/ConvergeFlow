import { MotionScope } from "@/components/motion/MotionScope";
import { JsonLd } from "@/components/content/JsonLd";
import { Hero } from "@/components/home/Hero";
import { Ticker } from "@/components/home/Ticker";
import { Intro } from "@/components/home/Intro";
import { Facts } from "@/components/home/Facts";
import { HelixSection } from "@/components/home/HelixSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { StatusSplit } from "@/components/home/StatusSplit";
import { StageTabs } from "@/components/home/StageTabs";
import { Why } from "@/components/home/Why";
import { Timeline } from "@/components/home/Timeline";
import { Dashboard } from "@/components/home/Dashboard";
import { Audiences, ClientDescriptors, ClientResults, OperatorBand, ResultsStrip, TrustBar } from "@/components/home/Proof";
import { SiteFaq } from "@/components/site/SiteFaq";
import { LongformSection } from "@/components/content/Longform";
import homeDepth, { heading as homeDepthHeading } from "@/content/longform/home";
import { Footer } from "@/components/layout/Footer";
import { metadataFor } from "@/components/site/SitePage";
import { faqSchema, organizationNode, webPageNode, websiteNode } from "@/lib/schema";
import { HOME_CTA, HOME_FAQ, HOME_META } from "@/content/site/home";
import { SITE_URL } from "@/lib/site";

export const metadata = metadataFor(HOME_META, "/");

/** Home carries the full organization (ProfessionalService) that every other page references by @id. */
const schema = SITE_URL
  ? {
      "@context": "https://schema.org",
      "@graph": [
        organizationNode(),
        websiteNode(),
        { ...webPageNode("/", HOME_META.title, HOME_META.description), breadcrumb: undefined },
        { "@id": `${SITE_URL}/#faq`, ...faqSchema(HOME_FAQ) },
      ],
    }
  : null;

export default function HomePage() {
  return (
    <>
      <JsonLd schema={schema} />
      <MotionScope>
        <main id="main" tabIndex={-1}>
          <Hero />
          <TrustBar />
          <ClientDescriptors />
          <Ticker />
          <Intro />
          <Audiences />
          <Facts />
          <ResultsStrip />
          <HelixSection />
          <HowItWorks />
          <StatusSplit />
          <StageTabs />
          <Why />
          <OperatorBand />
          <Timeline />
          <Dashboard />
          <ClientResults />
          {/* In-depth summary of the billing pages, linking down to each (SEO verification X11). */}
          <LongformSection s={{ kind: "longform", id: "in-depth", ...homeDepthHeading, markdown: homeDepth }} />
          <SiteFaq items={HOME_FAQ} />
        </main>
        <Footer cta={HOME_CTA} />
      </MotionScope>
    </>
  );
}
