import { SiteHeader } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { ValueTicker } from "@/components/site/value-ticker";
import { FactsRail } from "@/components/site/facts-rail";
import { ProofStats } from "@/components/site/proof-stats";
import { MarketOpportunity } from "@/components/site/market-opportunity";
import { JourneySplit } from "@/components/site/journey-split";
import { Sectors } from "@/components/site/sectors";
import { Experiences } from "@/components/site/experiences";
import { ProgrammePreview } from "@/components/site/programme-preview";
import { ExhibitorsPreview } from "@/components/site/exhibitors-preview";
import { EventFilm } from "@/components/site/event-film";
import { GalleryPreview } from "@/components/site/gallery-preview";
import { Speakers } from "@/components/site/speakers";
import { VenueTravel } from "@/components/site/venue-travel";
import { News } from "@/components/site/news";
import { NewsletterSection } from "@/components/site/newsletter-section";
import { About } from "@/components/site/about";
import { Faq } from "@/components/site/faq";
import { FinalCTA } from "@/components/site/final-cta";
import { PartnerRail } from "@/components/site/partner-rail";
import { SiteFooter } from "@/components/site/footer";
import { Modals } from "@/components/site/modals";
import { UIProvider } from "@/components/site/ui-provider";
import { ScrollUtilities } from "@/components/site/scroll-utilities";
import { ShareButton } from "@/components/site/share-button";

export default function Home() {
  return (
    <UIProvider>
      <div className="min-h-screen flex flex-col bg-background">
        <ScrollUtilities />
        <ShareButton />
        <SiteHeader />
        <main className="flex-1">
          <Hero />
          <ValueTicker />
          <FactsRail />
          <ProofStats />
          <MarketOpportunity />
          <JourneySplit />
          <Sectors />
          <Experiences />
          <ProgrammePreview />
          <ExhibitorsPreview />
          <EventFilm />
          <GalleryPreview />
          <Speakers />
          <VenueTravel />
          <News />
          <NewsletterSection />
          <About />
          <Faq />
          <FinalCTA />
          <PartnerRail />
        </main>
        <SiteFooter />
        <Modals />
      </div>
    </UIProvider>
  );
}
