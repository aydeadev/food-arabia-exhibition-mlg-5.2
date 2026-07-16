import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  Building2,
  Package,
  Globe2,
  Factory,
  Users,
  Calendar,
  MapPin,
} from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { MarketOpportunity } from "@/components/site/market-opportunity";
import { Faq } from "@/components/site/faq";
import { FinalCTA } from "@/components/site/final-cta";
import { CTAButton } from "@/components/site/cta-button";
import { exhibitorBenefits } from "@/lib/content";

export const metadata = {
  title: "Exhibit — Food Arabia Exhibition",
  description:
    "Put your products in front of qualified trade buyers, distributors, and procurement teams from across MENA and beyond. Book a stand at Food Arabia 2026.",
};

const stats = [
  { value: "20,000+", label: "Expected Trade Visitors" },
  { value: "500+", label: "Expected Exhibitors" },
  { value: "30+", label: "Countries Represented" },
  { value: "8", label: "Sector Zones" },
];

const standOptions = [
  {
    name: "Space Only",
    description:
      "Raw floor space for custom-built stands. Maximum design flexibility for brands with their own build partner.",
    features: [
      "Minimum 12 sqm booking",
      "Bring your own stand builder",
      "Full creative control",
      "Utilities ordered via exhibitor manual",
    ],
    icon: Building2,
  },
  {
    name: "Shell Scheme",
    description:
      "Pre-built modular stand with walls, fascia, lighting, carpet, and a counter. Ready to dress and stock on arrival.",
    features: [
      "White partition walls (2.5m)",
      "Fascia with company name",
      "Lighting, carpet, counter",
      "Furniture & AV upgrades available",
    ],
    icon: Package,
  },
  {
    name: "Pavilion",
    description:
      "National or regional group stands within a dedicated zone. Coordinated branding and shared meeting space.",
    features: [
      "Group visibility & signage",
      "Shared meeting & storage",
      "Coordinated by national body",
      "Discounted rates for groups",
    ],
    icon: Globe2,
  },
];

export default function ExhibitPage() {
  return (
    <>
      <PageHeader
        eyebrow="For Exhibitors"
        title="Exhibit at Food Arabia"
        description="Reach qualified trade buyers and procurement teams across the Middle East, North Africa, and beyond. Choose your stand, your sector zone, and your pavilion."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Exhibit" }]}
      >
        <CTAButton
          modal="exhibitor"
          label="Book a Stand"
          className="group inline-flex items-center gap-2 bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
        />
      </PageHeader>

      {/* Stats strip — dark bg */}
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-frame container-px">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {stats.map((stat, i) => (
              <div key={i} className="p-6 md:p-8 text-center md:text-left">
                <div className="font-display text-3xl md:text-4xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm text-white/60 mt-1.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Exhibit — 5 numbered benefits left, image right */}
      <section className="py-20 md:py-28 bg-background">
        <div className="mx-auto max-w-frame container-px">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Why Exhibit
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance mb-8">
                Five reasons to take a stand at Food Arabia
              </h2>
              <ol className="space-y-6">
                {exhibitorBenefits.map((benefit, i) => (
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
                  modal="exhibitor"
                  label="Book a Stand"
                  className="group inline-flex items-center gap-2 bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
                />
              </div>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-ink order-1 lg:order-2">
              <Image
                src="/images/market-opportunity.png"
                alt="Exhibitors showcasing products at Food Arabia"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stand Options */}
      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="mx-auto max-w-frame container-px">
          <div className="max-w-2xl mb-10">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-px w-8 bg-brand" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                Stand Options
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance">
              Three ways to take part
            </h2>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed">
              From raw space to turnkey shell scheme to national pavilion
              packages — choose the option that matches your goals and budget.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {standOptions.map((option) => (
              <div
                key={option.name}
                className="group flex flex-col border border-border bg-card p-6 md:p-7 hover:border-brand/40 transition-colors"
              >
                <div className="flex h-12 w-12 items-center justify-center bg-brand/10 text-brand mb-5 group-hover:bg-brand group-hover:text-white transition-colors">
                  <option.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display font-bold text-ink text-xl mb-2">
                  {option.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {option.description}
                </p>
                <ul className="space-y-2.5 mb-7 mt-auto">
                  {option.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-brand flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-ink/80">{feature}</span>
                    </li>
                  ))}
                </ul>
                <CTAButton
                  modal="exhibitor"
                  label="Enquire"
                  className="group/btn inline-flex items-center gap-2 border border-ink/20 px-4 py-2.5 text-sm font-medium text-ink hover:border-brand hover:text-brand transition-colors"
                  withArrow={true}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <MarketOpportunity />
      <Faq />
      <FinalCTA />
    </>
  );
}
