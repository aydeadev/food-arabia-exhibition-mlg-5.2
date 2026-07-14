"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight, Download, ChevronDown } from "lucide-react";
import { heroContent, siteConfig } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";

function useCountdown(targetISO: string) {
  const [timeLeft, setTimeLeft] = React.useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  React.useEffect(() => {
    const target = new Date(targetISO).getTime();
    const update = () => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins: Math.floor((diff % 3600000) / 60000),
        secs: Math.floor((diff % 60000) / 1000),
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [targetISO]);
  return timeLeft;
}

export function Hero() {
  const { openModal } = useUI();
  const [scrollY, setScrollY] = React.useState(0);
  const countdown = useCountdown(siteConfig.eventDateISO);

  React.useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Parallax — move background slightly slower than scroll
  const bgTransform = `translate3d(0, ${scrollY * 0.3}px, 0) scale(1.05)`;

  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full overflow-hidden bg-ink"
    >
      {/* Background image with parallax (poster fallback for cinematic video) */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0" style={{ transform: bgTransform, willChange: "transform" }}>
          <Image
            src="/images/hero-exhibition.png"
            alt="Food Arabia Exhibition hall"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        {/* gradient overlay — strengthened left side for text readability */}
        <div className="absolute inset-0 hero-overlay" aria-hidden />
        {/* extra dark vignette behind text block */}
        <div
          className="absolute inset-0"
          aria-hidden
          style={{
            background:
              "linear-gradient(95deg, rgba(20,19,15,0.85) 0%, rgba(20,19,15,0.55) 35%, rgba(20,19,15,0.15) 60%, transparent 80%)",
          }}
        />
        {/* deep red tint for brand warmth */}
        <div
          className="absolute inset-0 opacity-20 mix-blend-multiply"
          style={{ background: "radial-gradient(ellipse at 30% 50%, rgba(192,0,0,0.4), transparent 60%)" }}
          aria-hidden
        />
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

          {/* Live countdown */}
          <div
            className="mt-7 flex items-center gap-3 animate-soft-rise"
            style={{ animationDelay: "0.45s" }}
          >
            <div className="text-[10px] uppercase tracking-[0.18em] text-white/50 mr-1 hidden sm:block">
              Starts in
            </div>
            {[
              { label: "Days", value: countdown.days },
              { label: "Hours", value: countdown.hours },
              { label: "Mins", value: countdown.mins },
              { label: "Secs", value: countdown.secs },
            ].map((unit, i) => (
              <React.Fragment key={unit.label}>
                {i > 0 && <span className="text-white/30 text-sm">:</span>}
                <div className="flex flex-col items-center min-w-[44px]">
                  <div className="font-display text-2xl font-bold text-white tabular-nums tracking-tight">
                    {String(unit.value).padStart(2, "0")}
                  </div>
                  <div className="text-[9px] uppercase tracking-wide text-white/50">{unit.label}</div>
                </div>
              </React.Fragment>
            ))}
          </div>

          <div
            className="mt-9 flex flex-col sm:flex-row gap-3 animate-soft-rise"
            style={{ animationDelay: "0.5s" }}
          >
            <Button
              size="lg"
              onClick={() => openModal("visitor")}
              className="bg-brand text-white hover:bg-brand-dark font-semibold shadow-lg shadow-brand/20 group"
            >
              {heroContent.primaryCta}
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => openModal("exhibitor")}
              className="border-white/30 bg-white/5 text-white hover:bg-white hover:text-ink backdrop-blur-sm font-semibold transition-colors"
            >
              {heroContent.secondaryCta}
            </Button>
            <button
              onClick={() => openModal("brochure")}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white transition-colors px-2 py-2 sm:self-center group"
            >
              <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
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
