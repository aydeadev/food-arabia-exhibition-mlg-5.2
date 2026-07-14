import { PageHeader } from "@/components/site/page-header";
import { ExhibitorsPreview } from "@/components/site/exhibitors-preview";
import { FinalCTA } from "@/components/site/final-cta";

export const metadata = {
  title: "Exhibitors — Food Arabia Exhibition",
  description:
    "Explore participating companies at Food Arabia 2026. Search and filter by sector or country to find suppliers, manufacturers, and brands.",
};

export default function ExhibitorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Exhibitor Directory"
        title="Explore participating companies"
        description="Search and filter exhibitors by sector or country. The full directory will populate as exhibitors are confirmed."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Exhibitors" }]}
      />
      <ExhibitorsPreview />
      <FinalCTA />
    </>
  );
}
