"use client";

import * as React from "react";
import Image from "next/image";
import { siteConfig } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function AboutStrip() {
  const { openModal } = useUI();
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="px-6 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <div className="grid md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-center">
            {/* Logo */}
            <div className="flex justify-center md:justify-start">
              <div className="flex flex-col items-center">
                <Image
                  src="/food-arabia-logo-red.png"
                  alt="Food Arabia Exhibition"
                  width={100}
                  height={100}
                />
                <div className="mt-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-brand">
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
                <Button
                  variant="ghost"
                  asChild
                  className="text-brand hover:text-brand-dark hover:bg-brand/5 font-medium p-0 h-auto"
                >
                  <a href="/about" className="flex items-center gap-1">
                    Learn more about the event
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
