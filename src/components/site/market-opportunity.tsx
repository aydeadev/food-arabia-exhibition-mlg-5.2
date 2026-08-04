"use client";

import * as React from "react";
import Image from "next/image";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import { marketOpportunity } from "@/lib/content";
import { siteConfig } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function MarketOpportunity() {
  const { openModal } = useUI();
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="px-6 lg:px-10">
        <div className="mx-auto max-w-6xl">
          {/* ── Top: editorial header (large headline + narrow body) ── */}
          <Reveal>
            <div className="flex items-center gap-2 mb-4">
              <span className="h-px w-8 bg-brand" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                {marketOpportunity.eyebrow}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-ink leading-[1.05] tracking-tight text-balance max-w-4xl">
              {marketOpportunity.title}
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 text-sm md:text-base text-muted-foreground leading-relaxed text-pretty max-w-2xl">
              {marketOpportunity.body}
            </p>
          </Reveal>

          {/* ── Middle: wide cinematic image band + plate caption ── */}
          <Reveal delay={0.1}>
            <figure className="mt-12 md:mt-16">
              <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden bg-stone">
                {/* TEMP: reuses hero image until the Images batch supplies a context-correct wide shot */}
               <Image
                  src="/images/market-opportunity.png"
                  alt="Food Arabia exhibition hall in Algeria — international pavilions and trade floor"
                  fill
                  sizes="(max-width: 1024px) 100vw, 1152px"
                  className="object-cover"
                  style={{ objectPosition: "35% center" }}
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 border-t border-border pt-3">
                <span className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  Exhibition floor — sourcing &amp; meetings
                </span>
                <span className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground text-right">
                  {siteConfig.venue}
                </span>
              </figcaption>
            </figure>
          </Reveal>

          {/* ── Bottom: numbered index accordion (hairlines, no fill) ── */}
          <Reveal delay={0.1}>
            <div className="mt-12 md:mt-16 border-t border-border">
              {marketOpportunity.points.map((point, i) => {
                const isOpen = openIndex === i;
                return (
                  <div key={point.title} className="border-b border-border">
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="grid w-full grid-cols-[2rem_1fr_auto] gap-x-4 md:grid-cols-[3rem_1fr_auto] md:gap-x-5 items-center py-5 text-left group"
                    >
                      <span
                        className={cn(
                          "font-display text-sm md:text-base font-semibold tabular-nums transition-colors duration-300",
                          isOpen ? "text-brand" : "text-ink/30"
                        )}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "font-display font-semibold text-base md:text-lg leading-snug transition-colors duration-300",
                          isOpen ? "text-brand" : "text-ink"
                        )}
                      >
                        {point.title}
                      </span>
                      <span
                        className={cn(
                          "transition-colors duration-300",
                          isOpen ? "text-brand" : "text-ink/40 group-hover:text-brand"
                        )}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    {/* Smooth exact-height reveal; left padding aligns text under the title */}
                    <div
                      className="grid"
                      style={{
                        gridTemplateRows: isOpen ? "1fr" : "0fr",
                        transition:
                          "grid-template-rows 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    >
                      <div className="overflow-hidden">
                        <p className="pl-12 md:pl-[4.25rem] pr-6 pb-5 text-sm text-muted-foreground leading-relaxed max-w-2xl">
                          {point.text}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* ── CTA: left-aligned, pointy corners ── */}
          <Reveal delay={0.15}>
            <div className="mt-10">
              <button
                onClick={() => openModal("exhibitor")}
                className="group inline-flex items-center gap-2 bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand transition-colors duration-300"
              >
                Explore Exhibiting
                <span className="relative inline-flex h-5 w-5 items-center justify-center">
                  <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}