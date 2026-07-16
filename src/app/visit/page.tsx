import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
  Users,
  ShoppingBag,
  Building2,
  Globe2,
  Briefcase,
  Check,
} from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Experiences } from "@/components/site/experiences";
import { Faq } from "@/components/site/faq";
import { FinalCTA } from "@/components/site/final-cta";
import { visitorBenefits, siteConfig } from "@/lib/content";
import { CTAButton } from "@/components/site/cta-button";

export const metadata = {
  title: "Visit — Food Arabia Exhibition",
  description:
    "Gain direct access to thousands of products, hundreds of international exhibitors, and the latest innovations shaping the global food and beverage industry.",
};

const whoYouWillMeet = [
  {
    icon: Globe2,
    title: "Importers",
    description:
      "Sourcing teams and importers looking for international brands and private-label partners.",
  },
  {
    icon: Briefcase,
    title: "Distributors",
    description:
      "Regional distributors seeking new agencies across food, beverage, and ingredients.",
  },
  {
    icon: ShoppingBag,
    title: "Retail",
    description:
      "Buyers from supermarket chains, HORECA groups, and specialty retailers.",
  },
  {
    icon: Building2,
    title: "Government",
    description:
      "Trade ministries, food safety authorities, and investment promotion agencies.",
  },
];

const planSteps = [
  {
    title: "Register",
    text: "Complete your free trade-visitor registration and receive your entry ticket with QR code.",
  },
  {
    title: "Explore exhibitors",
    text: "Browse the directory by sector and country. Save stands and build your shortlist before arriving.",
  },
  {
    title: "Build your programme",
    text: "Select conference sessions, workshops, and B2B matchmaking meetings that fit your objectives.",
  },
  {
    title: "Plan your travel",
    text: "Book accommodation early and request a visa invitation letter if required for your nationality.",
  },
  {
    title: "Attend the event",
    text: "Arrive from 10:00 daily at Palais des Expositions, Algiers. Last entry at 17:00.",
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
            <div className="relative aspect-[4/5] overflow-hidden bg-ink order-1">
              <Image
                src="/images/hero-exhibition.png"
                alt="Visitors exploring the Food Arabia exhibition floor"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
            <div className="order-2">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Why Visit
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance mb-8">
                Five reasons to attend Food Arabia
              </h2>
              <ol className="space-y-6">
                {visitorBenefits.map((benefit, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="flex-shrink-0 flex h-9 w-9 items-center justify-center bg-ink text-white font-display text-sm font-bold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-base text-ink/80 leading-relaxed pt-1.5">
                      {benefit}
                    </p>
                  </li>
                ))}
              </ol>
              <div className="mt-10">
                <CTAButton
                  modal="visitor"
                  label="Register to Visit"
                  className="group inline-flex items-center gap-2 bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who You Will Meet */}
      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="mx-auto max-w-frame container-px">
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
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {whoYouWillMeet.map((profile) => (
              <div
                key={profile.title}
                className="group border border-border bg-card p-6 hover:border-brand/40 transition-colors"
              >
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
            ))}
          </div>
        </div>
      </section>

      {/* Plan Your Visit — numbered timeline */}
      <section className="py-20 md:py-28 bg-background">
        <div className="mx-auto max-w-frame container-px">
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
          </div>
          <ol className="relative border-l border-border ml-3">
            {planSteps.map((step, i) => (
              <li key={i} className="pl-8 pb-10 last:pb-0 relative">
                <span className="absolute -left-[18px] top-0 flex h-9 w-9 items-center justify-center bg-brand text-white font-display text-sm font-bold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display font-bold text-ink text-lg mb-2 mt-0.5">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Event info strip — dark bg */}
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-frame container-px">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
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
        </div>
      </section>

      <Experiences />
      <Faq />
      <FinalCTA />
    </>
  );
}
