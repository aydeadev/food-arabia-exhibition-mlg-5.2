import Image from "next/image";
import {
  Plane,
  Hotel,
  FileText,
  Navigation,
  Car,
  MapPin,
  Clock,
  Calendar,
  Building2,
  Globe2,
  ArrowUpRight,
} from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { FinalCTA } from "@/components/site/final-cta";
import { Reveal } from "@/components/site/reveal";
import { CTAButton } from "@/components/site/cta-button";
import { venueContent, siteConfig } from "@/lib/content";

export const metadata = {
  title: "Venue & Travel — Food Arabia Exhibition",
  description:
    "Plan your visit to Algiers. Venue details, directions, accommodation, visa information, and local transport for Food Arabia 2026.",
};

const keyFacts = [
  { icon: Building2, label: "Venue", value: "Palais des Expositions" },
  { icon: MapPin, label: "City", value: "Algiers, Algeria" },
  { icon: Plane, label: "Nearest airport", value: "Houari Boumediene Airport (ALG)" },
  { icon: Navigation, label: "Distance to airport", value: "Approx. 18 km" },
  { icon: Clock, label: "Opening hours", value: siteConfig.openingHours },
  { icon: Calendar, label: "Access", value: siteConfig.accessType },
];

const travelByAir = {
  title: "Travel by air",
  body: "Houari Boumediene International Airport (ALG) is Algiers' main international gateway, with direct flights from major European, MENA, and Asian cities. The airport is approximately 18 km from Palais des Expositions — a 25-minute taxi or pre-booked transfer journey outside peak hours.",
  points: [
    "Direct flights from Paris, London, Frankfurt, Istanbul, Dubai, Cairo, and Casablanca",
    "Taxis available 24/7 from the official airport rank",
    "Pre-booked transfer services recommended during peak arrival days",
    "Allow 60–90 minutes for airport arrival and check-in on departure",
  ],
};

const accommodation = {
  title: "Accommodation",
  body: "Partnered hotels will be announced closer to the event, with negotiated rates for confirmed attendees. Recommended districts include Hydra, El Mouradia, and the central business district — all within easy reach of the venue and the airport.",
  points: [
    "Hydra — quiet residential area with international-standard hotels",
    "El Mouradia — diplomatic district, close to government offices",
    "Central business district — close to dining, retail, and the waterfront",
    "Book early — Algiers hotel capacity is limited during major events",
  ],
};

const visaInfo = {
  title: "Visa information",
  body: "The organising team can provide invitation letters for confirmed registrants to support visa applications. Visa support does not guarantee issuance — please check requirements with your local Algerian consulate well in advance of the event.",
  points: [
    "Invitation letters issued to confirmed visitors and exhibitors only",
    "Apply at your local Algerian consulate 6–8 weeks before travel",
    "Provide passport details and proof of trade-professional status",
    "Exhibitors can request additional letters for stand staff",
  ],
};

const localTransport = [
  {
    icon: Car,
    title: "Taxis & rideshare",
    body: "Official taxis are available at the venue entrance. Rideshare services operate in Algiers — confirm your destination in French or Arabic, or show the venue address.",
  },
  {
    icon: Navigation,
    title: "Driving & parking",
    body: "On-site parking is available at Palais des Expositions. Arrive early on peak days — parking fills up by 11:00. Use the venue's main entrance off the arterial route.",
  },
  {
    icon: Building2,
    title: "Public transport",
    body: "Metro and bus services connect the venue to central Algiers. The closest metro station is a short taxi ride from the entrance — allow extra time during peak hours.",
  },
];

