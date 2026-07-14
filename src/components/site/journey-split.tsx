"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight, Users, Briefcase, Mic2 } from "lucide-react";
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

const cards = [
  {
    id: "visitor",
    title: "Visit",
    icon: Users,
    image: "/images/experiences/matchmaking.png",
    description: "Source products, meet suppliers, and discover innovations across the complete food value chain.",
    benefits: visitorBenefits,
    cta: "Register to Visit",
    accent: "bg-brand",
  },
  {
    id: "exhibitor",
    title: "Exhibit",
    icon: Briefcase,
    image: "/images/experiences/launches.png",
    description: "Put your products in front of qualified trade buyers and procurement teams from across MENA.",
    benefits: exhibitorBenefits,
    cta: "Book a Stand",
    accent: "bg-ink",
  },
  {
    id: "speaker",
    title: "Speak",
    icon: Mic2,
    image: "/images/experiences/conference.png",
    description: "Join the conference programme and share your expertise with the regional food industry.",
    benefits: speakerBenefits,
    cta: "Apply to Speak",
    accent: "bg-brand-dark",
  },
] as const;

export function JourneySplit() {
  const { openModal } = useUI();

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="px-6 lg:px-10">
        <div className="mx-auto max-w-6xl">
          {/* Heading */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="h-px w-8 bg-brand" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                Join Us
              </span>
              <span className="h-px w-8 bg-brand" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink tracking-tight text-balance">
              Choose your path at Food Arabia
            </h2>
            <p className="mt-3 text-sm md:text-base text-muted-foreground max-w-xl mx-auto">
              Three ways to participate — whether you&apos;re sourcing, showcasing, or sharing expertise.
            </p>
          </div>

          {/* 3 cards */}
          <div className="grid md:grid-cols-3 gap-5">
            {cards.map((card) => (
              <div
                key={card.id}
                className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image top */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  {/* Icon + title overlay */}
                  <div className="absolute bottom-3 left-4 flex items-center gap-2">
                    <div className={cn("flex h-9 w-9 items-center justify-center rounded-full text-white", card.accent)}>
                      <card.icon className="h-4 w-4" />
                    </div>
                    <span className="font-display font-bold text-xl text-ink">{card.title}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {card.description}
                  </p>

                  {/* Benefits */}
                  <ul className="space-y-1.5 mb-5">
                    {card.benefits.slice(0, 3).map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2 text-xs text-ink/70">
                        <span className="h-1 w-1 rounded-full bg-brand flex-shrink-0 mt-1.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button
                    onClick={() => {
                      if (card.id === "visitor") openModal("visitor");
                      else if (card.id === "exhibitor") openModal("exhibitor");
                      else openModal("contact");
                    }}
                    className={cn(
                      "flex w-full items-center justify-center gap-1.5 rounded-lg py-2.5 text-sm font-semibold transition-colors group/cta",
                      card.accent,
                      "text-white hover:opacity-90"
                    )}
                  >
                    {card.cta}
                    <span className="relative inline-flex h-5 w-5 items-center justify-center">
                      <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
