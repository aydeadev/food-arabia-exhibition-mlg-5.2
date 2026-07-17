import { ArrowUpRight, Star, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { FinalCTA } from "@/components/site/final-cta";
import { Reveal } from "@/components/site/reveal";
import { CTAButton } from "@/components/site/cta-button";
import { sectors } from "@/lib/content";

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

const featuredCategories = [
  {
    name: "Dates",
    description:
      "A flagship regional category — Deglet Nour and Ghars varieties from Algerian, Tunisian, and Saudi producers, with industrial date paste and date syrup for food manufacturers.",
    badge: "Regional speciality",
  },
  {
    name: "Olive Oil",
    description:
      "Premium extra-virgin and PDO-certified oils from Morocco, Tunisia, and Algeria. Cold-extraction expertise and private-label capability for retail and food service.",
    badge: "PDO & organic",
  },
  {
    name: "Halal Certification",
    description:
      "Multi-market halal compliance services and certified product ranges — covering GCC, Indonesian, and OIC standards, plus advisory on cross-border certification.",
    badge: "Market access critical",
  },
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
          <Reveal>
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
          </Reveal>
        </div>
      </section>

      {/* Full Sector Taxonomy — editorial layout */}
      <section className="py-20 md:py-28 bg-background">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="max-w-3xl mb-12">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Full Sector Taxonomy
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance">
                Eight zones, thirty-two subcategories
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                The exhibition floor is organised into eight sector zones, each
                grouping related subcategories. Below is the complete taxonomy
                with descriptions and the categories you will find in each zone.
              </p>
            </div>
          </Reveal>

          <div className="space-y-12 md:space-y-16">
            {sectors.map((sector, i) => (
              <Reveal key={sector.id} delay={i * 0.05}>
                <article className="grid lg:grid-cols-12 gap-6 lg:gap-10 pb-12 md:pb-16 border-b border-border last:border-b-0">
                  <div className="lg:col-span-4">
                    <div className="flex items-baseline gap-3 mb-3">
                      <span className="font-display text-4xl md:text-5xl font-bold text-brand/15 tabular-nums leading-none">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                        Zone {i + 1} / 8
                      </span>
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-ink leading-tight">
                      {sector.name}
                    </h3>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-base text-muted-foreground leading-relaxed mb-6">
                      {sector.description}
                    </p>
                    <button
                      className="group inline-flex items-center gap-2 border border-ink/20 px-4 py-2 text-xs font-semibold text-ink hover:border-brand hover:text-brand transition-colors"
                    >
                      Explore this zone
                      <span className="relative inline-flex h-4 w-4 items-center justify-center">
                        <ArrowUpRight className="h-3.5 w-3.5 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </button>
                  </div>
                  <div className="lg:col-span-3">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-3">
                      Subcategories
                    </div>
                    <ul className="space-y-2">
                      {sector.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm text-ink/80"
                        >
                          <span className="h-1 w-1 bg-brand flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Featured Categories
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance">
                Three categories with strategic regional weight
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                Within the eight zones, three categories carry particular regional
                and commercial weight — reflecting MENA's export strengths and
                market-access priorities.
              </p>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {featuredCategories.map((cat, i) => (
              <Reveal key={cat.name} delay={i * 0.1}>
                <div className="group h-full flex flex-col bg-ink text-white p-6 md:p-7 hover:bg-ink/95 transition-colors">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex h-11 w-11 items-center justify-center bg-brand text-white">
                      <Star className="h-5 w-5 fill-white" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 border border-white/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/70">
                      <Sparkles className="h-3 w-3 text-brand" />
                      {cat.badge}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-white text-xl mb-3">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {cat.description}
                  </p>
                  <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
                      Featured 0{i + 1} / 03
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-white/40 group-hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — sector-specific actions */}
      <section className="py-20 md:py-28 bg-ink text-white">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 mb-3">
                  <span className="h-px w-8 bg-brand" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                    Find Your Sector
                  </span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white leading-[1.1] text-balance">
                  Browse the directory or take a stand in your zone
                </h2>
                <p className="mt-4 text-base text-white/70 leading-relaxed max-w-xl">
                  Use the exhibitor directory to find suppliers and partners by
                  sector — or secure your stand in the zone that matches your
                  product category and target audience.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-col sm:flex-row gap-3 lg:justify-end">
                <CTAButton
                  modal="contact"
                  label="Browse Exhibitor Directory"
                  className="group inline-flex items-center gap-2 bg-white px-6 py-3 text-sm font-semibold text-ink hover:bg-brand hover:text-white transition-colors"
                />
                <CTAButton
                  modal="exhibitor"
                  label="Exhibit in Your Sector"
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
