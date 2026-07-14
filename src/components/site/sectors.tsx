"use client";

import * as React from "react";
import {
  Wheat,
  CupSoda,
  Milk,
  Beef,
  Croissant,
  Sprout,
  FlaskConical,
  Package,
  ArrowUpRight,
} from "lucide-react";
import { sectors } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const sectorIcons = [
  Wheat,
  CupSoda,
  Milk,
  Beef,
  Croissant,
  Sprout,
  FlaskConical,
  Package,
] as const;

// Curated gradients for each sector card (warm food-industry palette)
const sectorGradients = [
  "from-amber-900/80 to-amber-700/40",
  "from-teal-900/80 to-teal-700/40",
  "from-blue-900/80 to-blue-700/40",
  "from-red-900/80 to-red-700/40",
  "from-orange-900/80 to-orange-700/40",
  "from-green-900/80 to-green-700/40",
  "from-yellow-900/80 to-yellow-700/40",
  "from-stone-800/80 to-stone-600/40",
] as const;

export function Sectors() {
  const { openModal } = useUI();
  return (
    <section id="sectors" className="py-20 md:py-28 bg-background scroll-mt-32">
      <div className="mx-auto max-w-frame container-px">
        <SectionHeading
          eyebrow="Industry Sectors"
          title="The complete food value chain, organised"
          description="Eight grouped categories spanning food products, beverages, ingredients, processing, packaging, and cold chain — covering every segment of the industry."
        />

        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {sectors.map((sector, i) => {
            const Icon = sectorIcons[i] ?? Wheat;
            const gradient = sectorGradients[i] ?? sectorGradients[0];
            return (
              <button
                key={sector.id}
                onClick={() => openModal("sector", sector.id)}
                className={cn(
                  "group relative overflow-hidden rounded-xl border border-border bg-card p-5 md:p-6 transition-all duration-300 text-left",
                  "hover:border-brand/40 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
                )}
              >
                {/* gradient accent corner */}
                <div
                  className={cn(
                    "absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br opacity-10 transition-opacity duration-300 group-hover:opacity-20",
                    gradient
                  )}
                  aria-hidden
                />
                <div className="relative flex items-start justify-between">
                  <div
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-sm",
                      gradient
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 -translate-y-1 translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-brand" />
                </div>
                <h3 className="relative mt-4 font-display font-semibold text-ink text-base leading-tight">
                  {sector.name}
                </h3>
                <p className="relative mt-2 text-xs text-muted-foreground leading-relaxed line-clamp-3">
                  {sector.description}
                </p>
                <div className="relative mt-4 flex flex-wrap gap-1">
                  {sector.items.slice(0, 3).map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            onClick={() => openModal("exhibitor-directory")}
            variant="outline"
            className="border-brand text-brand hover:bg-brand hover:text-white font-medium"
          >
            Browse exhibitor directory
          </Button>
          <Button
            onClick={() => openModal("exhibitor")}
            className="bg-brand text-white hover:bg-brand-dark font-semibold"
          >
            Exhibit in your sector
          </Button>
        </div>
      </div>
    </section>
  );
}
