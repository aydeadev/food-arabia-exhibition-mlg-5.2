"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Sponsor logos marquee — a looping strip of sponsor/partner logos
 * that sits directly above the footer on all pages.
 *
 * Since no real sponsors are confirmed yet, we use tasteful text-based
 * placeholder cards. When real sponsor logos are available, replace
 * the `sponsors` array with { name, logo } objects and render <Image>.
 *
 * The loop is CSS-driven (animate-marquee), pauses on hover, and
 * respects prefers-reduced-motion.
 */

const sponsors = [
  "Ministry of Agriculture",
  "Algiers Chamber of Commerce",
  "Arab Trade Association",
  "Food Safety Authority",
  "Halal Certification Board",
  "MENA Food Council",
  "International Packaging Institute",
  "Global Cold Chain Alliance",
  "Food Tech Innovators",
  "Sustainable Agriculture Network",
];

export function SponsorMarquee() {
  // Duplicate the list for a seamless loop
  const loopItems = [...sponsors, ...sponsors];

  return (
    <div className="bg-background border-t border-border py-6 md:py-8 overflow-hidden">
      {/* Section label */}
      <div className="px-6 lg:px-10 mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-px w-6 bg-brand" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Official Partners &amp; Sponsors
          </span>
        </div>
        <Link
          href="/contact"
          className="group inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-brand transition-colors"
        >
          Become a partner
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Marquee track */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="flex w-max animate-marquee">
          {loopItems.map((name, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-6 md:px-8 whitespace-nowrap group"
            >
              {/* Placeholder logo mark — a styled badge */}
              <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-lg border border-border bg-card text-brand font-display font-bold text-sm md:text-base group-hover:bg-brand group-hover:text-white group-hover:border-brand transition-colors flex-shrink-0">
                {name.charAt(0)}
              </div>
              <span className="text-sm md:text-base font-medium text-muted-foreground group-hover:text-ink transition-colors">
                {name}
              </span>
              {/* Separator dot */}
              <span className="ml-4 text-border text-lg">•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
