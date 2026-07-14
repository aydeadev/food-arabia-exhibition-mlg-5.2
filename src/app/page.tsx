import { Hero } from "@/components/site/hero";
import { ValueTicker } from "@/components/site/value-ticker";
import { FactsRail } from "@/components/site/facts-rail";
import { ProofStats } from "@/components/site/proof-stats";
import { MarketOpportunity } from "@/components/site/market-opportunity";
import { JourneySplit } from "@/components/site/journey-split";
import { Sectors } from "@/components/site/sectors";
import { ProgrammePreview } from "@/components/site/programme-preview";
import { ExhibitorsPreview } from "@/components/site/exhibitors-preview";
import { News } from "@/components/site/news";
import { FinalCTA } from "@/components/site/final-cta";
import { PartnerRail } from "@/components/site/partner-rail";

export default function Home() {
  return (
    <>
      <Hero />
      <ValueTicker />
      <FactsRail />
      <ProofStats />
      <MarketOpportunity />
      <JourneySplit />
      <Sectors />
      <ProgrammePreview />
      <ExhibitorsPreview />
      <News />
      <FinalCTA />
      <PartnerRail />
    </>
  );
}
