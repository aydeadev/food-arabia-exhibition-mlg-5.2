"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight, Users } from "lucide-react";
import { sectors } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Industry Sectors"
            title="Explore the sectors"
            description="Eight grouped categories covering the complete food value chain — from products and ingredients to processing and packaging."
          />

          {/* Image-based sector cards */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {sectors.map((sector) => {
              const img = sectorImages[sector.id] ?? "/images/experiences/launches.png";
              const participants = sectorParticipants[sector.id] ?? 40;
              return (
                <button
                  key={sector.id}
                  onClick={() => openModal("sector", sector.id)}
                  className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-ink cursor-pointer"
                >
                  {/* Background image */}
                  <Image
                    src={img}
                    alt={sector.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />

                  {/* Participant count badge */}
                  <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-white/15 backdrop-blur-sm px-2 py-1">
                    <Users className="h-3 w-3 text-white" />
                    <span className="text-[10px] font-semibold text-white">{participants}+</span>
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="font-display font-semibold text-white text-sm md:text-base leading-tight">
                      {sector.name}
                    </h3>
                    <div className="flex items-center gap-1 mt-1 text-brand opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-[10px] font-semibold uppercase tracking-wide">Explore</span>
                      <ArrowUpRight className="h-3 w-3" />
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
              className="group inline-flex items-center gap-2 rounded-lg border border-ink/20 px-5 py-2.5 text-sm font-medium text-ink hover:border-brand hover:text-brand hover:bg-transparent transition-colors"
            >
              Browse Exhibitor Directory
              <span className="relative inline-flex h-5 w-5 items-center justify-center">
                <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </button>
            <button
              onClick={() => openModal("exhibitor")}
              className="group inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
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
