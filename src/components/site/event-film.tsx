"use client";

import * as React from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";

export function EventFilm() {
  const [open, setOpen] = React.useState(false);

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-frame container-px">
        <SectionHeading
          eyebrow="Event Film"
          title="See what a Food Arabia edition looks like"
          description="A short look at the atmosphere, the exhibitors, the programme, and the business meetings that define a Food Arabia edition."
        />

        <div className="mt-12 relative group cursor-pointer" onClick={() => setOpen(true)}>
          <div className="relative aspect-[21/9] md:aspect-[21/8] overflow-hidden rounded-xl bg-ink">
            <Image
              src="/images/event-film.png"
              alt="Food Arabia event film"
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-ink/20" />

            {/* Play button with pulse ring */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <span className="absolute inset-0 rounded-full bg-brand/60 animate-pulse-ring" />
                <button
                  className="relative flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-brand text-white shadow-2xl transition-transform duration-300 group-hover:scale-110"
                  aria-label="Play event film"
                >
                  <Play className="h-7 w-7 md:h-8 md:w-8 fill-white ml-0.5" />
                </button>
              </div>
            </div>

            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-white/70 mb-1">
                    Food Arabia Exhibition
                  </div>
                  <div className="font-display text-lg md:text-2xl font-bold text-white">
                    The 2026 edition — a preview
                  </div>
                </div>
                <div className="hidden md:flex items-center gap-1.5 text-xs text-white/60">
                  <span className="rounded border border-white/30 px-1.5 py-0.5">1:24</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-5 text-center text-sm text-muted-foreground max-w-xl mx-auto">
          The full event film will be released closer to the exhibition. The
          image above is a preview still from the production.
        </p>
      </div>

      {/* Video modal — graceful fallback (no real video yet) */}
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 backdrop-blur-sm p-4"
          onClick={() => setOpen(false)}
        >
          <button
            className="absolute top-5 right-5 text-white/70 hover:text-white"
            onClick={() => setOpen(false)}
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="relative w-full max-w-4xl aspect-video rounded-lg overflow-hidden bg-ink">
            <Image
              src="/images/event-film.png"
              alt="Event film preview"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <p className="font-display text-xl md:text-2xl font-bold text-white mb-2">
                Event film coming soon
              </p>
              <p className="text-sm text-white/70 max-w-md">
                The official Food Arabia event film is in production. Register
                to be notified when it is released.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
