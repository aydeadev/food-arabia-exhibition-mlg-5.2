import { PageHeader } from "@/components/site/page-header";
import { JourneySplit } from "@/components/site/journey-split";
import { Experiences } from "@/components/site/experiences";
import { Faq } from "@/components/site/faq";
import { FinalCTA } from "@/components/site/final-cta";
import { siteConfig } from "@/lib/content";

export const metadata = {
  title: "Visit — Food Arabia Exhibition",
  description:
    "Discover thousands of products, meet hundreds of international exhibitors, and access the latest food-industry innovations. Register to visit Food Arabia 2026.",
};

export default function VisitPage() {
  return (
    <>
      <PageHeader
        eyebrow="For Trade Visitors"
        title="Visit Food Arabia"
        description="Gain direct access to thousands of products, hundreds of international exhibitors, and the latest innovations shaping the global food and beverage industry."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Visit" }]}
      />
      <JourneySplit />
      <Experiences />
      <Faq />
      <FinalCTA />
    </>
  );
}
