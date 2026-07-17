import Image from "next/image";
import {
  Check,
  Building2,
  Package,
  Globe2,
  Plane,
  Ship,
  ClipboardCheck,
  TrendingUp,
  Target,
  Network,
  Lightbulb,
  Landmark,
  Map as MapIcon,
} from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Faq } from "@/components/site/faq";
import { FinalCTA } from "@/components/site/final-cta";
import { Reveal } from "@/components/site/reveal";
import { CTAButton } from "@/components/site/cta-button";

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

const whyExhibit = [
  {
    icon: TrendingUp,
    title: "Grow Business",
    description:
      "Reach a curated audience of qualified trade buyers, distributors, and procurement teams from across the Middle East, North Africa, and beyond. The show floor is built for transactional conversations, not foot traffic.",
  },
  {
    icon: Target,
    title: "Generate Leads",
    description:
      "Three days of focused B2B networking with pre-qualified industry professionals. Pre-scheduled matchmaking meetings and a dedicated buyer lounge help you convert contacts into contracts.",
  },
  {
    icon: Lightbulb,
    title: "Market Insights",
    description:
      "Hear directly from regional trade economists, food safety authorities, and category buyers across ten conference themes. Use the conference programme to understand demand trends before your competitors do.",
  },
  {
    icon: Network,
    title: "Networking",
    description:
      "Build relationships with national pavilion organisers, government trade bodies, and industry associations. Country pavilions and curated networking events make introductions easy.",
  },
];

const standOptions = [
  {
    name: "Space Only",
    description:
      "Raw floor space for custom-built stands. Maximum design flexibility for brands with their own build partner and a distinctive floor presence.",
    features: [
      "Minimum 12 sqm booking",
      "Bring your own stand builder",
      "Full creative control of build",
      "Utilities ordered via exhibitor manual",
      "Best for brands with custom design",
    ],
    icon: Building2,
  },
  {
    name: "Shell Scheme",
    description:
      "Pre-built modular stand with walls, fascia, lighting, carpet, and a counter. Ready to dress, stock, and staff on arrival — a fast and cost-effective option.",
    features: [
      "White partition walls (2.5m)",
      "Fascia board with company name",
      "Lighting, carpet, counter",
      "Furniture & AV upgrades available",
      "Best for first-time exhibitors",
    ],
    icon: Package,
  },
  {
    name: "Pavilion",
    description:
      "National or regional group stands within a dedicated zone. Coordinated branding and shared meeting space, typically organised through a national trade body.",
    features: [
      "Group visibility and signage",
      "Shared meeting & storage areas",
      "Coordinated by national body",
      "Discounted rates for groups",
      "Best for export-ready clusters",
    ],
    icon: Globe2,
  },
];

const supportItems = [
  {
    icon: Plane,
    title: "Visa & Accommodation",
    description:
      "Confirmed exhibitors can request an invitation letter to support visa applications. We provide a list of partner hotels in Hydra, El Mouradia, and the central business district at negotiated event rates.",
    points: [
      "Visa invitation letters on request",
      "Partnered hotel rates in Algiers",
      "Airport transfer guidance",
    ],
  },
  {
    icon: Ship,
    title: "Freight & Customs",
    description:
      "An official freight forwarder handles all exhibition shipments including customs clearance, on-site delivery, and empty packaging storage. Exhibitors must use the official forwarder for venue deliveries.",
    points: [
      "Official forwarder for all shipments",
      "Customs clearance handled in-country",
      "On-site delivery & storage",
    ],
  },
  {
    icon: ClipboardCheck,
    title: "Exhibitor Checklist",
    description:
      "A full exhibitor manual is provided after booking confirmation, covering stand design approval, technical orders, badges, health & safety, and the complete timeline of key deadlines.",
    points: [
      "Stand design submission & approval",
      "Technical orders (power, water, AV)",
      "Staff badge registration",
      "Health & safety compliance",
    ],
  },
];

