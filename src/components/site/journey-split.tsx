"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { visitorBenefits, exhibitorBenefits } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";
import { cn } from "@/lib/utils";

const speakerBenefits = [
  "Share your expertise with 20,000+ trade professionals",
  "Join a programme of 40+ sessions across 10 themes",
  "Network with industry leaders and policymakers",
  "Gain visibility across MENA food industry media",
  "Connect with potential partners and buyers",
];

type CardDef = {
  id: "visitor" | "exhibitor" | "speaker";
  title: string;
  description: string;
  benefits: readonly string[] | string[];
  cta: string;
  modal: "visitor" | "exhibitor" | "contact";
  accent: string;
  images: string[];
};

const cards: CardDef[] = [
  {
    id: "visitor",
    title: "Become a Visitor",
    description:
      "Source products, meet suppliers, and discover innovations across the complete food value chain.",
    benefits: visitorBenefits,
    cta: "Register to Visit",
    modal: "visitor",
    accent: "bg-brand",
    images: [
      "/images/experiences/matchmaking.png",
      "/images/experiences/demonstrations.png",
      "/images/experiences/pavilions.png",
    ],
  },
  {
    id: "exhibitor",
    title: "Become an Exhibitor",
    description:
      "Put your products in front of qualified trade buyers and procurement teams from across MENA.",
    benefits: exhibitorBenefits,
    cta: "Book a Stand",
    modal: "exhibitor",
    accent: "bg-ink",
    images: [
      "/images/experiences/launches.png",
      "/images/experiences/innovation.png",
      "/images/experiences/conference.png",
    ],
  },
  {
    id: "speaker",
    title: "Become a Speaker",
    description:
      "Join the conference programme and share your expertise with the regional food industry.",
    benefits: speakerBenefits,
    cta: "Apply to Speak",
    modal: "contact",
    accent: "bg-brand-dark",
    images: [
      "/images/experiences/conference.png",
      "/images/experiences/demonstrations.png",
      "/images/experiences/launches.png",
    ],
  },
];

/**
 * SwappingImage — cross-fades through a list of images, advancing every 3s.
 * Images do NOT zoom on hover (per design spec).
 */
function SwappingImage({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = React.useState(0);

  React.useEffect(() => {
    if (images.length <= 1) return;
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(id);
  }, [images.length]);

  return (
    <div className="absolute inset-0">
      {images.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className={cn(
            "object-cover transition-opacity duration-700",
            i === active ? "opacity-100" : "opacity-0"
          )}
          priority={i === 0}
        />
      ))}
    </div>
  );
}

export function JourneySplit() {
  const { openModal } = useUI();

  return (
    <section id="join-us" className="py-20 md:py-28 bg-background scroll-mt-32">
      <div className="mx-auto max-w-frame container-px">
        {/* Section heading */}
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="h-px w-8 bg-brand" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              Join Us
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-ink leading-[1.08] text-balance">
            Choose your path at Food Arabia
          </h2>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-pretty text-muted-foreground">
            Three ways to participate — whether you&apos;re sourcing, showcasing, or
            sharing expertise.
          </p>
        </div>

        {/* 3 wide pointy cards */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-5">
          {cards.map((card) => (
            <div
              key={card.id}
              className="group relative aspect-[3/4] overflow-hidden bg-ink"
            >
              {/* Auto-swapping images (no zoom on hover) */}
              <SwappingImage images={card.images} alt={card.title} />

              {/* Rest gradient overlay for title legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent transition-opacity duration-500 group-hover:opacity-0" />

              {/* Title at bottom-left (visible at rest) */}
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 transition-opacity duration-300 group-hover:opacity-0">
                <h3 className="font-display text-xl md:text-2xl font-bold text-white">
                  {card.title}
                </h3>
              </div>

              {/* Hover overlay — slides up from bottom (500ms) */}
              <div
                className={cn(
                  "absolute inset-0 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0",
                  card.accent
                )}
              >
                <div className="flex h-full flex-col p-5 md:p-6 text-white">
                  {/* Title at top */}
                  <h3 className="font-display text-xl md:text-2xl font-bold">
                    {card.title}
                  </h3>

                  {/* Description + 3 benefits in middle */}
                  <p className="mt-3 text-sm leading-relaxed text-white/90">
                    {card.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {card.benefits.slice(0, 3).map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2 text-xs text-white/90"
                      >
                        <span className="h-1 w-1 bg-white flex-shrink-0 mt-1.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  {/* White button at bottom */}
                  <button
                    onClick={() => openModal(card.modal)}
                    className="group mt-auto inline-flex items-center justify-center gap-1.5 bg-white py-2.5 text-sm font-semibold text-ink hover:bg-white/90 transition-colors"
                  >
                    {card.cta}
                    <span className="relative inline-flex h-5 w-5 items-center justify-center">
                      <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
