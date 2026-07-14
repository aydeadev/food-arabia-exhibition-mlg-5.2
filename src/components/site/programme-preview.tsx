"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Calendar, Clock, Mic2 } from "lucide-react";
import { programmeThemes, programmeFormats, siteConfig } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";

export function ProgrammePreview() {
  const { openModal } = useUI();
  return (
    <section className="py-20 md:py-28 bg-secondary/50">
      <div className="px-6 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left — image */}
            <div className="relative order-2 lg:order-1">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="/images/experiences/conference.png"
                  alt="Food Arabia Conference"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
                {/* Play button */}
                <button
                  onClick={() => openModal("programme")}
                  className="absolute inset-0 flex items-center justify-center group"
                  aria-label="View programme"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lg transition-transform group-hover:scale-110">
                    <ArrowRight className="h-6 w-6" />
                  </div>
                </button>
              </div>
            </div>

            {/* Right — content */}
            <div className="order-1 lg:order-2">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Conference Programme
                </span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-ink leading-tight text-balance mb-3">
                Ten themes shaping the future of food
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                Bringing together international experts, industry leaders, and policymakers across food safety, halal, AI, and sustainable agriculture.
              </p>

              {/* Theme tags — clean chips */}
              <div className="flex flex-wrap gap-2 mb-6">
                {programmeThemes.slice(0, 6).map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => openModal("programme")}
                    className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-ink/70 hover:border-brand hover:text-brand transition-colors"
                  >
                    {theme.name}
                  </button>
                ))}
                <button
                  onClick={() => openModal("programme")}
                  className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-brand hover:bg-brand hover:text-white transition-colors"
                >
                  +{programmeThemes.length - 6} more
                </button>
              </div>

              {/* Meta row */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground mb-6">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-brand" />
                  {siteConfig.eventDate}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-brand" />
                  {siteConfig.openingHours}
                </span>
                <span className="flex items-center gap-1.5">
                  <Mic2 className="h-3.5 w-3.5 text-brand" />
                  {programmeFormats.length} formats
                </span>
              </div>

              <button
                onClick={() => openModal("programme")}
                className="group inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
              >
                View Full Programme
                <span className="relative inline-flex h-5 w-5 items-center justify-center">
                  <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Full-width brochure download banner
export function BrochureBanner() {
  const { openModal } = useUI();
  return (
    <section className="relative w-full overflow-hidden">
      {/* Background image */}
      <div className="relative h-[240px] md:h-[280px]">
        <Image
          src="/images/event-film.png"
          alt="Food Arabia brochure"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/40" />

        {/* Content */}
        <div className="relative h-full flex items-center">
          <div className="px-6 lg:px-10 w-full">
            <div className="max-w-xl">
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand mb-2">
                Event Brochure
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white leading-tight text-balance mb-4">
                Your gateway to MENA&apos;s expansive food &amp; beverage markets
              </h2>
              <button
                onClick={() => openModal("brochure")}
                className="group inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
              >
                Download Event Brochure
                <span className="relative inline-flex h-5 w-5 items-center justify-center">
                  <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
