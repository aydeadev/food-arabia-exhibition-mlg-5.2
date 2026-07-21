"use client";

import * as React from "react";
import Image from "next/image";
import { proofStats } from "@/lib/content";
import { Reveal } from "./reveal";

function AnimatedNumber({ value }: { value: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const match = value.match(/^([\d,]+)(.*)$/);
  const numStr = match?.[1] ?? value;
  const suffix = match?.[2] ?? "";
  const target = parseInt(numStr.replace(/,/g, ""), 10);
  const isValidNum = !isNaN(target);

  const [display, setDisplay] = React.useState(0);
  React.useEffect(() => {
    if (!visible || !isValidNum) return;
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, target, isValidNum]);

  if (!isValidNum) return <span ref={ref}>{value}</span>;
  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString()}{suffix}
    </span>
  );
}

const swapImages = [
  { src: "/images/experiences/conference.png", label: "Conference" },
  { src: "/images/experiences/demonstrations.png", label: "Live Demos" },
  { src: "/images/experiences/matchmaking.png", label: "B2B Matchmaking" },
  { src: "/images/experiences/pavilions.png", label: "Country Pavilions" },
];

export function ProofStats() {
  const [activeImage, setActiveImage] = React.useState(0);
  const intervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null);

  // Start (or restart) the rotation — used on mount and after manual dot clicks
  const startRotation = React.useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActiveImage((i) => (i + 1) % swapImages.length);
    }, 4000);
  }, []);

  React.useEffect(() => {
    startRotation();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [startRotation]);

  // Manual selection resets the timer so the image doesn't swap right after clicking
  const handleDotClick = (i: number) => {
    setActiveImage(i);
    startRotation();
  };

  return (
    <section className="relative py-20 md:py-28 bg-ink text-white overflow-hidden">
      {/* Creative background — red gradient glow on left side */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          background:
            "radial-gradient(ellipse at 15% 50%, rgba(192,0,0,0.4), transparent 50%)",
        }}
        aria-hidden
      />
      {/* Subtle top red accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(192,0,0,0.5), transparent)",
        }}
        aria-hidden
      />

      <div className="relative px-6 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left — media (pointy corners, fades into background on right) */}
            <Reveal>
              <div className="relative">
                <div className="relative aspect-[4/3] overflow-hidden">
                  {swapImages.map((img, i) => (
                    <Image
                      key={i}
                      src={img.src}
                      alt={img.label}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className={`object-cover transition-opacity duration-1000 ${
                        i === activeImage ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}
                  {/* Fade into background on the right side */}
                  <div
                    className="absolute inset-y-0 right-0 w-1/3 pointer-events-none"
                    style={{
                      background: "linear-gradient(to right, transparent, #14130F)",
                    }}
                    aria-hidden
                  />
                </div>
                {/* Indicator dots */}
                <div className="flex justify-center gap-2 mt-4">
                  {swapImages.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => handleDotClick(i)}
                      className={`h-1.5 rounded-full transition-all ${
                        i === activeImage ? "w-8 bg-brand" : "w-1.5 bg-white/30"
                      }`}
                      aria-label={`View image ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Right — stats */}
            <div>
              <Reveal delay={0.1}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="h-px w-8 bg-brand" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                    Expected at the 2026 edition
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.15}>
                <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-balance mb-2">
                  A focused trade audience and international exhibition floor
                </h2>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="text-sm text-white/55 mb-8 max-w-md">
                  Figures below are organiser targets for the inaugural edition.
                </p>
              </Reveal>

              <Reveal delay={0.25}>
                <div className="grid grid-cols-2 gap-px bg-white/10 overflow-hidden border border-white/10">
                  {proofStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-ink p-5 md:p-6 hover:bg-brand/5 transition-colors"
                    >
                      <div className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
                        <AnimatedNumber value={stat.value} />
                      </div>
                      <div className="mt-2 text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}