import {
  MapPin,
  Building2,
  ArrowUpRight,
  Search,
  Star,
  Tag,
} from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { FinalCTA } from "@/components/site/final-cta";
import { Reveal } from "@/components/site/reveal";
import { CTAButton } from "@/components/site/cta-button";
import { participatingCountries, sectors, sampleExhibitors } from "@/lib/content";

const countryFlags: Record<string, string> = {
  Algeria: "🇩🇿",
  Morocco: "🇲🇦",
  Tunisia: "🇹🇳",
  Egypt: "🇪🇬",
  "United Arab Emirates": "🇦🇪",
  "Saudi Arabia": "🇸🇦",
  Turkey: "🇹🇷",
  France: "🇫🇷",
  Italy: "🇮🇹",
  Spain: "🇪🇸",
  Brazil: "🇧🇷",
  India: "🇮🇳",
  China: "🇨🇳",
  Netherlands: "🇳🇱",
  Germany: "🇩🇪",
};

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

      {/* Exhibitor directory — search + sample cards */}
      <section className="py-20 md:py-28 bg-background">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="max-w-2xl mb-8">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Exhibitor Directory
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance">
                Sample of confirmed and targeted exhibitors
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                A preview of the kinds of companies you will meet on the show
                floor — from regional food producers and ingredient suppliers to
                international machinery and packaging manufacturers.
              </p>
            </div>
          </Reveal>

          {/* Search bar — visual only */}
          <Reveal delay={0.1}>
            <div className="border border-border bg-card p-4 md:p-5 mb-4">
              <div className="flex flex-col md:flex-row md:items-center gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    disabled
                    placeholder="Search by company name, country, or sector…"
                    className="w-full border border-border bg-background pl-10 pr-4 py-2.5 text-sm text-ink placeholder:text-muted-foreground focus:outline-none focus:border-brand cursor-not-allowed opacity-70"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled
                    className="inline-flex items-center gap-2 bg-ink px-5 py-2.5 text-sm font-semibold text-white opacity-60 cursor-not-allowed"
                  >
                    Search
                  </button>
                </div>
              </div>
              <p className="mt-3 text-xs text-muted-foreground flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 bg-brand inline-block" />
                Full directory with live search and filters coming soon. The
                cards below are illustrative examples of the exhibitor mix.
              </p>
            </div>
          </Reveal>

          {/* Sample exhibitor cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mt-8">
            {sampleExhibitors.map((ex, i) => (
              <Reveal key={ex.id} delay={(i % 3) * 0.08}>
                <div className="group h-full flex flex-col border border-border bg-card hover:border-brand/40 transition-colors">
                  {/* Card header — country + featured badge */}
                  <div className="flex items-center justify-between p-5 border-b border-border">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl leading-none" aria-hidden="true">
                        {countryFlags[ex.country] ?? "🏳️"}
                      </span>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                          Country
                        </span>
                        <span className="text-xs font-medium text-ink">
                          {ex.country}
                        </span>
                      </div>
                    </div>
                    {ex.featured && (
                      <span className="inline-flex items-center gap-1 border border-brand/30 bg-brand/5 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                        <Star className="h-2.5 w-2.5 fill-brand" />
                        Featured
                      </span>
                    )}
                  </div>
                  {/* Card body — company + sector + stand */}
                  <div className="flex-1 p-5">
                    <h3 className="font-display font-bold text-ink text-lg leading-tight mb-3 group-hover:text-brand transition-colors">
                      {ex.name}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {ex.description}
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-ink/80">
                        <Tag className="h-3.5 w-3.5 text-brand/70 flex-shrink-0" />
                        <span className="font-medium">{ex.sector}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-ink/80">
                        <MapPin className="h-3.5 w-3.5 text-brand/70 flex-shrink-0" />
                        <span>
                          Stand <span className="font-medium">{ex.stand}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  {/* Card footer — view profile link */}
                  <div className="p-5 pt-0">
                    <button
                      type="button"
                      disabled
                      className="group/link inline-flex items-center gap-2 text-xs font-semibold text-ink/70 hover:text-brand transition-colors disabled:cursor-not-allowed"
                    >
                      View Profile
                      <span className="relative inline-flex h-4 w-4 items-center justify-center">
                        <ArrowUpRight className="h-3.5 w-3.5 absolute transition-all duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </span>
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <p className="mt-6 text-xs text-muted-foreground italic">
              Illustrative exhibitor profiles. The full directory will populate
              here as exhibitors are confirmed.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Become an Exhibitor CTA */}
      <section className="py-20 md:py-28 bg-ink text-white">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 mb-3">
                  <span className="h-px w-8 bg-brand" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                    Become an Exhibitor
                  </span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white leading-[1.1] text-balance">
                  Join the exhibitor mix at Food Arabia 2026
                </h2>
                <p className="mt-4 text-base text-white/70 leading-relaxed max-w-xl">
                  Put your products in front of qualified trade buyers,
                  distributors, and procurement teams from across MENA. Choose
                  your sector zone, stand type, and pavilion — then book early
                  for preferred hall locations.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-col sm:flex-row gap-3 lg:justify-end">
                <CTAButton
                  modal="exhibitor"
                  label="Book a Stand"
                  className="group inline-flex items-center gap-2 bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
                />
                <CTAButton
                  modal="brochure"
                  label="Get the Brochure"
                  className="group inline-flex items-center gap-2 border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:border-brand hover:text-brand transition-colors"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
