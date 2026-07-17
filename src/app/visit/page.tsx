import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
  Users,
  Globe2,
  Briefcase,
  ShoppingBag,
  Building2,
  Hotel,
  ChefHat,
  UtensilsCrossed,
  Landmark,
  TrendingUp,
  Factory,
  ClipboardList,
  Plane,
  Navigation,
} from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Faq } from "@/components/site/faq";
import { FinalCTA } from "@/components/site/final-cta";
import { Reveal } from "@/components/site/reveal";
import { visitorBenefits, siteConfig, sectors } from "@/lib/content";
import { CTAButton } from "@/components/site/cta-button";

export const metadata = {
  title: "Visit — Food Arabia Exhibition",
  description:
    "Gain direct access to thousands of products, hundreds of international exhibitors, and the latest innovations shaping the global food and beverage industry.",
};

const visitorProfiles = [
  {
    icon: Globe2,
    title: "Importers",
    description:
      "Sourcing teams and importers looking for international brands and private-label partners across every food category.",
  },
  {
    icon: TrendingUp,
    title: "Exporters",
    description:
      "Manufacturers seeking to expand into MENA markets through distributor relationships and direct buyer contacts.",
  },
  {
    icon: Briefcase,
    title: "Wholesalers",
    description:
      "Wholesale distributors comparing suppliers and negotiating volume contracts across the regional food chain.",
  },
  {
    icon: ShoppingBag,
    title: "Retail Chains",
    description:
      "Buying directors from regional supermarket and convenience chains scouting new product lines and shelf-ready formats.",
  },
  {
    icon: Building2,
    title: "Supermarkets",
    description:
      "Category managers sourcing private-label partners, packaging innovations, and seasonal ranges for retail shelves.",
  },
  {
    icon: Hotel,
    title: "Hotels",
    description:
      "Hospitality procurement leads comparing suppliers for food, beverage, and bespoke ingredients across property portfolios.",
  },
  {
    icon: ChefHat,
    title: "Restaurants",
    description:
      "Restaurant groups and independent chefs sourcing specialty products, premium ingredients, and equipment.",
  },
  {
    icon: UtensilsCrossed,
    title: "Catering",
    description:
      "Contract caterers and HORECA suppliers evaluating halal, frozen, and ready-to-serve product ranges at scale.",
  },
  {
    icon: Landmark,
    title: "Government",
    description:
      "Trade ministries, food safety authorities, and investment promotion agencies scouting policy and trade partners.",
  },
  {
    icon: TrendingUp,
    title: "Investors",
    description:
      "Venture and private capital scouting food-tech, packaging, and supply-chain opportunities across MENA.",
  },
  {
    icon: Factory,
    title: "Manufacturers",
    description:
      "Food and beverage producers comparing processing machinery, ingredients, packaging, and contract partners.",
  },
  {
    icon: ClipboardList,
    title: "Procurement",
    description:
      "Corporate procurement leads benchmarking suppliers across ingredients, packaging, and cold-chain logistics.",
  },
];

const planSteps = [
  {
    title: "Register",
    text: "Complete your free trade-visitor registration and receive your entry ticket with QR code. Registration is verified against trade-professional criteria.",
  },
  {
    title: "Explore exhibitors",
    text: "Browse the exhibitor directory by sector and country. Save stands to your shortlist and identify the products and partners most relevant to your business.",
  },
  {
    title: "Build your programme",
    text: "Select conference sessions, technical workshops, and B2B matchmaking meetings that fit your sourcing and learning objectives for the three days.",
  },
  {
    title: "Plan your travel",
    text: "Book accommodation early in Hydra, El Mouradia, or the central business district. Request a visa invitation letter if required for your nationality.",
  },
  {
    title: "Attend the event",
    text: "Arrive from 10:00 daily at Palais des Expositions, Algiers. Bring your QR ticket and photo ID. Last entry is at 17:00 each day.",
  },
];

