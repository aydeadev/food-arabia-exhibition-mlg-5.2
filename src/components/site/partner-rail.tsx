"use client";

import * as React from "react";
import Image from "next/image";
import { Handshake, ArrowRight } from "lucide-react";
import { partnerCategories } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";

export function PartnerRail() {
  const { openModal } = useUI();

  // Pre-launch state: no real sponsor logos yet.
  // Per design guide: do NOT use fake logo walls.
  // Instead, show recruitment message + organizer brand.
  return (
    <section id="partners" className="border-t border-border bg-secondary/40 py-16 md:py-20 scroll-mt-32">
      <div className="mx-auto max-w-frame container-px">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="h-px w-8 bg-brand" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              Partners & Sponsors
            </span>
            <span className="h-px w-8 bg-brand" />
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-ink tracking-tight">
            Build the inaugural edition with us
          </h2>
          <p className="mt-3 text-sm md:text-base text-muted-foreground">
            Sponsorship, partnership, and media-partner packages are now open
            for the 2026 edition. Partner logos will appear here once confirmed.
          </p>
        </div>

        {/* Partner categories — recruitment state */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {partnerCategories.map((cat) => (
            <div
              key={cat.id}
              className="group relative rounded-xl border border-border bg-card p-6 text-center hover:border-brand/40 hover:shadow-sm transition-all"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand/10 text-brand mb-4">
                <Handshake className="h-5 w-5" />
              </div>
              <h3 className="font-display font-semibold text-ink text-base mb-1.5">
                {cat.name}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {cat.description}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand/70">
                <span className="h-1 w-1 rounded-full bg-brand animate-pulse" />
                Recruiting
              </span>
            </div>
          ))}
        </div>

        {/* Organizer brand */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 pt-8 border-t border-border">
          <div className="flex items-center gap-3">
            <Image
              src="/food-arabia-logo-dark.png"
              alt="Food Arabia"
              width={44}
              height={44}
            />
            <div className="text-left">
              <div className="font-display font-bold text-ink">Food Arabia</div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Organized by the Food Arabia Committee
              </div>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={() => openModal("contact")}
            className="border-brand text-brand hover:bg-brand hover:text-white font-medium"
          >
            Become a partner
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
