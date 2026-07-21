"use client";

import * as React from "react";
import { participatingCountries } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";

// ISO 3166-1 alpha-2 codes → proper rectangular flag images
const countryCodes: Record<string, string> = {
  Algeria: "dz",
  Morocco: "ma",
  Tunisia: "tn",
  Egypt: "eg",
  "United Arab Emirates": "ae",
  "Saudi Arabia": "sa",
  Turkey: "tr",
  France: "fr",
  Italy: "it",
  Spain: "es",
  Brazil: "br",
  India: "in",
  China: "cn",
  Netherlands: "nl",
  Germany: "de",
};

const N = participatingCountries.length;
const TRIPLE = [...participatingCountries, ...participatingCountries, ...participatingCountries];
const START = N; // begin in the middle copy → neighbours on both sides
const BOUNDARY = 2 * N; // seamless wrap point

const DWELL = 1700; // ms the centered flag holds
const STEP = 650; // ms for the slide between flags
const ZOOM_DELAY = 320; // ms after arrival before the flag grows
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

function FlagTile({ country }: { country: string }) {
  const code = countryCodes[country];
  return (
    <div className="flex h-10 w-[60px] items-center justify-center overflow-hidden border border-border bg-white md:h-12 md:w-[72px]">
      {code ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://flagcdn.com/${code}.svg`}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="text-lg" role="presentation">
          🌍
        </span>
      )}
    </div>
  );
}

export function CountriesSection() {
  const outerRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const itemRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const prevPosRef = React.useRef(START);

  const [pos, setPos] = React.useState(START);
  const [zoomed, setZoomed] = React.useState(false);
  const [offsets, setOffsets] = React.useState<number[]>([]);
  const [ready, setReady] = React.useState(false);
  const [reduced, setReduced] = React.useState(false);

  // Reduced-motion preference
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Measure each item's left offset (needed to center the active one)
  const measure = React.useCallback(() => {
    const track = trackRef.current;
    const outer = outerRef.current;
    if (!track || !outer) return;
    const items = itemRefs.current;
    if (!items.length || !items[0]) return;
    const base = items[0].offsetLeft;
    setOffsets(items.map((el) => (el ? el.offsetLeft - base : 0)));
    setReady(true);
  }, []);

  React.useEffect(() => {
    if (reduced) return;
    measure();
    const t1 = window.setTimeout(measure, 400);
    const t2 = window.setTimeout(measure, 1200);
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    // Re-measure once webfonts settle (names affect width)
    if (typeof document !== "undefined" && (document as any).fonts?.ready) {
      (document as any).fonts.ready.then(measure).catch(() => {});
    }
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [reduced, measure]);

  // Phase machine: arrive → pause → grow → (hold) → shrink + slide → repeat
  React.useEffect(() => {
    if (reduced || !ready) return;

    // Seamless wrap: we slid into the boundary, so snap back to the identical
    // middle-copy position (no transition) instead of dwelling here.
    if (pos >= BOUNDARY) {
      const t = window.setTimeout(() => setPos(START), STEP);
      return () => window.clearTimeout(t);
    }

    // Normal beat: grow after a short pause, then shrink + advance.
    const grow = window.setTimeout(() => setZoomed(true), ZOOM_DELAY);
    const advance = window.setTimeout(() => {
      setZoomed(false); // current flag shrinks as it leaves center
      setPos((p) => p + 1); // slide to the next flag
    }, DWELL);
    return () => {
      window.clearTimeout(grow);
      window.clearTimeout(advance);
    };
  }, [pos, reduced, ready]);

  // Centering math + seamless-wrap detection (derived during render)
  const outerW = outerRef.current?.clientWidth ?? 0;
  const off = offsets[pos] ?? 0;
  const w = itemRefs.current[pos]?.offsetWidth ?? 0;
  const tx = ready ? outerW / 2 - off - w / 2 : 0;

  const delta = pos - prevPosRef.current;
  const noTransition = delta < 0; // only the wrap (BOUNDARY → START) is negative
  prevPosRef.current = pos;

  return (
    <section className="overflow-hidden bg-background py-16 md:py-20">
      <div className="px-6 lg:px-10">
        <SectionHeading
          align="center"
          eyebrow="Global Participation"
          title="Exhibiting countries"
        />
      </div>

      {reduced ? (
        // Reduced-motion: static centered grid
        <div className="mx-auto mt-10 flex max-w-4xl flex-wrap items-start justify-center gap-x-8 gap-y-7 px-6">
          {participatingCountries.map((country) => (
            <div key={country} className="flex flex-col items-center gap-2.5">
              <FlagTile country={country} />
              <span className="whitespace-nowrap text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {country}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="relative mt-10">
          {/* Fade edges */}
          <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-16 bg-gradient-to-r from-background to-transparent md:w-32" />
          <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-16 bg-gradient-to-l from-background to-transparent md:w-32" />

          {/* Screen-reader list (visual track is decorative) */}
          <ul className="sr-only">
            {participatingCountries.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>

          <div ref={outerRef} className="overflow-hidden">
            <div
              ref={trackRef}
              aria-hidden
              className="flex w-max items-end"
              style={{
                opacity: ready ? 1 : 0,
                transform: `translate3d(${tx}px, 0, 0)`,
                transition: noTransition
                  ? "none"
                  : `transform ${STEP}ms ${EASE}`,
              }}
            >
              {TRIPLE.map((country, i) => {
                const isCenter = i === pos;
                return (
                  <div
                    key={`${country}-${i}`}
                    ref={(el) => {
                      itemRefs.current[i] = el;
                    }}
                    className="flex flex-shrink-0 flex-col items-center gap-2.5 px-6 md:px-8"
                  >
                    <div
                      className="transition-transform duration-500"
                      style={{
                        transitionTimingFunction: EASE,
                        transform: isCenter && zoomed ? "scale(1.12)" : "scale(1)",
                      }}
                    >
                      <FlagTile country={country} />
                    </div>
                    <span
                      className="whitespace-nowrap text-xs font-medium uppercase tracking-wide transition-colors duration-500 md:text-sm"
                      style={{
                        color: isCenter ? "var(--ink)" : "var(--muted-foreground, #6b6a66)",
                      }}
                    >
                      {country}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}