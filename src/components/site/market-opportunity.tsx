"use client";

import * as React from "react";
import Image from "next/image";
import { Plus, Minus, ArrowRight } from "lucide-react";
import { marketOpportunity } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function MarketOpportunity() {
  const { openModal } = useUI();
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="px-6 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Left — large image */}
            <div className="relative">
              <div className="relative aspect-[4/5] lg:aspect-[3/4] rounded-2xl overflow-hidden">
                <Image
                  src="/images/market-opportunity.png"
                  alt="Food Arabia market opportunity"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              {/* Floating accent — stat card */}
              <div className="absolute -bottom-5 -right-5 md:right-8 bg-card border border-border rounded-xl shadow-xl p-4 md:p-5 max-w-[200px]">
                <div className="font-display text-2xl md:text-3xl font-bold text-brand">MENA</div>
                <div className="text-[11px] text-muted-foreground mt-1 leading-snug">
                  One of the world&apos;s fastest-growing food import &amp; consumption markets.
                </div>
              </div>
            </div>

            {/* Right — text + accordion */}
            <div className="lg:pt-8">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  {marketOpportunity.eyebrow}
                </span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-ink leading-tight text-balance mb-3">
                {marketOpportunity.title}
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed text-pretty mb-6">
                {marketOpportunity.body}
              </p>

              {/* Accordion benefits */}
              <div className="space-y-1">
                {marketOpportunity.points.map((point, i) => {
                  const isOpen = openIndex === i;
                  return (
                    <div
                      key={point.title}
                      className={cn(
                        "border-b border-border transition-colors",
                        isOpen ? "bg-secondary/40" : ""
                      )}
                    >
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : i)}
                        className="flex w-full items-center justify-between gap-4 py-4 text-left group"
                      >
                        <div className="flex items-center gap-3">
                          <span className={cn(
                            "flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border transition-colors",
                            isOpen ? "bg-brand border-brand text-white" : "border-border text-brand group-hover:border-brand/50"
                          )}>
                            {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                          </span>
                          <span className={cn(
                            "font-display font-semibold text-sm md:text-base transition-colors",
                            isOpen ? "text-brand" : "text-ink"
                          )}>
                            {point.title}
                          </span>
                        </div>
                      </button>
                      <div className={cn(
                        "overflow-hidden transition-all duration-300",
                        isOpen ? "max-h-32 pb-4" : "max-h-0"
                      )}>
                        <p className="text-sm text-muted-foreground leading-relaxed pl-10 pr-4">
                          {point.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CTA */}
              <div className="mt-8">
                <Button
                  onClick={() => openModal("exhibitor")}
                  className="bg-ink text-white hover:bg-brand font-semibold group"
                >
                  Explore Exhibiting
                  <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
