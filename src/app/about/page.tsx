import { Mail, Phone, MapPin, Clock, Globe2 } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { About } from "@/components/site/about";
import { FinalCTA } from "@/components/site/final-cta";
import { siteConfig } from "@/lib/content";

export const metadata = {
  title: "About — Food Arabia Exhibition",
  description:
    "Food Arabia Exhibition is a focused B2B platform for the food, beverage, processing, and packaging ecosystem. Learn about our mission, vision, and values.",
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

      {/* Contact section — cards + map embed */}
      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="mx-auto max-w-frame container-px">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
            {contactCards.map((card, i) => (
              <div
                key={i}
                className="border border-border bg-card p-6 flex flex-col"
              >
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
            ))}
          </div>

          {/* Map embed */}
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
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
