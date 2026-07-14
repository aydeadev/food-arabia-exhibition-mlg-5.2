"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight, MapPin, Building2, Globe2, Factory, Package } from "lucide-react";
import {
  exhibitorPreview,
  participatingCountries,
} from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";

const categoryIcons = [
  Building2,
  Package,
  FlaskConicalPlaceholder,
  Factory,
  Package,
  Globe2,
] as const;

// simple inline icon to avoid importing FlaskConical mismatch
function FlaskConicalPlaceholder(props: React.SVGProps<SVGSVGElement>) {
  return <Package {...props} />;
}

export function ExhibitorsPreview() {
  const { openModal } = useUI();
  return (
    <section
      id="exhibitors"
      className="relative py-20 md:py-28 bg-ink text-white overflow-hidden scroll-mt-32"
    >
      {/* Background image with heavy overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-exhibition.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/95 to-ink" />
      </div>

      <div className="relative mx-auto max-w-frame container-px">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-px w-8 bg-brand" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                Exhibitor Recruitment
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-[1.08] text-balance">
              {exhibitorPreview.title}
            </h2>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-white/75 text-pretty max-w-xl">
              {exhibitorPreview.body}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {exhibitorPreview.categories.map((cat, i) => {
                const Icon = categoryIcons[i] ?? Building2;
                return (
                  <div
                    key={cat}
                    className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5"
                  >
                    <Icon className="h-4 w-4 text-brand flex-shrink-0" />
                    <span className="text-xs font-medium text-white/85">{cat}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Button
                onClick={() => openModal("exhibitor")}
                className="bg-brand text-white hover:bg-brand-dark font-semibold"
              >
                Book a Stand
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                onClick={() => openModal("exhibitor-directory")}
                className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white font-medium"
              >
                Browse directory
              </Button>
              <Button
                variant="ghost"
                onClick={() => openModal("floor-plan")}
                className="text-white/70 hover:text-white hover:bg-white/10 font-medium"
              >
                View floor plan
              </Button>
              <Button
                variant="ghost"
                onClick={() => openModal("brochure")}
                className="text-white/70 hover:text-white hover:bg-white/10 font-medium"
              >
                Download Brochure
              </Button>
            </div>
          </div>

          {/* Countries panel */}
          <div className="relative">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-6 md:p-8">
              <div className="flex items-center gap-2 mb-1">
                <Globe2 className="h-4 w-4 text-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
                  Targeted participating countries
                </span>
              </div>
              <p className="text-xs text-white/50 mb-5">
                Regional and international markets we are recruiting exhibitors
                and buyers from.
              </p>
              <div className="flex flex-wrap gap-2">
                {participatingCountries.map((country) => (
                  <span
                    key={country}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/85 hover:border-brand/50 hover:bg-brand/10 transition-colors"
                  >
                    <MapPin className="h-3 w-3 text-brand/70" />
                    {country}
                  </span>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="font-display text-2xl font-bold text-white">
                    30+ countries
                  </div>
                  <div className="text-[11px] text-white/55 uppercase tracking-wide">
                    Targeted representation
                  </div>
                </div>
                <Button
                  variant="ghost"
                  onClick={() => openModal("exhibitor")}
                  className="text-brand hover:text-brand-dark hover:bg-brand/10"
                >
                  Join them
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
