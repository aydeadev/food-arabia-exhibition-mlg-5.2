"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Users, Briefcase } from "lucide-react";
import { visitorBenefits, exhibitorBenefits } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";

export function JourneySplit() {
  const { openModal } = useUI();

  return (
    <section id="visit" className="py-20 md:py-28 bg-secondary/50 scroll-mt-32">
      <div className="mx-auto max-w-frame container-px">
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="h-px w-8 bg-brand" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              Choose your path
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-ink leading-[1.08] text-balance">
            Two ways to take part in Food Arabia
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">
            Whether you are sourcing products and suppliers or showcasing your
            brand to a regional trade audience, Food Arabia is built around your
            goal.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {/* VISIT */}
          <div
            id="visit-card"
            className="group relative overflow-hidden rounded-xl border border-border bg-card scroll-mt-32"
          >
            <div className="relative h-56 md:h-64 overflow-hidden bg-muted">
              <Image
                src="/images/experiences/matchmaking.png"
                alt="Trade visitors sourcing products"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
              <div className="absolute bottom-4 left-5 flex items-center gap-2 text-white">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand">
                  <Users className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-white/70">
                    For
                  </div>
                  <div className="font-display font-bold text-lg leading-tight">
                    Visitors
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 md:p-8">
              <p className="text-base text-ink/80 leading-relaxed">
                Discover thousands of products, meet hundreds of international
                exhibitors, and access the latest food-industry innovations —
                all in three focused trade days.
              </p>
              <ul className="mt-6 space-y-3">
                {visitorBenefits.map((benefit) => (
                  <li key={benefit} className="flex gap-3 text-sm text-ink/85">
                    <Check className="h-4 w-4 text-brand flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={() => openModal("visitor")}
                  className="bg-brand text-white hover:bg-brand-dark font-semibold"
                >
                  Register to Visit
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
                <Link
                  href="/sectors"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-ink hover:bg-muted transition-colors"
                >
                  What you can source
                </Link>
              </div>
            </div>
          </div>

          {/* EXHIBIT */}
          <div
            id="exhibit"
            className="group relative overflow-hidden rounded-xl border border-border bg-ink text-white scroll-mt-32"
          >
            <div className="relative h-56 md:h-64 overflow-hidden bg-ink">
              <Image
                src="/images/experiences/launches.png"
                alt="Exhibitors showcasing products"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="absolute bottom-4 left-5 flex items-center gap-2 text-white">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand">
                  <Briefcase className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-white/60">
                    For
                  </div>
                  <div className="font-display font-bold text-lg leading-tight">
                    Exhibitors
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 md:p-8">
              <p className="text-base text-white/80 leading-relaxed">
                Put your products in front of qualified trade buyers,
                distributors, and procurement teams from across MENA and beyond.
                Choose your stand, your sector zone, and your pavilion.
              </p>
              <ul className="mt-6 space-y-3">
                {exhibitorBenefits.map((benefit) => (
                  <li key={benefit} className="flex gap-3 text-sm text-white/85">
                    <Check className="h-4 w-4 text-brand flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={() => openModal("exhibitor")}
                  className="bg-brand text-white hover:bg-brand-dark font-semibold"
                >
                  Book a Stand
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => openModal("brochure")}
                  className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white font-medium"
                >
                  Download Brochure
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