export default function VenueTravelPage() {
  return (
    <>
      <PageHeader
        eyebrow="Venue & Travel"
        title="Plan your visit to Algiers"
        description="Palais des Expositions is Algiers' main exhibition venue, located within easy reach of the international airport and the city's principal hotels."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Venue & Travel" }]}
      >
        <CTAButton
          modal="visitor"
          label="Register to Visit"
          className="group inline-flex items-center gap-2 bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
        />
      </PageHeader>

      {/* Venue overview with image */}
      <section className="py-20 md:py-28 bg-background">
        <div className="mx-auto max-w-frame container-px">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <Reveal className="relative aspect-[4/3] overflow-hidden bg-ink">
              <Image
                src="/images/venue.png"
                alt={siteConfig.venue}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/85 to-transparent p-6">
                <div className="flex items-center gap-2 text-white/80 text-xs mb-1">
                  <MapPin className="h-3.5 w-3.5" />
                  <span className="uppercase tracking-[0.16em] font-semibold">
                    Venue
                  </span>
                </div>
                <div className="font-display text-xl font-bold text-white">
                  {siteConfig.venue}
                </div>
              </div>
            </Reveal>
            <div>
              <Reveal>
                <div className="flex items-center gap-2 mb-3">
                  <span className="h-px w-8 bg-brand" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                    {venueContent.eyebrow}
                  </span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance mb-5">
                  {venueContent.title}
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  {venueContent.body}
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-8 grid grid-cols-2 gap-3">
                  {keyFacts.map((fact, i) => (
                    <div
                      key={i}
                      className="border border-border bg-card p-4"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <fact.icon className="h-3.5 w-3.5 text-brand" />
                        <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                          {fact.label}
                        </div>
                      </div>
                      <div className="text-sm font-medium text-ink leading-snug">
                        {fact.value}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://www.openstreetmap.org/?mlat=36.7762&mlon=3.0589#map=14/36.7762/3.0589"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand transition-colors"
                  >
                    <Navigation className="h-4 w-4" />
                    Open in OpenStreetMap
                  </a>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Palais+des+Expositions+Algiers"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 border border-ink/20 px-5 py-2.5 text-sm font-medium text-ink hover:border-brand hover:text-brand transition-colors"
                  >
                    Google Maps
                    <span className="relative inline-flex h-5 w-5 items-center justify-center">
                      <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Travel by air, accommodation, visa — three info cards */}
      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Travel &amp; Logistics
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance">
                Everything you need to plan your trip
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                Practical information on getting to Algiers, where to stay, and
                visa support for international attendees.
              </p>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {[travelByAir, accommodation, visaInfo].map((item, i) => {
              const Icon = [Plane, Hotel, FileText][i];
              return (
                <Reveal key={item.title} delay={i * 0.1}>
                  <div className="group h-full flex flex-col border border-border bg-card p-6 hover:border-brand/40 transition-colors">
                    <div className="flex h-12 w-12 items-center justify-center bg-brand/10 text-brand mb-5 group-hover:bg-brand group-hover:text-white transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display font-bold text-ink text-lg mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                      {item.body}
                    </p>
                    <ul className="space-y-2.5 mt-auto pt-4 border-t border-border">
                      {item.points.map((point, j) => (
                        <li key={j} className="flex items-start gap-2.5">
                          <span className="h-1 w-1 bg-brand flex-shrink-0 mt-2" />
                          <span className="text-xs text-ink/80 leading-relaxed">
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Local transport and parking */}
      <section className="py-20 md:py-28 bg-background">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Local Transport &amp; Parking
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance">
                Getting to the venue each day
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                Plan your daily route in advance. Taxis and parking fill up
                quickly on peak days — allow extra travel time, especially before
                the morning keynote.
              </p>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {localTransport.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
                <div className="group h-full flex flex-col border-l-2 border-brand/40 hover:border-brand bg-secondary/40 p-5 md:p-6 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white transition-colors">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display font-bold text-ink text-base">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* OpenStreetMap embed */}
      <section className="pb-20 md:pb-28 bg-background">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-px w-8 bg-brand" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                Venue Location
              </span>
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-ink leading-[1.1] text-balance mb-5">
              Palais des Expositions, Algiers
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden border border-border bg-card">
              <iframe
                title="Food Arabia venue location — Palais des Expositions, Algiers"
                src="https://www.openstreetmap.org/export/embed.html?bbox=2.9%2C36.7%2C3.1%2C36.85&layer=mapnik&marker=36.7762%2C3.0589"
                className="w-full h-full"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-brand" />
                <span>
                  {siteConfig.venue} · {siteConfig.city}
                </span>
              </div>
              <a
                href="https://www.openstreetmap.org/?mlat=36.7762&mlon=3.0589#map=14/36.7762/3.0589"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-brand font-semibold hover:underline"
              >
                Open full map
                <span className="relative inline-flex h-5 w-5 items-center justify-center">
                  <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
