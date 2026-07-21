"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { testimonials } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

const EASE = "cubic-bezier(0.22,1,0.36,1)";

export function QuotesSection() {
  const [active, setActive] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const reduce = useReducedMotion();
  const count = testimonials.length;
  const timer = React.useRef<number | null>(null);

  const start = React.useCallback(() => {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = window.setInterval(
      () => setActive((a) => (a + 1) % count),
      6000
    );
  }, [count]);

  // Auto-advance — paused on hover/focus and disabled for reduced motion
  React.useEffect(() => {
    if (reduce || paused || count <= 1) {
      if (timer.current) {
        window.clearInterval(timer.current);
        timer.current = null;
      }
      return;
    }
    start();
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [reduce, paused, count, start]);

  // Manual nav resets the timer so it doesn't swap right after a click
  const go = (i: number) => {
    setActive((i + count) % count);
    start();
  };

  if (count === 0) return null;

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="px-6 lg:px-10">
        <div className="mx-auto max-w-4xl">
          {/* Centered heading */}
          <Reveal>
            <div className="mb-12 text-center">
              <div className="mb-3 flex items-center justify-center gap-2">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Hear From The Industry
                </span>
                <span className="h-px w-8 bg-brand" />
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
                What participants say
              </h2>
            </div>
          </Reveal>

          {/* Carousel — pauses on hover/focus */}
          <Reveal>
            <div
              role="group"
              aria-roledescription="carousel"
              aria-label="Participant testimonials"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
            >
              {/* Stacked slides (grid overlap → height = tallest quote, no jump) */}
              <div className="grid">
                {testimonials.map((t, i) => {
                  const isActive = i === active;
                  return (
                    <blockquote
                      key={i}
                      aria-hidden={!isActive}
                      className="flex flex-col items-center px-2 text-center"
                      style={{
                        gridArea: "1 / 1",
                        opacity: isActive ? 1 : 0,
                        transform: isActive ? "none" : "translateY(10px)",
                        pointerEvents: isActive ? "auto" : "none",
                        transition: reduce
                          ? "none"
                          : `opacity 600ms ${EASE}, transform 600ms ${EASE}`,
                      }}
                    >
                      {/* Typographic anchor — oversized quote glyph (no badge) */}
                      <span
                        aria-hidden
                        className="mb-4 select-none font-serif text-6xl leading-none text-brand/20 md:text-7xl"
                      >
                        &ldquo;
                      </span>

                      <p className="max-w-3xl text-balance font-display text-2xl font-medium leading-[1.3] tracking-tight text-ink md:text-3xl">
                        {t.quote}
                      </p>

                      {/* Brand rule + attribution */}
                      <div className="mt-7 h-px w-8 bg-brand" aria-hidden />
                      <figcaption className="mt-4">
                        <div className="text-sm font-semibold text-ink">
                          {t.author}
                        </div>
                        <div className="mt-0.5 text-xs text-muted-foreground">
                          {t.role}
                        </div>
                      </figcaption>
                    </blockquote>
                  );
                })}
              </div>

              {/* Pointy controls */}
              {count > 1 && (
                <div className="mt-10 flex items-center justify-center gap-4">
                  <button
                    onClick={() => go(active - 1)}
                    aria-label="Previous quote"
                    className="flex h-10 w-10 items-center justify-center border border-border text-ink/60 transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <div className="flex items-center gap-2">
                    {testimonials.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => go(i)}
                        aria-label={`Go to quote ${i + 1}`}
                        aria-current={i === active}
                        className={cn(
                          "h-0.5 transition-all duration-300",
                          i === active
                            ? "w-8 bg-brand"
                            : "w-4 bg-border hover:bg-ink/40"
                        )}
                      />
                    ))}
                  </div>

                  <button
                    onClick={() => go(active + 1)}
                    aria-label="Next quote"
                    className="flex h-10 w-10 items-center justify-center border border-border text-ink/60 transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </Reveal>

          <p className="mt-12 text-center text-[11px] text-muted-foreground">
            Testimonials reflect industry perspectives on regional food trade platforms.
          </p>
        </div>
      </div>
    </section>
  );
}