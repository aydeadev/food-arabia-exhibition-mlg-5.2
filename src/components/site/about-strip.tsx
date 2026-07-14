"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export function AboutStrip() {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="px-6 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <div className="grid md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-center">
            {/* Logo — much bigger */}
            <div className="flex justify-center md:justify-start">
              <div className="flex flex-col items-center">
                <Image
                  src="/food-arabia-logo-red.png"
                  alt="Food Arabia Exhibition"
                  width={180}
                  height={180}
                />
                <div className="mt-3 text-[13px] uppercase tracking-[0.2em] font-semibold text-brand">
                  Exhibition 2026
                </div>
              </div>
            </div>

            {/* Text */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  About Food Arabia
                </span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-ink leading-tight text-balance mb-4">
                A premier international trade platform for the food &amp; beverage industry
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed text-pretty max-w-2xl">
                Food Arabia brings together manufacturers, suppliers, distributors, buyers, and
                industry decision-makers from across the Middle East, North Africa, and beyond —
                three focused days of sourcing, networking, and innovation.
              </p>
              <div className="mt-5">
                <a
                  href="/about"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-brand transition-colors"
                >
                  Learn more about the event
                  <span className="relative inline-flex h-5 w-5 items-center justify-center">
                    <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