const marketAccessPoints = [
  {
    icon: TrendingUp,
    title: "Growing food import demand",
    description:
      "MENA imports a substantial share of its staple foods — wheat, rice, vegetable oils, dairy, and meat. Population growth and rising consumption keep the import bill on a steady upward trend, creating durable demand for international suppliers.",
  },
  {
    icon: MapIcon,
    title: "Strategic trade corridors",
    description:
      "Algiers sits at the crossroads of Europe, Africa, and the Middle East — with direct shipping routes to Marseille, Genoa, Barcelona, and Dubai. Exhibitors gain proximity to multiple regional distribution hubs from a single venue.",
  },
  {
    icon: Landmark,
    title: "Government food-security support",
    description:
      "Several MENA governments have launched food-security strategies combining domestic production investment with diversified import partnerships — opening public-sector and procurement-led opportunities for exhibitors.",
  },
  {
    icon: Globe2,
    title: "Halal market gateway",
    description:
      "Credible halal compliance is a critical market-access requirement across the region. Exhibitors who can demonstrate GCC, Indonesian, or OIC-standard certification are best positioned to capture regional demand.",
  },
  {
    icon: Network,
    title: "Diversifying supply partnerships",
    description:
      "Regional buyers are actively diversifying suppliers away from single-source dependencies — a trend accelerated by recent supply-chain shocks. Food Arabia brings those buyers to your stand to start new conversations.",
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
          <Reveal>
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
          </Reveal>
        </div>
      </section>

      {/* Why Exhibit — 4 focus points + image */}
      <section className="py-20 md:py-28 bg-background">
        <div className="mx-auto max-w-frame container-px">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <Reveal className="relative aspect-[4/5] overflow-hidden bg-ink">
                <Image
                  src="/images/market-opportunity.png"
                  alt="Exhibitors showcasing products at Food Arabia"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  priority
                />
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Reveal>
                <div className="flex items-center gap-2 mb-3">
                  <span className="h-px w-8 bg-brand" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                    Why Exhibit
                  </span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance mb-4">
                  Four reasons to take a stand at Food Arabia
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed mb-10">
                  Food Arabia is positioned as a focused B2B trade platform — not a
                  consumer show. Every decision-maker on the floor is here to do
                  business. Here is what that means for exhibitors.
                </p>
              </Reveal>
              <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
                {whyExhibit.map((item, i) => (
                  <Reveal key={item.title} delay={i * 0.08}>
                    <div className="group h-full border border-border bg-card p-6 hover:border-brand/40 transition-colors">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex h-10 w-10 items-center justify-center bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white transition-colors">
                          <item.icon className="h-5 w-5" />
                        </div>
                        <span className="font-display text-xs font-bold text-brand/70 tabular-nums">
                          {String(i + 1).padStart(2, "0")} / 04
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-ink text-lg mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.3}>
                <div className="mt-10">
                  <CTAButton
                    modal="exhibitor"
                    label="Book a Stand"
                    className="group inline-flex items-center gap-2 bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Stand Options */}
      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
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
                From raw floor space to turnkey shell scheme to national pavilion
                packages — choose the option that matches your goals, brand
                presence, and budget.
              </p>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {standOptions.map((option, i) => (
              <Reveal key={option.name} delay={i * 0.1}>
                <div className="group h-full flex flex-col border border-border bg-card p-6 md:p-7 hover:border-brand/40 transition-colors">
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
                    {option.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-2.5">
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
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Exhibitor Support & Logistics */}
      <section className="py-20 md:py-28 bg-background">
        <div className="mx-auto max-w-frame container-px">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Exhibitor Support &amp; Logistics
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance">
                Everything you need to ship, set up, and succeed
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                The organising team provides end-to-end support for international
                exhibitors — from visa letters and accommodation to freight,
                customs, and an exhibitor manual covering every operational detail.
              </p>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {supportItems.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
                <div className="group h-full border border-border bg-card p-6 md:p-7 hover:border-brand/40 transition-colors">
                  <div className="flex h-12 w-12 items-center justify-center bg-brand/10 text-brand mb-5 group-hover:bg-brand group-hover:text-white transition-colors">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display font-bold text-ink text-lg mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {item.description}
                  </p>
                  <ul className="space-y-2 pt-4 border-t border-border">
                    {item.points.map((point, j) => (
                      <li key={j} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 text-brand flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-ink/80">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Market Access — MENA benefits for exhibitors */}
      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="mx-auto max-w-frame container-px">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Market Access
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink leading-[1.1] text-balance mb-5">
                Why the MENA market matters for exhibitors
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed mb-8">
                The Middle East and North Africa region is one of the world&apos;s
                fastest-growing food import markets — combining rising
                consumption, strategic trade corridors, and active government
                support for food security. Food Arabia is positioned to give
                exhibitors direct access to this opportunity.
              </p>
              <CTAButton
                modal="exhibitor"
                label="Book a Stand"
                className="group inline-flex items-center gap-2 bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
              />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <ul className="border-y border-border divide-y divide-border bg-card">
                {marketAccessPoints.map((point, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-5 p-5 md:p-6"
                  >
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center bg-brand/10 text-brand">
                      <point.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-4 mb-1">
                        <h3 className="font-display font-bold text-ink text-base">
                          {point.title}
                        </h3>
                        <span className="font-display text-xs font-bold text-brand/70 tabular-nums">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <Faq />
      <FinalCTA />
    </>
  );
}
