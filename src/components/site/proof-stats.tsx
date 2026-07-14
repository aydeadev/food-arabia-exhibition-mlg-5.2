"use client";

import * as React from "react";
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

  // Parse leading number from strings like "20,000+"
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
      // ease-out cubic
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, target, isValidNum]);

  if (!isValidNum) {
    return <span ref={ref}>{value}</span>;
  }
  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export function ProofStats() {
  return (
    <section className="bg-ink text-white py-16 md:py-20 grain">
      <div className="mx-auto max-w-frame container-px">
        <div className="max-w-2xl mb-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="h-px w-8 bg-brand" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              Expected at the 2026 edition
            </span>
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-balance">
            A focused trade audience and international exhibition floor
          </h2>
          <p className="mt-3 text-sm text-white/65 max-w-xl">
            Figures below represent the organiser&apos;s targets for the inaugural
            edition and will be verified against actual attendance after the event.
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-lg overflow-hidden border border-white/10">
          {proofStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-ink p-6 md:p-8 flex flex-col justify-between min-h-[160px] hover:bg-white/[0.03] transition-colors"
            >
              <div className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
                <AnimatedNumber value={stat.value} />
              </div>
              <div className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-[11px] text-white/40">
          All figures shown are pre-event targets. Verified post-show data will
          be published in the post-show report.
        </p>
      </div>
    </section>
  );
}
