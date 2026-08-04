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
  Volume2,
  VolumeX,
  RotateCcw,
} from "lucide-react";
import { programmeThemes, programmeFormats, siteConfig } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";
import { Reveal } from "./reveal";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

const SMOOTH = "cubic-bezier(0.22,1,0.36,1)";

export function ProgrammePreview() {
  const { openModal } = useUI();
  const [videoOpen, setVideoOpen] = React.useState(false);

  // Two-clip player state
  const v1Ref = React.useRef<HTMLVideoElement>(null);
  const v2Ref = React.useRef<HTMLVideoElement>(null);
  const [seg, setSeg] = React.useState<1 | 2>(1);
  const [done, setDone] = React.useState(false);
  const [muted, setMuted] = React.useState(true);

  // Start clip 1 when the modal opens
  React.useEffect(() => {
    if (!videoOpen) return;
    const v1 = v1Ref.current;
    const v2 = v2Ref.current;
    if (!v1 || !v2) return;
    v1.muted = muted;
    v2.muted = muted;
    v1.currentTime = 0;
    v2.currentTime = 0;
    setSeg(1);
    setDone(false);
    v1.play()?.catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoOpen]);

  // Keep both clips in sync with the mute toggle
  React.useEffect(() => {
    if (v1Ref.current) v1Ref.current.muted = muted;
    if (v2Ref.current) v2Ref.current.muted = muted;
  }, [muted]);

  const activeVideo = () => (seg === 1 ? v1Ref.current : v2Ref.current);

  const togglePlay = () => {
    const v = activeVideo();
    if (!v || done) return;
    if (v.paused) v.play()?.catch(() => {});
    else v.pause();
  };

  const replay = () => {
    const v1 = v1Ref.current;
    const v2 = v2Ref.current;
    if (!v1 || !v2) return;
    v1.currentTime = 0;
    v2.currentTime = 0;
    setDone(false);
    setSeg(1);
    v1.play()?.catch(() => {});
  };

  return (
    <section id="programme" className="scroll-mt-32 bg-background py-20 md:py-28">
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
            aria-label="Play exhibition walkthrough film"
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
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-ink/30"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/45 to-ink/55 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ transitionTimingFunction: SMOOTH }}
                aria-hidden
              />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span
                  className="flex h-16 w-16 scale-95 items-center justify-center bg-brand text-white opacity-0 shadow-xl transition-all duration-500 group-hover:scale-100 group-hover:opacity-100 md:h-20 md:w-20"
                  style={{ transitionTimingFunction: SMOOTH }}
                >
                  <Play className="ml-0.5 h-6 w-6 fill-white md:h-7 md:w-7" />
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-8">
                <div>
                  <div className="mb-1 text-[10px] uppercase tracking-[0.2em] text-white/70">
                    Food Arabia 2026
                  </div>
                  <div className="font-display text-lg font-bold text-white md:text-2xl">
                    Exhibition walkthrough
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

      {/* Film modal — real two-clip player */}
      <Dialog open={videoOpen} onOpenChange={setVideoOpen}>
        <DialogContent
          showCloseButton={false}
          className="!rounded-none !p-0 overflow-hidden border-ink/40 bg-ink sm:!max-w-4xl"
        >
          <DialogTitle className="sr-only">Exhibition walkthrough film</DialogTitle>

          <div
            className="relative aspect-video w-full cursor-pointer overflow-hidden bg-ink"
            onClick={togglePlay}
          >
            {/* Clip 1 */}
            <video
              ref={v1Ref}
              muted
              playsInline
              preload="auto"
              onEnded={() => {
                setSeg(2);
                v2Ref.current?.play()?.catch(() => {});
              }}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                seg === 1 ? "opacity-100" : "opacity-0"
              }`}
            >
              <source src="/videos/programme-1.mp4" type="video/mp4" />
            </video>
            {/* Clip 2 (continues clip 1) */}
            <video
              ref={v2Ref}
              muted
              playsInline
              preload="auto"
              onEnded={() => setDone(true)}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                seg === 2 ? "opacity-100" : "opacity-0"
              }`}
            >
              <source src="/videos/programme-2.mp4" type="video/mp4" />
            </video>

            {/* Top scrim for controls */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ink/60 to-transparent"
              aria-hidden
            />

            {/* Controls: mute + close */}
            <div className="absolute right-3 top-3 z-20 flex gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setMuted((m) => !m);
                }}
                aria-label={muted ? "Unmute" : "Mute"}
                className="flex h-9 w-9 items-center justify-center bg-ink/40 text-white backdrop-blur-sm transition-colors hover:bg-brand"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setVideoOpen(false);
                }}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center bg-ink/40 text-white backdrop-blur-sm transition-colors hover:bg-brand"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Caption */}
            <div className="pointer-events-none absolute bottom-3 left-4 z-10 text-[10px] uppercase tracking-[0.2em] text-white/70">
              Food Arabia 2026 · Exhibition walkthrough
            </div>

            {/* Replay overlay when the film finishes */}
            {done && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-ink/50">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    replay();
                  }}
                  className="group flex h-16 w-16 items-center justify-center bg-brand text-white shadow-xl transition-transform duration-300 hover:scale-105 md:h-20 md:w-20"
                  aria-label="Replay film"
                >
                  <RotateCcw className="h-6 w-6 md:h-7 md:w-7" />
                </button>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80">
                  Replay walkthrough
                </span>
              </div>
            )}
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
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 85% 50%, rgba(192,0,0,0.30), transparent 70%)",
        }}
        aria-hidden
      />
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