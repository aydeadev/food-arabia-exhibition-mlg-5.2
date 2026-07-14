import { Hero } from "@/components/site/hero";
import { AboutStrip } from "@/components/site/about-strip";
import { ProofStats } from "@/components/site/proof-stats";
import { MarketOpportunity } from "@/components/site/market-opportunity";
import { CountriesSection } from "@/components/site/countries-section";
import { Sectors } from "@/components/site/sectors";
import { JourneySplit } from "@/components/site/journey-split";
import { ProgrammePreview, BrochureBanner } from "@/components/site/programme-preview";
import { News } from "@/components/site/news";
import { FinalCTA } from "@/components/site/final-cta";
import { QuotesSection } from "@/components/site/quotes-section";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutStrip />
      <ProofStats />
      <MarketOpportunity />
      <CountriesSection />
      <Sectors />
      <JourneySplit />
      <ProgrammePreview />
      <BrochureBanner />
      <News />
      <FinalCTA />
      <QuotesSection />
    </>
  );
}
