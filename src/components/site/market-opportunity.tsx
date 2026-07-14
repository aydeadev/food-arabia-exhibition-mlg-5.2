"use client";

import * as React from "react";
import Image from "next/image";
import { Check, ArrowRight } from "lucide-react";
import { marketOpportunity } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";

export function MarketOpportunity() {
  const { openModal } = useUI();
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-frame container-px">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <SectionHeading
              eyebrow={marketOpportunity.eyebrow}
              title={marketOpportunity.title}
              align="left"
            />
            <p className="mt-5 text-base md:text-lg leading-relaxed text-muted-foreground text-pretty max-w-xl">
              {marketOpportunity.body}
            </p>
            <div className="mt-8 space-y-5">
              {marketOpportunity.points.map((point, i) => (
                <div key={point.title} className="flex gap-4 group">
                  <div className="flex-shrink-0 mt-0.5">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand/10 text-brand font-semibold text-xs">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-ink text-base">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      {point.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-9">
              <Button
                onClick={() => openModal("exhibitor")}
                className="bg-brand text-white hover:bg-brand-dark font-semibold"
              >
                Explore Exhibiting
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/5] lg:aspect-[5/6] overflow-hidden rounded-lg bg-muted">
              <Image
                src="/images/market-opportunity.png"
                alt="B2B food industry meeting at Food Arabia"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {/* floating stat card */}
            <div className="absolute -bottom-6 -left-6 hidden md:block">
              <div className="bg-card border border-border rounded-lg shadow-xl p-5 max-w-[220px]">
                <div className="font-display text-3xl font-bold text-brand">
                  MENA
                </div>
                <div className="mt-1 text-xs text-muted-foreground leading-snug">
                  One of the world&apos;s fastest-growing food import &amp;
                  consumption markets.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
