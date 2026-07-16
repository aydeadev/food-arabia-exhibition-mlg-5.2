import { PageHeader } from "@/components/site/page-header";
import { Sectors } from "@/components/site/sectors";
import { FinalCTA } from "@/components/site/final-cta";

export const metadata = {
  title: "Sectors — Food Arabia Exhibition",
  description:
    "Eight grouped categories covering the complete food value chain — from food products and beverages to ingredients, processing, packaging, and cold chain.",
};

const stats = [
  { value: "8", label: "Sector Zones" },
  { value: "500+", label: "Expected Exhibitors" },
  { value: "30+", label: "Countries Represented" },
];

export default function SectorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Industry Sectors"
        title="The complete food value chain"
        description="Eight grouped categories spanning food products, beverages, ingredients, processing, packaging, and cold chain — covering every segment of the industry."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Sectors" }]}
      />

      {/* Stats strip — dark bg */}
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-frame container-px">
          <div className="grid grid-cols-3 divide-x divide-white/10">
            {stats.map((stat, i) => (
              <div key={i} className="p-6 md:p-8 text-center">
                <div className="font-display text-3xl md:text-4xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm text-white/60 mt-1.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Sectors />
      <FinalCTA />
    </>
  );
}
