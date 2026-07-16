import { MapPin } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { ExhibitorsPreview } from "@/components/site/exhibitors-preview";
import { FinalCTA } from "@/components/site/final-cta";
import { participatingCountries } from "@/lib/content";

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

      {/* Countries strip — tags */}
      <section className="py-14 md:py-16 bg-background border-b border-border">
        <div className="mx-auto max-w-frame container-px">
          <div className="flex items-center gap-2 mb-5">
            <span className="h-px w-8 bg-brand" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              Targeted Participating Countries
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {participatingCountries.map((country) => (
              <span
                key={country}
                className="inline-flex items-center gap-1.5 border border-border bg-card px-3 py-1.5 text-xs font-medium text-ink/80 hover:border-brand/50 hover:text-brand transition-colors"
              >
                <MapPin className="h-3 w-3 text-brand/70" />
                {country}
              </span>
            ))}
          </div>
        </div>
      </section>

      <ExhibitorsPreview />
      <FinalCTA />
    </>
  );
}
