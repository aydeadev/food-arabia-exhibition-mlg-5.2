import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Globe2,
  Building2,
  Trophy,
  CookingPot,
  Handshake,
  Microscope,
  Megaphone,
  Award,
  Calendar,
} from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { About } from "@/components/site/about";
import { FinalCTA } from "@/components/site/final-cta";
import { Reveal } from "@/components/site/reveal";
import { siteConfig } from "@/lib/content";

export const metadata = {
  title: "About — Food Arabia Exhibition",
  description:
    "Food Arabia Exhibition is a focused B2B platform for the food, beverage, processing, and packaging ecosystem. Learn about our mission, vision, and values.",
};

const exhibitionHighlights = [
  {
    icon: Globe2,
    title: "International exhibitors",
    description:
      "Manufacturers, brands, and producers from 30+ countries — from MENA neighbours to European machinery makers and South American commodity exporters.",
  },
  {
    icon: Building2,
    title: "National pavilions",
    description:
      "Coordinated group stands from leading food-producing nations, offering a concentrated view of regional specialities and export-ready brands.",
  },
  {
    icon: Megaphone,
    title: "Product launches",
    description:
      "A dedicated stage for exhibitors to unveil new products, formats, and technologies to a focused trade audience of qualified buyers.",
  },
  {
    icon: CookingPot,
    title: "Live cooking demonstrations",
    description:
      "Chefs, technologists, and equipment manufacturers showcase products, machinery, and culinary innovation in real time on the demonstration stage.",
  },
  {
    icon: Handshake,
    title: "Business matchmaking",
    description:
      "Pre-scheduled B2B meetings connecting buyers with qualified suppliers, distributors, and manufacturers based on declared sourcing intent.",
  },
  {
    icon: Trophy,
    title: "Investment opportunities",
    description:
      "A track of investor pitches and networking for food-tech, packaging, and supply-chain startups seeking growth capital across the MENA region.",
  },
  {
    icon: Microscope,
    title: "Expert conferences",
    description:
      "Ten thematic tracks spanning food safety, halal, AI in food, sustainable agriculture, smart manufacturing, and investment trends.",
  },
  {
    icon: Calendar,
    title: "Networking events",
    description:
      "Curated networking receptions, country-pavilion evenings, and roundtables for senior decision-makers across the food value chain.",
  },
  {
    icon: Award,
    title: "Innovation showcase",
    description:
      "A curated display of the most innovative products, packaging, and food-tech solutions shaping the future of the industry.",
  },
  {
    icon: Trophy,
    title: "Awards ceremony",
    description:
      "Recognition of the most innovative products, stands, and partnerships launched or showcased during the exhibition across the three days.",
  },
];

const organizerInfo = {
  name: siteConfig.organizer,
  role: "Organising Committee",
  description:
    "Food Arabia is organised by a dedicated committee bringing together trade-event expertise, regional market knowledge, and food-industry relationships. The committee works with national trade bodies, sector associations, and international pavilion partners to curate a focused B2B platform for the food, beverage, processing, and packaging ecosystem.",
  responsibilities: [
    "Exhibitor recruitment and pavilion coordination",
    "Conference programme and speaker curation",
    "Buyer delegation and matchmaking programme",
    "Operational logistics, freight, and on-site services",
    "Marketing, communications, and press accreditation",
  ],
};

const contactCards = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
  },
  {
    icon: MapPin,
    label: "Venue",
    value: siteConfig.venue,
    sub: siteConfig.city,
  },
  {
    icon: Clock,
    label: "Opening Hours",
    value: siteConfig.openingHours,
    sub: "Across all three event days",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Food Arabia"
        title="A serious international trade platform"
        description="Food Arabia Exhibition is built as a focused B2B platform for the food, beverage, processing, and packaging ecosystem."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <About />

      {/* Exhibition Highlights — 10 highlights grid */}
      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Exhibition Highlights
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance">
                Ten things you will find at Food Arabia
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                More than a trade floor — Food Arabia brings together a curated
                set of experiences designed to drive deals, learning, and
                long-term commercial relationships across the food value chain.
              </p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6">
            {exhibitionHighlights.map((item, i) => (
              <Reveal key={item.title} delay={(i % 5) * 0.05}>
                <div className="group h-full border border-border bg-card p-5 hover:border-brand/40 transition-colors">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-10 w-10 items-center justify-center bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white transition-colors">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-xs font-bold text-brand/70 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-ink text-base leading-tight mb-2 group-hover:text-brand transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Organizer info section */}
      <section className="py-20 md:py-28 bg-background">
        <div className="mx-auto max-w-frame container-px">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  The Organiser
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance mb-4">
                {organizerInfo.name}
              </h2>
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-brand mb-5">
                {organizerInfo.role}
              </div>
              <p className="text-base text-muted-foreground leading-relaxed">
                {organizerInfo.description}
              </p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="bg-ink text-white p-6 md:p-8">
                <div className="flex items-center gap-2 mb-5">
                  <span className="h-px w-8 bg-brand" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                    Committee Responsibilities
                  </span>
                </div>
                <ul className="space-y-3">
                  {organizerInfo.responsibilities.map((r, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-4 py-3 border-b border-white/10 last:border-b-0"
                    >
                      <span className="flex-shrink-0 flex h-7 w-7 items-center justify-center bg-brand text-white font-display text-xs font-bold">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm text-white/85 leading-relaxed pt-0.5">
                        {r}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact section — cards + map embed */}
      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Contact &amp; Location
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance">
                Talk to the team or visit us in Algiers
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                Reach the organising team by email or phone, or visit the venue
                during event days for in-person enquiries.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
            {contactCards.map((card, i) => (
              <Reveal key={i} delay={(i % 4) * 0.05}>
                <div className="h-full border border-border bg-card p-6 flex flex-col">
                  <div className="flex h-10 w-10 items-center justify-center bg-brand/10 text-brand mb-4">
                    <card.icon className="h-5 w-5" />
                  </div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-1">
                    {card.label}
                  </div>
                  {card.href ? (
                    <a
                      href={card.href}
                      className="text-sm font-medium text-brand hover:underline break-words"
                    >
                      {card.value}
                    </a>
                  ) : (
                    <div className="text-sm font-medium text-ink break-words">
                      {card.value}
                    </div>
                  )}
                  {card.sub && (
                    <div className="text-xs text-muted-foreground mt-1">
                      {card.sub}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          {/* Map embed */}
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
            <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <Globe2 className="h-4 w-4 text-brand" />
              <span>
                {siteConfig.venue} · {siteConfig.city}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
