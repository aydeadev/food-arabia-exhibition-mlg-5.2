"use client";

import * as React from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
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
  const reduce = useReducedMotion();

  React.useEffect(() => {
    setMounted(true);
  }, []);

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
      <style>{`
        @keyframes scroll-line {
          0% { transform: scaleY(0); transform-origin: top; }
          45% { transform: scaleY(1); transform-origin: top; }
          55% { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }
      `}</style>

      {/* ─── Background Media: ambient video (static poster for reduced motion) ─── */}
      <div className="absolute inset-0">
        {reduce ? (
          <Image
            src="/images/hero-exhibition.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/images/hero-exhibition.png"
            className="h-full w-full object-cover"
            aria-hidden
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
        )}
        {/* Overlay — tuned for a moving backdrop */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(20,19,15,0.5) 0%, rgba(20,19,15,0.55) 40%, rgba(20,19,15,0.78) 75%, rgba(20,19,15,0.92) 100%)",
          }}
          aria-hidden
        />
      </div>

      {/* ─── Center: Logo + Rotating Phrases ─── */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6">
        <div
          className="mb-10 transition-all duration-1000"
          style={{
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(12px)",
          }}
        >
          <Image
            src="/food-arabia-logo-white.png"
            alt="Food Arabia Exhibition"
            width={320}
            height={186}
            priority
          />
        </div>

        <div className="relative h-[100px] md:h-[140px] w-full max-w-4xl flex items-center justify-center">
          {rotatingPhrases.map((phrase, i) => {
            const isActive = i === phraseIndex;
            const isPrev =
              i < phraseIndex ||
              (i === rotatingPhrases.length - 1 && phraseIndex === 0);
            return (
              <p
                key={i}
                className="font-display font-bold text-white absolute inset-0 flex items-center justify-center text-center text-balance px-4"
                style={{
                  fontSize: "clamp(1.25rem, 3.5vw, 2.5rem)",
                  lineHeight: 1.3,
                  letterSpacing: "-0.02em",
                  opacity: isActive ? 1 : 0,
                  transform: isActive
                    ? "translateY(0)"
                    : isPrev
                      ? "translateY(-24px)"
                      : "translateY(24px)",
                  transition:
                    "opacity 0.9s cubic-bezier(0.22,1,0.36,1), transform 0.9s cubic-bezier(0.22,1,0.36,1)",
                }}
              >
                {phrase}
              </p>
            );
          })}
        </div>
      </div>

      {/* ─── Bottom: Countdown + Date/Venue ─── */}
      <div className="relative z-10 pb-10 md:pb-12">
        <div className="px-6 lg:px-10">
          <div className="mx-auto max-w-4xl">
            <div className="h-px w-full bg-white/10 mb-8" />

            <div className="grid grid-cols-3 items-center gap-4">
              <div className="text-right">
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/50 mb-1">
                  Date
                </div>
                <div className="font-display text-sm md:text-base font-semibold text-white">
                  {siteConfig.eventDate}
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 md:gap-3">
                {[
                  { label: "Days", value: countdown.days },
                  { label: "Hrs", value: countdown.hours },
                  { label: "Min", value: countdown.mins },
                  { label: "Sec", value: countdown.secs },
                ].map((unit, i) => (
                  <React.Fragment key={unit.label}>
                    {i > 0 && (
                      <span className="font-display text-lg md:text-xl font-bold text-white/30">
                        :
                      </span>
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

              <div className="text-left">
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/50 mb-1">
                  Venue
                </div>
                <div className="font-display text-sm md:text-base font-semibold text-white">
                  {siteConfig.venue}
                </div>
              </div>
            </div>

            <div className="flex justify-center mt-10">
              <div
                className="w-px h-8 bg-white/30"
                style={{ animation: "scroll-line 2s ease-in-out infinite" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}