export default function VisitPage() {
  return (
    <>
      <PageHeader
        eyebrow="For Trade Visitors"
        title="Visit Food Arabia"
        description="Gain direct access to thousands of products, hundreds of international exhibitors, and the latest innovations shaping the global food and beverage industry."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Visit" }]}
      >
        <CTAButton
          modal="visitor"
          label="Register to Visit"
          className="group inline-flex items-center gap-2 bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
        />
      </PageHeader>

      {/* Why Visit — image left, numbered benefits right */}
      <section className="py-20 md:py-28 bg-background">
        <div className="mx-auto max-w-frame container-px">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <Reveal className="relative aspect-[4/5] overflow-hidden bg-ink order-1">
              <Image
                src="/images/hero-exhibition.png"
                alt="Visitors exploring the Food Arabia exhibition floor"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </Reveal>
            <div className="order-2">
              <Reveal>
                <div className="flex items-center gap-2 mb-3">
                  <span className="h-px w-8 bg-brand" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                    Why Visit
                  </span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance mb-8">
                  Five reasons to attend Food Arabia
                </h2>
              </Reveal>
              <ol className="space-y-6">
                {visitorBenefits.map((benefit, i) => (
                  <Reveal as="li" key={i} delay={0.1 + i * 0.05} className="flex gap-4 list-none">
                    <span className="flex-shrink-0 flex h-9 w-9 items-center justify-center bg-ink text-white font-display text-sm font-bold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-base text-ink/80 leading-relaxed pt-1.5">
                      {benefit}
                    </p>
                  </Reveal>
                ))}
              </ol>
              <Reveal delay={0.4}>
                <div className="mt-10">
                  <CTAButton
                    modal="visitor"
                    label="Register to Visit"
                    className="group inline-flex items-center gap-2 bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Who You Will Meet — 12 visitor profile cards */}
      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Who You Will Meet
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance">
                A qualified trade audience, all in one place
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                Food Arabia is built for trade and industry professionals.
                Twelve buyer categories typically attend — bringing decision-makers
                from across the food value chain under one roof for three days.
              </p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {visitorProfiles.map((profile, i) => (
              <Reveal key={profile.title} delay={(i % 4) * 0.05}>
                <div className="group h-full border border-border bg-card p-6 hover:border-brand/40 transition-colors">
                  <div className="flex h-11 w-11 items-center justify-center bg-brand/10 text-brand mb-5 group-hover:bg-brand group-hover:text-white transition-colors">
                    <profile.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display font-bold text-ink text-lg mb-2">
                    {profile.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {profile.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What You Can Source — clean clickable list of sectors */}
      <section className="py-20 md:py-28 bg-background">
        <div className="mx-auto max-w-frame container-px">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  What You Can Source
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance mb-5">
                Eight zones. Thousands of products.
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed mb-8">
                The exhibition floor is organised into eight sector zones,
                covering the complete food value chain from finished products
                to ingredients, processing machinery, packaging, and cold chain.
                Explore each sector for the exhibitors and categories you can source.
              </p>
              <Link
                href="/sectors"
                className="group inline-flex items-center gap-2 bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand transition-colors"
              >
                Browse all sectors
                <span className="relative inline-flex h-5 w-5 items-center justify-center">
                  <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </Reveal>
            <div className="lg:col-span-7">
              <ul className="divide-y divide-border border-y border-border">
                {sectors.map((sector, i) => (
                  <Reveal as="li" key={sector.id} delay={i * 0.05}>
                    <Link
                      href="/sectors"
                      className="group flex items-center justify-between gap-4 py-5 hover:px-3 transition-all duration-300"
                    >
                      <div className="flex items-center gap-5 min-w-0">
                        <span className="flex-shrink-0 font-display text-sm font-bold text-brand/70 tabular-nums">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display font-bold text-ink text-lg group-hover:text-brand transition-colors">
                            {sector.name}
                          </h3>
                          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-1">
                            {sector.description}
                          </p>
                        </div>
                      </div>
                      <span className="relative inline-flex h-5 w-5 items-center justify-center flex-shrink-0">
                        <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-muted-foreground group-hover:text-brand" />
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Plan Your Visit — numbered timeline */}
      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Plan Your Visit
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance">
                Five steps to make the most of Food Arabia
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                A simple, practical path from registering to walking the floor.
                Follow these five steps to ensure your visit is productive.
              </p>
            </div>
          </Reveal>
          <ol className="relative border-l border-border ml-3">
            {planSteps.map((step, i) => (
              <Reveal as="li" key={i} delay={i * 0.08} className="pl-8 pb-10 last:pb-0 relative list-none">
                <span className="absolute -left-[18px] top-0 flex h-9 w-9 items-center justify-center bg-brand text-white font-display text-sm font-bold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display font-bold text-ink text-lg mb-2 mt-0.5">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
                  {step.text}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Event info strip — dark bg */}
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
              <div className="p-6 md:p-8 flex items-start gap-4">
                <Calendar className="h-6 w-6 text-brand flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50 mb-1">
                    Date
                  </div>
                  <div className="font-display text-lg font-semibold text-white">
                    {siteConfig.eventDate}
                  </div>
                </div>
              </div>
              <div className="p-6 md:p-8 flex items-start gap-4">
                <MapPin className="h-6 w-6 text-brand flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50 mb-1">
                    Venue
                  </div>
                  <div className="font-display text-lg font-semibold text-white">
                    {siteConfig.venue}
                  </div>
                  <div className="text-sm text-white/60 mt-0.5">
                    {siteConfig.city}
                  </div>
                </div>
              </div>
              <div className="p-6 md:p-8 flex items-start gap-4">
                <Clock className="h-6 w-6 text-brand flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50 mb-1">
                    Opening Hours
                  </div>
                  <div className="font-display text-lg font-semibold text-white">
                    {siteConfig.openingHours}
                  </div>
                  <div className="text-sm text-white/60 mt-0.5">
                    Last entry 17:00
                  </div>
                </div>
              </div>
              <div className="p-6 md:p-8 flex items-start gap-4">
                <Users className="h-6 w-6 text-brand flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50 mb-1">
                    Access
                  </div>
                  <div className="font-display text-lg font-semibold text-white">
                    Trade only
                  </div>
                  <div className="text-sm text-white/60 mt-0.5">
                    {siteConfig.accessType}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Venue & Travel preview */}
      <section className="py-20 md:py-28 bg-background">
        <div className="mx-auto max-w-frame container-px">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Venue &amp; Travel
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance mb-5">
                Plan your journey to Algiers
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed mb-8">
                Food Arabia is held at Palais des Expositions in Algiers —
                Algeria&apos;s largest exhibition venue, with direct international
                access via Houari Boumediene Airport. Find everything you need
                to plan travel, accommodation, and on-site arrival on the
                dedicated venue &amp; travel page.
              </p>
              <Link
                href="/venue-travel"
                className="group inline-flex items-center gap-2 bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-brand transition-colors"
              >
                Plan Your Journey
                <span className="relative inline-flex h-5 w-5 items-center justify-center">
                  <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="border border-border bg-card p-6 md:p-8">
                {/* Venue identity */}
                <div className="flex items-start gap-4 pb-6 border-b border-border">
                  <div className="flex h-12 w-12 items-center justify-center bg-brand/10 text-brand flex-shrink-0">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-1">
                      Venue
                    </div>
                    <h3 className="font-display font-bold text-ink text-lg leading-tight">
                      {siteConfig.venue}
                    </h3>
                    <div className="text-sm text-muted-foreground mt-0.5">
                      {siteConfig.city}
                    </div>
                  </div>
                </div>
                {/* 3 key facts */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
                  <div className="border-l-2 border-brand pl-4">
                    <div className="flex items-center gap-1.5 text-brand mb-1.5">
                      <Plane className="h-4 w-4" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                        Nearest Airport
                      </span>
                    </div>
                    <div className="text-sm font-medium text-ink">
                      Houari Boumediene (ALG)
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      ~18 km from venue
                    </div>
                  </div>
                  <div className="border-l-2 border-brand pl-4">
                    <div className="flex items-center gap-1.5 text-brand mb-1.5">
                      <Navigation className="h-4 w-4" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                        Transfer Time
                      </span>
                    </div>
                    <div className="text-sm font-medium text-ink">
                      ~25 minutes
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      Taxi or pre-booked transfer
                    </div>
                  </div>
                  <div className="border-l-2 border-brand pl-4">
                    <div className="flex items-center gap-1.5 text-brand mb-1.5">
                      <Hotel className="h-4 w-4" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                        Partner Hotels
                      </span>
                    </div>
                    <div className="text-sm font-medium text-ink">
                      Hydra &amp; El Mouradia
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      Negotiated event rates
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Faq />
      <FinalCTA />
    </>
  );
}
