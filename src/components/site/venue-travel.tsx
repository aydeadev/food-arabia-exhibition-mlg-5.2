"use client";

import * as React from "react";
import Image from "next/image";
import { MapPin, Plane, Hotel, FileText, ArrowRight, Navigation } from "lucide-react";
import { venueContent, siteConfig } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";

const travelIcons = [Plane, Hotel, FileText] as const;

export function VenueTravel() {
  const { openModal } = useUI();
  return (
    <section id="venue" className="py-20 md:py-28 bg-secondary/50 scroll-mt-32">
      <div className="mx-auto max-w-frame container-px">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: venue media + facts */}
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
              <Image
                src="/images/venue.png"
                alt={siteConfig.venue}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/80 to-transparent p-6">
                <div className="flex items-center gap-2 text-white/80 text-xs mb-1">
                  <MapPin className="h-3.5 w-3.5" />
                  <span className="uppercase tracking-[0.16em] font-semibold">
                    Venue
                  </span>
                </div>
                <div className="font-display text-xl font-bold text-white">
                  {siteConfig.venue}
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {venueContent.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-lg border border-border bg-card p-4"
                >
                  <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {fact.label}
                  </div>
                  <div className="mt-1 text-sm font-medium text-ink leading-snug">
                    {fact.value}
                  </div>
                </div>
              ))}
            </div>

            <Button
              variant="outline"
              className="mt-6 border-brand text-brand hover:bg-brand hover:text-white font-medium"
              asChild
            >
              <a
                href="https://www.google.com/maps/search/?api=1&query=Palais+des+Expositions+Algiers"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation className="mr-1.5 h-4 w-4" />
                Open in Google Maps
              </a>
            </Button>
          </div>

          {/* Right: travel info */}
          <div>
            <SectionHeading
              eyebrow={venueContent.eyebrow}
              title={venueContent.title}
              align="left"
            />
            <p className="mt-5 text-base leading-relaxed text-muted-foreground text-pretty">
              {venueContent.body}
            </p>

            <div className="mt-8 space-y-4">
              {venueContent.travelPoints.map((point, i) => {
                const Icon = travelIcons[i] ?? Plane;
                return (
                  <div
                    key={point.title}
                    className="flex gap-4 rounded-lg border border-border bg-card p-5"
                  >
                    <div className="flex-shrink-0">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
                        <Icon className="h-5 w-5" />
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
                );
              })}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button
                onClick={() => openModal("visitor")}
                className="bg-brand text-white hover:bg-brand-dark font-semibold"
              >
                Plan your journey
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                onClick={() => openModal("contact")}
                className="border-border text-ink hover:bg-muted font-medium"
              >
                Ask a travel question
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
