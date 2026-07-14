"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight, Download, ChevronDown } from "lucide-react";
import { heroContent, siteConfig } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";

export function Hero() {
  const { openModal } = useUI();

  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full overflow-hidden bg-ink"
    >
      {/* Background image (poster fallback for cinematic video) */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-exhibition.png"
          alt="Food Arabia Exhibition hall"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* gradient overlay — keeps left side readable, right side lighter */}
        <div className="absolute inset-0 hero-overlay" aria-hidden />
        {/* subtle bottom fade into next section */}
        <div
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background"
          aria-hidden
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-frame container-px flex min-h-[100svh] flex-col justify-center pt-32 pb-24">
        <div className="max-w-2xl">
          <div className="animate-soft-rise" style={{ animationDelay: "0.05s" }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90">
                {heroContent.eyebrow}
              </span>
            </div>
          </div>

          <h1
            className="mt-6 font-display font-bold text-white text-balance animate-soft-rise"
            style={{ animationDelay: "0.15s", fontSize: "clamp(2.5rem, 6vw, 5rem)", lineHeight: 1.02, letterSpacing: "-0.03em" }}
          >
            Food Arabia
            <br />
            <span className="text-brand">Exhibition</span>
          </h1>

          <p
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 text-pretty animate-soft-rise"
            style={{ animationDelay: "0.3s" }}
          >
            {heroContent.support}
          </p>

          <div
            className="mt-7 flex flex-wrap items-center gap-3 text-sm text-white/80 animate-soft-rise"
            style={{ animationDelay: "0.4s" }}
          >
            <span className="flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              {siteConfig.eventDate}
            </span>
            <span className="flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
              {siteConfig.venue}
            </span>
          </div>

          <div
            className="mt-9 flex flex-col sm:flex-row gap-3 animate-soft-rise"
            style={{ animationDelay: "0.5s" }}
          >
            <Button
              size="lg"
              onClick={() => openModal("visitor")}
              className="bg-brand text-white hover:bg-brand-dark font-semibold shadow-lg shadow-brand/20"
            >
              {heroContent.primaryCta}
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => openModal("exhibitor")}
              className="border-white/30 bg-white/5 text-white hover:bg-white hover:text-ink backdrop-blur-sm font-semibold"
            >
              {heroContent.secondaryCta}
            </Button>
            <button
              onClick={() => openModal("brochure")}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white transition-colors px-2 py-2 sm:self-center"
            >
              <Download className="h-4 w-4" />
              {heroContent.tertiaryCta}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-white/60">
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </div>
    </section>
  );
}
