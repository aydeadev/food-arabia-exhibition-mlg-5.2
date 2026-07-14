"use client";

import * as React from "react";
import Image from "next/image";
import { siteConfig } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";

const rotatingPhrases = [
  "Connecting the food value chain",
  "Where global business meets regional opportunity",
  "Discover. Source. Connect.",
  "The future of food in MENA",
];

function useCountdown(targetISO: string) {
  const [time, setTime] = React.useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  React.useEffect(() => {
    const target = new Date(targetISO).getTime();
    const update = () => {
      const diff = Math.max(0, target - Date.now());
      setTime({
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
  return time;
}

export function Hero() {
  const { openModal } = useUI();
  const countdown = useCountdown(siteConfig.eventDateISO);
  const [phraseIndex, setPhraseIndex] = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(() => {
      setPhraseIndex((i) => (i + 1) % rotatingPhrases.length);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full overflow-hidden bg-ink flex flex-col"
    >
      {/* Background image (poster for video) */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-exhibition.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Dark overlay for text readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(20,19,15,0.5) 0%, rgba(20,19,15,0.55) 50%, rgba(20,19,15,0.85) 100%)",
          }}
          aria-hidden
        />
      </div>

      {/* Center — rotating phrases */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-6">
        <div className="text-center max-w-4xl">
          {/* Brand mark */}
          <div className="mb-8 animate-soft-rise">
            <Image
              src="/food-arabia-logo-white.png"
              alt="Food Arabia Exhibition"
              width={120}
              height={120}
              className="mx-auto"
              priority
            />
          </div>

          {/* Rotating phrases */}
          <div className="relative h-[80px] md:h-[100px] overflow-hidden">
            {rotatingPhrases.map((phrase, i) => (
              <h1
                key={i}
                className={`font-display font-bold text-white absolute inset-0 flex items-center justify-center text-balance transition-all duration-700 ${
                  i === phraseIndex
                    ? "opacity-100 translate-y-0"
                    : i < phraseIndex
                      ? "opacity-0 -translate-y-8"
                      : "opacity-0 translate-y-8"
                }`}
                style={{
                  fontSize: "clamp(1.5rem, 4vw, 3rem)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em",
                }}
              >
                {phrase}
              </h1>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center animate-soft-rise" style={{ animationDelay: "0.3s" }}>
            <Button
              size="lg"
              onClick={() => openModal("visitor")}
              className="bg-brand text-white hover:bg-brand-dark font-semibold shadow-lg shadow-brand/20"
            >
              Register to Visit
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => openModal("exhibitor")}
              className="border-white/30 bg-white/5 text-white hover:bg-white hover:text-ink backdrop-blur-sm font-semibold"
            >
              Book a Stand
            </Button>
            <button
              onClick={() => openModal("brochure")}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 hover:text-white transition-colors px-2 py-2"
            >
              <Download className="h-4 w-4" />
              Download Brochure
            </button>
          </div>
        </div>
      </div>

      {/* Bottom — countdown with date/venue flanking */}
      <div className="relative z-10 pb-10 md:pb-12">
        <div className="px-6 lg:px-10">
          <div className="mx-auto max-w-4xl">
            <div className="grid grid-cols-3 items-center gap-4">
              {/* Left — date */}
              <div className="text-right">
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/50 mb-1">
                  Date
                </div>
                <div className="font-display text-sm md:text-base font-semibold text-white">
                  {siteConfig.eventDate}
                </div>
              </div>

              {/* Center — countdown */}
              <div className="flex items-center justify-center gap-2 md:gap-3">
                {[
                  { label: "Days", value: countdown.days },
                  { label: "Hrs", value: countdown.hours },
                  { label: "Min", value: countdown.mins },
                  { label: "Sec", value: countdown.secs },
                ].map((unit, i) => (
                  <React.Fragment key={unit.label}>
                    {i > 0 && (
                      <span className="font-display text-lg md:text-xl font-bold text-white/30">:</span>
                    )}
                    <div className="flex flex-col items-center">
                      <div className="font-display text-xl md:text-3xl font-bold text-white tabular-nums leading-none">
                        {String(unit.value).padStart(2, "0")}
                      </div>
                      <div className="text-[8px] md:text-[9px] uppercase tracking-wide text-white/40 mt-1">
                        {unit.label}
                      </div>
                    </div>
                  </React.Fragment>
                ))}
              </div>

              {/* Right — venue */}
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/50 mb-1">
                  Venue
                </div>
                <div className="font-display text-sm md:text-base font-semibold text-white">
                  {siteConfig.venue}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
