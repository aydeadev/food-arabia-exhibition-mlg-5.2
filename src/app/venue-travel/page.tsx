import { PageHeader } from "@/components/site/page-header";
import { VenueTravel } from "@/components/site/venue-travel";
import { FinalCTA } from "@/components/site/final-cta";

export const metadata = {
  title: "Venue & Travel — Food Arabia Exhibition",
  description:
    "Plan your visit to Algiers. Venue details, directions, accommodation, visa information, and local transport for Food Arabia 2026.",
};

export default function VenueTravelPage() {
  return (
    <>
      <PageHeader
        eyebrow="Venue & Travel"
        title="Plan your visit to Algiers"
        description="Palais des Expositions is Algiers' main exhibition venue, located within easy reach of the international airport and the city's principal hotels."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Venue & Travel" }]}
      />
      <VenueTravel />
      <FinalCTA />
    </>
  );
}
