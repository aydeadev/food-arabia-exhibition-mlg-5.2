import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { FinalCTA } from "@/components/site/final-cta";
import { siteConfig } from "@/lib/content";

export const metadata = {
  title: "Contact — Food Arabia Exhibition",
  description:
    "Get in touch with the Food Arabia Exhibition team. Exhibitor enquiries, visitor support, sponsorship, and media contacts.",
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
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Contact the Food Arabia team"
        description="Choose the right route so we can direct your enquiry quickly."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="py-16 md:py-20 bg-background">
        <div className="mx-auto max-w-frame container-px">
          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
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

          {/* Opening hours card */}
          <div className="mt-6 border border-border bg-secondary/50 p-6 flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center bg-brand/10 text-brand flex-shrink-0">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Opening Hours
              </div>
              <div className="text-sm font-medium text-ink mt-0.5">
                {siteConfig.openingHours}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                Across all three event days · {siteConfig.eventDate}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
