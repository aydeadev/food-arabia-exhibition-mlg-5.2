"use client";

import * as React from "react";
import { participatingCountries } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { cn } from "@/lib/utils";

// Simple flag emoji mapping (using country codes → emoji)
const flagEmoji: Record<string, string> = {
  "Algeria": "🇩🇿",
  "Morocco": "🇲🇦",
  "Tunisia": "🇹🇳",
  "Egypt": "🇪🇬",
  "United Arab Emirates": "🇦🇪",
  "Saudi Arabia": "🇸🇦",
  "Turkey": "🇹🇷",
  "France": "🇫🇷",
  "Italy": "🇮🇹",
  "Spain": "🇪🇸",
  "Brazil": "🇧🇷",
  "India": "🇮🇳",
  "China": "🇨🇳",
  "Netherlands": "🇳🇱",
  "Germany": "🇩🇪",
};

export function CountriesSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);

  // Pausing loop: stop at each flag for ~1.5s, then move to next
  React.useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % participatingCountries.length);
    }, 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="py-16 md:py-20 bg-secondary/50 overflow-hidden">
      <div className="px-6 lg:px-10">
        <SectionHeading
          eyebrow="Global Participation"
          title="Exhibiting countries"
          description="A growing list of national pavilions and international exhibitors from across the world."
        />
      </div>

      {/* Pausing flag strip */}
      <div className="mt-10 relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-secondary/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-secondary/80 to-transparent z-10 pointer-events-none" />

        {/* Track — shows a window of flags, centered on active */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out gap-4 md:gap-6 px-8"
            style={{
              transform: `translateX(calc(50% - ${activeIndex * 160}px - 80px))`,
              width: "max-content",
            }}
          >
            {participatingCountries.map((country, i) => {
              const isActive = i === activeIndex;
              return (
                <div
                  key={country}
                  className={cn(
                    "flex flex-col items-center gap-2 transition-all duration-500",
                    isActive ? "scale-110" : "scale-90 opacity-50"
                  )}
                  style={{ width: "140px" }}
                >
                  <div
                    className={cn(
                      "flex h-20 w-20 md:h-24 md:w-24 items-center justify-center rounded-full border-2 bg-card transition-all duration-500",
                      isActive
                        ? "border-brand shadow-lg shadow-brand/10"
                        : "border-border"
                    )}
                  >
                    <span className="text-4xl md:text-5xl">{flagEmoji[country] ?? "🌍"}</span>
                  </div>
                  <span
                    className={cn(
                      "text-xs md:text-sm font-medium text-center transition-colors",
                      isActive ? "text-brand" : "text-muted-foreground"
                    )}
                  >
                    {country}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-1.5 mt-6">
          {participatingCountries.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === activeIndex ? "w-6 bg-brand" : "w-1.5 bg-border"
              )}
              aria-label={`Country ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
