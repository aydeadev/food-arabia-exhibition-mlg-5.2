"use client";

import * as React from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Play,
  X,
  Calendar,
  Clock,
  Mic2,
} from "lucide-react";
import { programmeThemes, programmeFormats, siteConfig } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";

export function ProgrammePreview() {
  const { openModal } = useUI();
  const [videoOpen, setVideoOpen] = React.useState(false);

  return (
    <section
      id="programme"
      className="py-20 md:py-28 bg-background scroll-mt-32"
    >
      <div className="mx-auto max-w-frame container-px">
        {/* Section heading — left-aligned */}
        <div className="max-w-2xl mb-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="h-px w-8 bg-brand" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              Conference Programme
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-ink leading-[1.08] text-balance">
            Ten themes shaping the future of food
          </h2>
        </div>

        {/* Full-width 16:9 video player — pointy corners, bg-ink */}
        <div
          className="relative group cursor-pointer"
          onClick={() => setVideoOpen(true)}
          role="button"
          aria-label="Play conference film preview"
        >
          <div className="relative aspect-video overflow-hidden bg-ink">
            <Image
              src="/images/experiences/conference.png"
              alt="Food Arabia Conference Programme"
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-ink/20" />

            {/* Play button with pulse-ring */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <span className="absolute inset-0 rounded-full bg-brand/60 animate-pulse-ring" />
                <div className="relative flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-brand text-white shadow-2xl transition-transform duration-300 group-hover:scale-110">
                  <Play className="h-7 w-7 md:h-8 md:w-8 fill-white ml-0.5" />
                </div>
              </div>
            </div>

            {/* Bottom overlay text */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/70 mb-1">
                Food Arabia 2026
              </div>
              <div className="font-display text-lg md:text-2xl font-bold text-white">
                Conference highlights
              </div>
            </div>
          </div>
        </div>

        {/* 2-column layout below video */}
        <div className="mt-10 grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Left — description + 6 theme chips (pointy) */}
          <div>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6">
              Bringing together international experts, industry leaders, and
              policymakers across food safety, halal, AI, and sustainable
              agriculture. A multi-day programme of keynotes, panels, and
              technical workshops.
            </p>
            <div className="flex flex-wrap gap-2">
              {programmeThemes.slice(0, 6).map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => openModal("programme")}
                  className="border border-border bg-card px-3 py-1.5 text-xs font-medium text-ink/70 hover:border-brand hover:text-brand transition-colors"
                >
                  {theme.name}
                </button>
              ))}
            </div>
          </div>

          {/* Right — meta row with left border divider + button */}
          <div className="md:border-l md:border-border md:pl-12">
            <div className="flex flex-col gap-3 mb-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 text-brand flex-shrink-0" />
                <span>{siteConfig.eventDate}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 text-brand flex-shrink-0" />
                <span>{siteConfig.openingHours}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mic2 className="h-4 w-4 text-brand flex-shrink-0" />
                <span>{programmeFormats.length} session formats</span>
              </div>
            </div>
            <button
              onClick={() => openModal("programme")}
              className="group inline-flex items-center gap-2 bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
            >
              View Full Programme
              <span className="relative inline-flex h-5 w-5 items-center justify-center">
                <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Video modal — "Conference film coming soon" + Register CTA */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 backdrop-blur-sm p-4"
          onClick={() => setVideoOpen(false)}
        >
          <button
            className="absolute top-5 right-5 text-white/70 hover:text-white transition-colors"
            onClick={() => setVideoOpen(false)}
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          <div
            className="relative w-full max-w-4xl aspect-video overflow-hidden bg-ink"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src="/images/experiences/conference.png"
              alt="Conference film preview"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <p className="font-display text-xl md:text-2xl font-bold text-white mb-2">
                Conference film coming soon
              </p>
              <p className="text-sm text-white/70 max-w-md mb-6">
                The official Food Arabia conference film is in production.
                Register to be notified when it is released.
              </p>
              <button
                onClick={() => {
                  setVideoOpen(false);
                  openModal("visitor");
                }}
                className="group inline-flex items-center gap-2 bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-white/90 transition-colors"
              >
                Register for updates
                <span className="relative inline-flex h-5 w-5 items-center justify-center">
                  <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// Full-width brochure download banner
export function BrochureBanner() {
  const { openModal } = useUI();
  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative h-[240px] md:h-[280px]">
        {/* Background image */}
        <Image
          src="/images/event-film.png"
          alt="Food Arabia brochure"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/40" />

        {/* Content */}
        <div className="relative h-full flex items-center">
          <div className="mx-auto max-w-frame container-px w-full">
            <div className="max-w-xl">
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand mb-2">
                Event Brochure
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white leading-tight text-balance mb-4">
                Your gateway to MENA&apos;s expansive food &amp; beverage markets
              </h2>
              <button
                onClick={() => openModal("brochure")}
                className="group inline-flex items-center gap-2 bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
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
