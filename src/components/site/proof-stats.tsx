"use client";

import * as React from "react";
import Image from "next/image";
import { proofStats } from "@/lib/content";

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

// Images that swap in the media panel
const swapImages = [
  { src: "/images/experiences/conference.png", label: "Conference" },
  { src: "/images/experiences/demonstrations.png", label: "Live Demos" },
  { src: "/images/experiences/matchmaking.png", label: "B2B Matchmaking" },
  { src: "/images/experiences/pavilions.png", label: "Country Pavilions" },
];

export function ProofStats() {
  const [activeImage, setActiveImage] = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(() => {
      setActiveImage((i) => (i + 1) % swapImages.length);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="py-20 md:py-28 bg-ink text-white overflow-hidden">
      <div className="px-6 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left — media */}
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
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
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
              </div>
              {/* Indicator dots */}
              <div className="flex justify-center gap-2 mt-4">
                {swapImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === activeImage ? "w-8 bg-brand" : "w-1.5 bg-white/30"
                    }`}
                    aria-label={`View image ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Right — stats */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Expected at the 2026 edition
                </span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-balance mb-2">
                A focused trade audience and international exhibition floor
              </h2>
              <p className="text-sm text-white/55 mb-8 max-w-md">
                Figures below are organiser targets for the inaugural edition.
              </p>

              <div className="grid grid-cols-2 gap-px bg-white/10 rounded-xl overflow-hidden border border-white/10">
                {proofStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-ink p-5 md:p-6 hover:bg-white/[0.03] transition-colors"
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
