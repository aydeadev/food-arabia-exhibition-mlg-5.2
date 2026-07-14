"use client";

import * as React from "react";
import Image from "next/image";
import { siteConfig } from "@/lib/content";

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
  const countdown = useCountdown(siteConfig.eventDateISO);
  const [phraseIndex, setPhraseIndex] = React.useState(0);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  // Slower rotation — 4.5s per phrase for a cinematic feel
  React.useEffect(() => {
    if (!mounted) return;
    const id = setInterval(() => {
      setPhraseIndex((i) => (i + 1) % rotatingPhrases.length);
    }, 4500);
    return () => clearInterval(id);
  }, [mounted]);

  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full overflow-hidden bg-ink flex flex-col"
    >
      {/* Background image */}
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
              "linear-gradient(180deg, rgba(20,19,15,0.55) 0%, rgba(20,19,15,0.6) 50%, rgba(20,19,15,0.85) 100%)",
          }}
          aria-hidden
        />
      </div>

      {/* Center — big logo + rotating phrases */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6">
        {/* Big logo */}
        <div
          className={`mb-10 transition-all duration-1000 ${
            mounted ? "opacity-100 scale-100" : "opacity-0 scale-90"
          }`}
        >
          <Image
            src="/food-arabia-logo-white.png"
            alt="Food Arabia Exhibition"
            width={320}
            height={186}
            priority
          />
        </div>

        {/* Rotating phrases — fixed height container to prevent underlap */}
        <div className="relative h-[60px] md:h-[80px] w-full max-w-3xl flex items-center justify-center overflow-hidden">
          {rotatingPhrases.map((phrase, i) => {
            const isActive = i === phraseIndex;
            const isPrev = i < phraseIndex || (i === rotatingPhrases.length - 1 && phraseIndex === 0);
            return (
              <p
                key={i}
                className="font-display font-bold text-white absolute inset-0 flex items-center justify-center text-center text-balance transition-all duration-1000 ease-in-out"
                style={{
                  fontSize: "clamp(1.25rem, 3.5vw, 2.5rem)",
                  lineHeight: 1.2,
                  letterSpacing: "-0.02em",
                  opacity: isActive ? 1 : 0,
                  transform: isActive
                    ? "translateY(0)"
                    : isPrev
                      ? "translateY(-30px)"
                      : "translateY(30px)",
                }}
              >
                {phrase}
              </p>
            );
          })}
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
