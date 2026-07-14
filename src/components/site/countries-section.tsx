"use client";

import * as React from "react";
import { participatingCountries } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";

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

// Duplicate the list for seamless infinite scroll
const loopCountries = [...participatingCountries, ...participatingCountries];

export function CountriesSection() {
  return (
    <section className="py-16 md:py-20 bg-background overflow-hidden">
      <div className="px-6 lg:px-10">
        <SectionHeading
          eyebrow="Global Participation"
          title="Exhibiting countries"
          description="A growing list of national pavilions and international exhibitors from across the world."
        />
      </div>

      {/* Infinite marquee strip — flags in straight rows, no grey, continuous loop */}
      <div className="mt-10 relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        {/* Marquee track */}
        <div className="flex w-max animate-marquee-slow hover:[animation-play-state:paused]">
          {loopCountries.map((country, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2 px-5 md:px-8 whitespace-nowrap group flex-shrink-0"
            >
              {/* Flag — straight rectangle, not circle */}
              <div className="text-4xl md:text-5xl leading-none transition-transform duration-300 group-hover:scale-110">
                {flagEmoji[country] ?? "🌍"}
              </div>
              {/* Country name */}
              <span className="text-xs md:text-sm font-medium text-ink group-hover:text-brand transition-colors">
                {country}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
