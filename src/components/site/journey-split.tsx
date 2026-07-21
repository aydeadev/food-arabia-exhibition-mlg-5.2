"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { visitorBenefits, exhibitorBenefits } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";
import { Reveal } from "./reveal";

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
  /** Proper image slot — drop a file here and it shows with no code change */
  image: string;
  /** Built-in fallback shown until the proper file exists (never broken) */
  fallback: string;
  alt: string;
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
    image: "/images/journey/visitor.png",
    fallback: "/images/experiences/matchmaking.png",
    alt: "Trade buyers meeting suppliers at Food Arabia",
  },
  {
    id: "exhibitor",
    title: "Become an Exhibitor",
    description:
      "Put your products in front of qualified trade buyers and procurement teams from across MENA.",
    benefits: exhibitorBenefits,
    cta: "Book a Stand",
    modal: "exhibitor",
    image: "/images/journey/exhibitor.png",
    fallback: "/images/experiences/pavilions.png",
    alt: "Exhibitor team engaging a buyer at a Food Arabia stand",
  },
  {
    id: "speaker",
    title: "Become a Speaker",
    description:
      "Join the conference programme and share your expertise with the regional food industry.",
    benefits: speakerBenefits,
    cta: "Apply to Speak",
    modal: "contact",
    image: "/images/journey/speaker.png",
    fallback: "/images/experiences/demonstrations.png",
    alt: "Speaker presenting to an audience at the Food Arabia conference",
  },
];

const SMOOTH = "cubic-bezier(0.22,1,0.36,1)";

function JourneyCard({ card, index }: { card: CardDef; index: number }) {
  const { openModal } = useUI();
  const [errored, setErrored] = React.useState(false);
  const src = errored ? card.fallback : card.image;

  return (
    <button
      type="button"
      onClick={() => openModal(card.modal)}
      aria-label={`${card.title}. ${card.cta}.`}
      className="group relative block aspect-[3/4] w-full cursor-pointer overflow-hidden bg-ink text-left"
    >
      {/* Static persona photo — no swap, no zoom */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={card.alt}
        loading="lazy"
        decoding="async"
        onError={() => setErrored(true)}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Gradient — present at rest, deepens on hover (both directions) */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent transition-[background] duration-500 group-hover:via-ink/70 group-hover:from-ink"
        style={{ transitionTimingFunction: SMOOTH }}
        aria-hidden
      />

      {/* Top-left index */}
      <span className="absolute left-5 top-5 z-10 font-display text-[11px] font-semibold tabular-nums tracking-[0.2em] text-white/70">
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Top-right affordance — subtle at rest, fills brand on hover */}
      <span className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center border border-white/40 text-white transition-colors duration-500 group-hover:border-brand group-hover:bg-brand">
        <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>

      {/* Bottom content — title rests at bottom; details unfold beneath it on hover */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-6 text-white">
        <h3 className="font-display text-xl font-bold leading-tight md:text-2xl">
          {card.title}
        </h3>

        {/* Smooth exact-height reveal (grid-rows technique) — symmetric in/out */}
        <div
          className="grid transition-[grid-template-rows] duration-500 [grid-template-rows:0fr] group-hover:[grid-template-rows:1fr]"
          style={{ transitionTimingFunction: SMOOTH }}
        >
          <div className="overflow-hidden">
            <div className="pt-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <p className="text-sm leading-relaxed text-white/85 line-clamp-2">
                {card.description}
              </p>
              <ul className="mt-3 space-y-1.5">
                {card.benefits.slice(0, 3).map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs text-white/85">
                    <span className="mt-[7px] h-1 w-1 flex-shrink-0 bg-white" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              {/* CTA is a visual label — the whole card is the control */}
              <span className="mt-4 inline-flex items-center gap-2 bg-white px-4 py-2.5 text-sm font-semibold text-ink">
                {card.cta}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}

export function JourneySplit() {
  return (
    <section id="join-us" className="scroll-mt-32 bg-background py-20 md:py-28">
      <div className="container-px mx-auto max-w-frame">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-px w-8 bg-brand" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                Join Us
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-ink text-balance md:text-4xl lg:text-[2.75rem]">
              Choose your path at Food Arabia
            </h2>
            <p className="mt-4 text-base leading-relaxed text-pretty text-muted-foreground md:text-lg">
              Three ways to participate — whether you&apos;re sourcing, showcasing, or
              sharing expertise.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {cards.map((card, i) => (
            <Reveal key={card.id} delay={i * 0.1}>
              <JourneyCard card={card} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}