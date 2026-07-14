import { PageHeader } from "@/components/site/page-header";
import { MarketOpportunity } from "@/components/site/market-opportunity";
import { ExhibitorsPreview } from "@/components/site/exhibitors-preview";
import { Faq } from "@/components/site/faq";
import { FinalCTA } from "@/components/site/final-cta";

export const metadata = {
  title: "Exhibit — Food Arabia Exhibition",
  description:
    "Put your products in front of qualified trade buyers, distributors, and procurement teams from across MENA and beyond. Book a stand at Food Arabia 2026.",
};

export default function ExhibitPage() {
  return (
    <>
      <PageHeader
        eyebrow="For Exhibitors"
        title="Exhibit at Food Arabia"
        description="Reach qualified trade buyers and procurement teams across the Middle East, North Africa, and beyond. Choose your stand, your sector zone, and your pavilion."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Exhibit" }]}
      />
      <MarketOpportunity />
      <ExhibitorsPreview />
      <Faq />
      <FinalCTA />
    </>
  );
}
