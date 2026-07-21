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
import { Reveal } from "./reveal";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const SMOOTH = "cubic-bezier(0.22,1,0.36,1)";

export function ProgrammePreview() {
  const { openModal } = useUI();
  const [videoOpen, setVideoOpen] = React.useState(false);

  return (
    <section
      id="programme"
      className="scroll-mt-32 bg-background py-20 md:py-28"
    >
      <div className="container-px mx-auto max-w-frame">
        {/* Heading */}
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-px w-8 bg-brand" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                Conference Programme
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-ink text-balance md:text-4xl lg:text-[2.75rem]">
              Ten themes shaping the future of food
            </h2>
          </div>
        </Reveal>

        {/* Full-width video poster — clean at rest; control reveals on hover */}
        <Reveal>
          <div
            className="group relative cursor-pointer"
            onClick={() => setVideoOpen(true)}
            role="button"
            tabIndex={0}
            aria-label="Play conference film preview"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setVideoOpen(true);
              }
            }}
          >
            <div className="relative aspect-video overflow-hidden bg-ink">
              <Image
                src="/images/experiences/conference.png"
                alt="Food Arabia Conference Programme"
                fill
                sizes="100vw"
                className="object-cover"
              />

              {/* Rest gradient (always visible — caption + cue legibility) */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-ink/30"
                aria-hidden
              />
              {/* Hover gradient — crossfades in via opacity (smooth both ways) */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/45 to-ink/55 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ transitionTimingFunction: SMOOTH }}
                aria-hidden
              />

              {/* Center play control — HIDDEN at rest, reveals on hover (red, on-family) */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span
                  className="flex h-16 w-16 scale-95 items-center justify-center bg-brand text-white opacity-0 shadow-xl transition-all duration-500 group-hover:scale-100 group-hover:opacity-100 md:h-20 md:w-20"
                  style={{ transitionTimingFunction: SMOOTH }}
                >
                  <Play className="ml-0.5 h-6 w-6 fill-white md:h-7 md:w-7" />
                </span>
              </div>

              {/* Bottom row — caption (left) + quiet play cue (right, the rest-state affordance) */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-8">
                <div>
                  <div className="mb-1 text-[10px] uppercase tracking-[0.2em] text-white/70">
                    Food Arabia 2026
                  </div>
                  <div className="font-display text-lg font-bold text-white md:text-2xl">
                    Conference highlights
                  </div>
                </div>
                <span aria-hidden className="inline-flex shrink-0 items-center gap-2.5">
                  <span
                    className="flex h-9 w-9 items-center justify-center border border-white/60 text-white transition-colors duration-500 group-hover:border-brand group-hover:bg-brand"
                    style={{ transitionTimingFunction: SMOOTH }}
                  >
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-white" />
                  </span>
                  <span className="hidden text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80 transition-colors duration-500 group-hover:text-white sm:inline">
                    Watch the film
                  </span>
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Two columns below the video */}
        <Reveal delay={0.1}>
          <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-12">
            {/* Left — description + static theme tags (hairline-only, read as tags not buttons) */}
            <div>
              <p className="mb-6 text-sm leading-relaxed text-muted-foreground md:text-base">
                Bringing together international experts, industry leaders, and
                policymakers across food safety, halal, AI, and sustainable
                agriculture. A multi-day programme of keynotes, panels, and
                technical workshops.
              </p>
              <div className="flex flex-wrap gap-2">
                {programmeThemes.slice(0, 6).map((theme) => (
                  <span
                    key={theme.id}
                    className="border border-border px-3 py-1.5 text-xs font-medium text-ink/70"
                  >
                    {theme.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Right — meta + CTA */}
            <div className="md:border-l md:border-border md:pl-12">
              <div className="mb-6 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 flex-shrink-0 text-brand" />
                  <span>{siteConfig.eventDate}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 flex-shrink-0 text-brand" />
                  <span>{siteConfig.openingHours}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mic2 className="h-4 w-4 flex-shrink-0 text-brand" />
                  <span>{programmeFormats.length} session formats</span>
                </div>
              </div>
              <button
                onClick={() => openModal("programme")}
                className="group inline-flex items-center gap-2 bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                View Full Programme
                <span className="relative inline-flex h-5 w-5 items-center justify-center">
                  <ArrowUpRight className="absolute h-4 w-4 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Video modal — shared Dialog (Esc + scroll-lock + focus-trap) */}
      <Dialog open={videoOpen} onOpenChange={setVideoOpen}>
        <DialogContent
          showCloseButton={false}
          className="!rounded-none !p-0 overflow-hidden border-ink/40 bg-ink sm:!max-w-4xl"
        >
          <div className="relative aspect-video w-full overflow-hidden bg-ink">
            <Image
              src="/images/experiences/conference.png"
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, 896px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-ink/60" aria-hidden />

            <button
              onClick={() => setVideoOpen(false)}
              aria-label="Close"
              className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center bg-ink/40 text-white backdrop-blur-sm transition-colors hover:bg-brand"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <DialogTitle className="font-display text-xl font-bold text-white md:text-2xl">
                Conference film coming soon
              </DialogTitle>
              <DialogDescription className="mt-2 max-w-md text-sm text-white/70">
                The official Food Arabia conference film is in production.
                Register to be notified when it is released.
              </DialogDescription>
              <button
                onClick={() => {
                  setVideoOpen(false);
                  openModal("visitor");
                }}
                className="group mt-6 inline-flex items-center gap-2 bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-white/90"
              >
                Register for updates
                <span className="relative inline-flex h-5 w-5 items-center justify-center">
                  <ArrowUpRight className="absolute h-4 w-4 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}

// Full-width brochure download banner — brand panel + real white logo (no photo)
export function BrochureBanner() {
  const { openModal } = useUI();
  return (
    <section className="relative w-full overflow-hidden bg-ink">
      {/* Brand-red glow on the right (echoes the stats dark beat) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 85% 50%, rgba(192,0,0,0.30), transparent 70%)",
        }}
        aria-hidden
      />
      {/* Top hairline accent (ties this dark band to the stats dark band) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(192,0,0,0.5), transparent)",
        }}
        aria-hidden
      />

      <div className="relative z-10 h-[240px] md:h-[280px]">
        <div className="container-px mx-auto flex h-full max-w-frame items-center">
          <Reveal className="w-full">
            <div className="flex w-full flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-10">
              {/* Left — copy + CTA */}
              <div className="max-w-xl">
                <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Event Brochure
                </div>
                <h2 className="mb-4 font-display text-2xl font-bold leading-tight text-white text-balance md:text-3xl">
                  Your gateway to MENA&apos;s expansive food &amp; beverage markets
                </h2>
                <button
                  onClick={() => openModal("brochure")}
                  className="group inline-flex items-center gap-2 bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
                >
                  Download Event Brochure
                  <span className="relative inline-flex h-5 w-5 items-center justify-center">
                    <ArrowUpRight className="absolute h-4 w-4 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </button>
              </div>

              {/* Right — real white logo + label (desktop only) */}
              <div className="hidden shrink-0 items-center md:flex md:border-l md:border-white/15 md:pl-10 lg:pl-14">
                <div className="flex flex-col items-center text-center">
                  <Image
                    src="/food-arabia-logo-white.png"
                    alt="Food Arabia Exhibition"
                    width={320}
                    height={186}
                    className="h-auto w-[150px] lg:w-[180px]"
                  />
                  <span className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
                    Exhibition 2026
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}