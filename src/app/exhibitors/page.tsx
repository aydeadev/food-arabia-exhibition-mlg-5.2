import { MapPin, Building2, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { ExhibitorsPreview } from "@/components/site/exhibitors-preview";
import { FinalCTA } from "@/components/site/final-cta";
import { Reveal } from "@/components/site/reveal";
import { participatingCountries, sectors } from "@/lib/content";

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
        description="Search and filter exhibitors by sector or country. The full directory will populate as exhibitors are confirmed — explore the categories below to find suppliers, manufacturers, and brands."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Exhibitors" }]}
      />

      {/* Intro description */}
      <section className="py-14 md:py-16 bg-background border-b border-border">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 mb-3">
                  <span className="h-px w-8 bg-brand" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                    About the Directory
                  </span>
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-ink leading-[1.15] text-balance mb-4">
                  The full directory will grow as exhibitors are confirmed.
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Food Arabia is in active exhibitor recruitment. Use the country
                  and sector filters below to understand the targeted mix of
                  participants — then open the live directory to see confirmed
                  exhibitor profiles, country pavilions, and stand locations as
                  they are added.
                </p>
              </div>
              <div className="lg:col-span-5 grid grid-cols-3 gap-4">
                <div className="border-l-2 border-brand pl-4">
                  <div className="font-display text-3xl font-bold text-ink">500+</div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mt-1">
                    Targeted Exhibitors
                  </div>
                </div>
                <div className="border-l-2 border-brand pl-4">
                  <div className="font-display text-3xl font-bold text-ink">30+</div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mt-1">
                    Countries
                  </div>
                </div>
                <div className="border-l-2 border-brand pl-4">
                  <div className="font-display text-3xl font-bold text-ink">8</div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mt-1">
                    Sector Zones
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Country filter */}
      <section className="py-12 md:py-14 bg-secondary/50 border-b border-border">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="flex items-center gap-2 mb-2">
              <span className="h-px w-8 bg-brand" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                Filter by Country
              </span>
            </div>
            <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink leading-tight mb-4">
              Targeted participating countries
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-2xl">
              Regional and international markets we are recruiting exhibitors and
              buyers from. Click a country tag to filter the directory.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-2">
              {participatingCountries.map((country, i) => (
                <button
                  key={country}
                  className="group inline-flex items-center gap-1.5 border border-border bg-card px-3 py-1.5 text-xs font-medium text-ink/80 hover:border-brand hover:text-brand transition-colors"
                  style={{ animationDelay: `${i * 20}ms` }}
                >
                  <MapPin className="h-3 w-3 text-brand/70" />
                  {country}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sector filter */}
      <section className="py-12 md:py-14 bg-background border-b border-border">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="flex items-center gap-2 mb-2">
              <span className="h-px w-8 bg-brand" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                Filter by Sector
              </span>
            </div>
            <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink leading-tight mb-4">
              Eight sector zones on the show floor
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-2xl">
              Filter the directory by sector zone. Each zone groups related
              categories — from finished food and beverage products to
              ingredients, processing machinery, and packaging.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {sectors.map((sector, i) => (
                <button
                  key={sector.id}
                  className="group flex items-start gap-3 border border-border bg-card p-4 hover:border-brand/40 transition-colors text-left"
                >
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white transition-colors">
                    <Building2 className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-display text-xs font-bold text-brand/70 tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display font-bold text-ink text-sm group-hover:text-brand transition-colors leading-tight">
                        {sector.name}
                      </span>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2">
                      {sector.description}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-brand transition-colors flex-shrink-0 mt-1" />
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <ExhibitorsPreview />
      <FinalCTA />
    </>
  );
}
