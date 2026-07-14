import { PageHeader } from "@/components/site/page-header";
import { Sectors } from "@/components/site/sectors";
import { FinalCTA } from "@/components/site/final-cta";

export const metadata = {
  title: "Sectors — Food Arabia Exhibition",
  description:
    "Eight grouped categories covering the complete food value chain — from food products and beverages to ingredients, processing, packaging, and cold chain.",
};

export default function SectorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Industry Sectors"
        title="The complete food value chain"
        description="Eight grouped categories spanning food products, beverages, ingredients, processing, packaging, and cold chain — covering every segment of the industry."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Sectors" }]}
      />
      <Sectors />
      <FinalCTA />
    </>
  );
}
