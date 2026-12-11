import { GLOSSARY_SEO, GlossaryHub } from "@/components/glossary/Glossary";
import { metadataFor } from "@/components/site/SitePage";

/** /glossary/: every revenue cycle term, A to Z (action plan X5). */
export const metadata = metadataFor(GLOSSARY_SEO, "/glossary/");

export default function GlossaryPage() {
  return <GlossaryHub />;
}
