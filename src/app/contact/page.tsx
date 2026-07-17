import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Briefcase,
  Users,
  Trophy,
  Newspaper,
  ArrowUpRight,
} from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { FinalCTA } from "@/components/site/final-cta";
import { Reveal } from "@/components/site/reveal";
import { CTAButton } from "@/components/site/cta-button";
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
    note: "We respond within 2 business days",
  },
  {
    icon: Phone,
    label: "Phone",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
    note: "Mon–Fri, 09:00–17:00 ALG time",
  },
  {
    icon: MapPin,
    label: "Venue",
    value: siteConfig.venue,
    sub: siteConfig.city,
    note: "On-site during event days only",
  },
];

const departmentContacts = [
  {
    icon: Briefcase,
    department: "Exhibitor Enquiries",
    email: "exhibitors@foodarabia-expo.com",
    description:
      "Stand bookings, pavilion participation, sponsorship packages, and the exhibitor manual.",
  },
  {
    icon: Users,
    department: "Visitor Support",
    email: "visitors@foodarabia-expo.com",
    description:
      "Visitor registration, QR tickets, visa invitation letters, and on-site access questions.",
  },
  {
    icon: Trophy,
    department: "Sponsorship",
    email: "sponsorship@foodarabia-expo.com",
    description:
      "Platinum, Gold, and Silver sponsorship packages, branding opportunities, and speaking slots.",
  },
  {
    icon: Newspaper,
    department: "Media & Press",
    email: "press@foodarabia-expo.com",
    description:
      "Press accreditation, media kits, interview requests, and editorial coverage partnerships.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Contact the Food Arabia team"
        description="Choose the right route so we can direct your enquiry quickly. The organising team is here to help with exhibitor, visitor, sponsorship, and press questions."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      >
        <CTAButton
          modal="contact"
          label="Send a message"
          className="group inline-flex items-center gap-2 bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
        />
      </PageHeader>

      {/* Top contact cards */}
      <section className="py-16 md:py-20 bg-background">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  General Contact
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance">
                Three ways to reach us directly
              </h2>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {contactCards.map((card, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="group h-full border border-border bg-card p-6 flex flex-col hover:border-brand/40 transition-colors">
                  <div className="flex h-12 w-12 items-center justify-center bg-brand/10 text-brand mb-5 group-hover:bg-brand group-hover:text-white transition-colors">
                    <card.icon className="h-6 w-6" />
                  </div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-2">
                    {card.label}
                  </div>
                  {card.href ? (
                    <a
                      href={card.href}
                      className="text-lg font-display font-semibold text-ink group-hover:text-brand transition-colors break-words"
                    >
                      {card.value}
                    </a>
                  ) : (
                    <div className="text-lg font-display font-semibold text-ink break-words">
                      {card.value}
                    </div>
                  )}
                  {card.sub && (
                    <div className="text-sm text-muted-foreground mt-1">
                      {card.sub}
                    </div>
                  )}
                  {card.note && (
                    <div className="text-xs text-muted-foreground mt-auto pt-5 border-t border-border">
                      {card.note}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          {/* Opening hours card */}
          <Reveal delay={0.3}>
            <div className="mt-6 border border-border bg-secondary/50 p-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center bg-brand/10 text-brand flex-shrink-0">
                <Clock className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Opening Hours
                </div>
                <div className="text-base font-display font-semibold text-ink mt-0.5">
                  {siteConfig.openingHours}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  Across all three event days · {siteConfig.eventDate}
                </div>
              </div>
              <div className="hidden sm:block text-right">
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Last entry
                </div>
                <div className="text-base font-display font-semibold text-ink">
                  17:00
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Department-specific contacts */}
      <section className="py-16 md:py-20 bg-secondary/50">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Department Contacts
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance">
                Reach the right team on the first try
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                Use these direct email addresses to skip the general inbox and
                reach the team handling your enquiry.
              </p>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            {departmentContacts.map((contact, i) => (
              <Reveal key={contact.department} delay={(i % 2) * 0.1}>
                <a
                  href={`mailto:${contact.email}`}
                  className="group block h-full border border-border bg-card p-6 hover:border-brand/40 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white transition-colors">
                      <contact.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <h3 className="font-display font-bold text-ink text-base group-hover:text-brand transition-colors">
                          {contact.department}
                        </h3>
                        <span className="relative inline-flex h-5 w-5 items-center justify-center flex-shrink-0">
                          <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-muted-foreground group-hover:text-brand" />
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                        {contact.description}
                      </p>
                      <div className="text-sm font-medium text-brand break-words">
                        {contact.email}
                      </div>
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          {/* General form CTA */}
          <Reveal delay={0.3}>
            <div className="mt-10 bg-ink text-white p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="h-px w-8 bg-brand" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                    Not sure who to contact?
                  </span>
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold text-white leading-tight">
                  Use our general enquiry form
                </h3>
                <p className="text-sm text-white/70 leading-relaxed mt-2 max-w-xl">
                  Send us a message and we will route it to the right department
                  within two business days.
                </p>
              </div>
              <CTAButton
                modal="contact"
                label="Open contact form"
                className="group inline-flex items-center gap-2 bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-dark transition-colors flex-shrink-0"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
