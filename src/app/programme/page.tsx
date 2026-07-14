import { PageHeader } from "@/components/site/page-header";
import { ProgrammePreview } from "@/components/site/programme-preview";
import { Speakers } from "@/components/site/speakers";
import { EventFilm } from "@/components/site/event-film";
import { FinalCTA } from "@/components/site/final-cta";

export const metadata = {
  title: "Programme — Food Arabia Exhibition",
  description:
    "Ten conference themes, 40+ sessions, and industry leaders across food safety, halal, AI, and sustainable agriculture. View the full Food Arabia 2026 programme.",
};

export default function ProgrammePage() {
  return (
    <>
      <PageHeader
        eyebrow="Conference Programme"
        title="Three days of industry insight"
        description="Bringing together international experts, industry leaders, policymakers, researchers, and innovators to discuss the latest developments affecting the food and beverage sector."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Programme" }]}
      />
      <ProgrammePreview />
      <Speakers />
      <EventFilm />
      <FinalCTA />
    </>
  );
}
