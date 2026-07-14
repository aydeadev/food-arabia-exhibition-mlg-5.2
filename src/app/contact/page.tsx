import { PageHeader } from "@/components/site/page-header";
import { FinalCTA } from "@/components/site/final-cta";
import { siteConfig } from "@/lib/content";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export const metadata = {
  title: "Contact — Food Arabia Exhibition",
  description:
    "Get in touch with the Food Arabia Exhibition team. Exhibitor enquiries, visitor support, sponsorship, and media contacts.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Contact the Food Arabia team"
        description="Choose the right route so we can direct your enquiry quickly."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      {/* Direct contact details */}
      <section className="py-16 md:py-20 bg-background">
        <div className="mx-auto max-w-frame container-px">
          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand mb-4">
                <Mail className="h-5 w-5" />
              </div>
              <h3 className="font-display font-semibold text-ink text-base mb-1">Email</h3>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-sm text-brand hover:underline"
              >
                {siteConfig.email}
              </a>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand mb-4">
                <Phone className="h-5 w-5" />
              </div>
              <h3 className="font-display font-semibold text-ink text-base mb-1">Phone</h3>
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="text-sm text-brand hover:underline"
              >
                {siteConfig.phone}
              </a>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand mb-4">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="font-display font-semibold text-ink text-base mb-1">Venue</h3>
              <p className="text-sm text-muted-foreground">{siteConfig.venue}</p>
              <p className="text-sm text-muted-foreground">{siteConfig.city}</p>
            </div>
          </div>

          {/* Opening hours */}
          <div className="mt-6 rounded-xl border border-border bg-secondary/50 p-6 flex items-center gap-4">
            <Clock className="h-5 w-5 text-brand flex-shrink-0" />
            <div>
              <div className="text-[11px] uppercase tracking-wide text-muted-foreground font-semibold">
                Opening Hours
              </div>
              <div className="text-sm text-ink">{siteConfig.openingHours}</div>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
