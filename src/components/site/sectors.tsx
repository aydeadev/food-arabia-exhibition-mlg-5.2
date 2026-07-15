"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { sectors } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { useUI } from "@/components/site/ui-provider";

// Map sectors to available images
const sectorImages: Record<string, string> = {
  "food-grocery": "/images/experiences/launches.png",
  "beverages": "/images/experiences/demonstrations.png",
  "dairy": "/images/experiences/innovation.png",
  "meat-halal": "/images/experiences/matchmaking.png",
  "bakery-confectionery": "/images/experiences/demonstrations.png",
  "fresh-organic": "/images/experiences/innovation.png",
  "ingredients": "/images/experiences/launches.png",
  "processing-packaging": "/images/experiences/conference.png",
};

// Expected participant counts per sector
const sectorParticipants: Record<string, number> = {
  "food-grocery": 120,
  "beverages": 80,
  "dairy": 60,
  "meat-halal": 55,
  "bakery-confectionery": 50,
  "fresh-organic": 45,
  "ingredients": 40,
  "processing-packaging": 50,
};

export function Sectors() {
  const { openModal } = useUI();
  return (
    <section id="sectors" className="py-20 md:py-28 bg-background">
      <div className="px-6 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="Industry Sectors"
            title="Explore the sectors"
            description="Eight grouped categories covering the complete food value chain — from products and ingredients to processing and packaging."
          />

          {/* Square cards — 3 per row, bigger cards with bigger text */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {sectors.map((sector) => {
              const img = sectorImages[sector.id] ?? "/images/experiences/launches.png";
              const participants = sectorParticipants[sector.id] ?? 40;
              return (
                <button
                  key={sector.id}
                  onClick={() => openModal("sector", sector.id)}
                  className="group relative aspect-square overflow-hidden bg-ink cursor-pointer"
                >
                  {/* Background image — no zoom on hover, stays still */}
                  <Image
                    src={img}
                    alt={sector.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover"
                  />
                  {/* Gradient overlay — darkens on hover for text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20 transition-all duration-500 group-hover:from-ink group-hover:via-ink/70 group-hover:to-ink/40" />

                  {/* Top-right explore arrow — appears on hover */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/90 backdrop-blur-sm">
                      <ArrowUpRight className="h-4 w-4 text-white" />
                    </div>
                  </div>

                  {/* Bottom content — title left aligned, moves up on hover to reveal participant count */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    {/* Title */}
                    <h3 className="font-display font-bold text-white text-lg md:text-xl leading-tight text-left transition-transform duration-500 group-hover:-translate-y-7">
                      {sector.name}
                    </h3>

                    {/* Participant count — slides in from below on hover */}
                    <div className="text-left mt-1 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                      <span className="text-sm font-semibold text-brand">
                        {participants}
                      </span>
                      <span className="text-sm text-white/70 ml-1">
                        Participating Companies
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Action buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => openModal("exhibitor-directory")}
              className="group inline-flex items-center gap-2 border border-ink/20 px-5 py-2.5 text-sm font-medium text-ink hover:border-brand hover:text-brand hover:bg-transparent transition-colors"
            >
              Browse Exhibitor Directory
              <span className="relative inline-flex h-5 w-5 items-center justify-center">
                <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </button>
            <button
              onClick={() => openModal("exhibitor")}
              className="group inline-flex items-center gap-2 bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
            >
              Exhibit in Your Sector
              <span className="relative inline-flex h-5 w-5 items-center justify-center">
                <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
