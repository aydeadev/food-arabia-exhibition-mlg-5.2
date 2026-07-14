"use client";

import * as React from "react";
import { ArrowRight, Calendar, Clock, Mic2 } from "lucide-react";
import { programmeThemes, programmeFormats, siteConfig } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";

export function ProgrammePreview() {
  const { openModal } = useUI();
  return (
    <section
      id="programme"
      className="py-20 md:py-28 bg-background scroll-mt-32"
    >
      <div className="mx-auto max-w-frame container-px">
        <SectionHeading
          eyebrow="Conference Programme"
          title="Ten themes shaping the future of food"
          description="The 2026 conference programme brings together international experts, policymakers, and industry leaders across ten thematic tracks. The full schedule will be published closer to the event."
        />

        <div className="mt-12 grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Themes grid */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="h-px w-6 bg-brand" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Thematic Tracks
              </span>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {programmeThemes.map((theme, i) => (
                <div
                  key={theme.id}
                  className="group flex items-center justify-between rounded-lg border border-border bg-card p-4 hover:border-brand/40 hover:shadow-sm transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-display text-sm font-bold text-brand/70 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-medium text-ink leading-snug">
                      {theme.name}
                    </span>
                  </div>
                  <span className="flex-shrink-0 ml-2 text-[10px] font-semibold text-muted-foreground bg-muted rounded-full px-2 py-0.5">
                    {theme.count} sessions
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Formats + meta sidebar */}
          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-secondary/60 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Mic2 className="h-4 w-4 text-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Programme Formats
                </span>
              </div>
              <ul className="space-y-2.5">
                {programmeFormats.map((fmt) => (
                  <li key={fmt} className="flex items-center gap-2 text-sm text-ink/85">
                    <span className="h-1 w-1 rounded-full bg-brand" />
                    {fmt}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-ink text-white p-6">
              <div className="flex items-center gap-2 text-white/60 text-xs">
                <Calendar className="h-3.5 w-3.5" />
                <span className="uppercase tracking-[0.16em] font-semibold">
                  Programme dates
                </span>
              </div>
              <div className="mt-2 font-display text-xl font-bold">
                {siteConfig.eventDate}
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-sm text-white/70">
                <Clock className="h-3.5 w-3.5" />
                {siteConfig.openingHours}
              </div>
              <div className="mt-5 pt-5 border-t border-white/10">
                <p className="text-xs text-white/60 leading-relaxed mb-4">
                  An illustrative 3-day schedule is available — the full
                  programme with confirmed speakers will follow.
                </p>
                <Button
                  onClick={() => openModal("programme")}
                  className="w-full bg-brand text-white hover:bg-brand-dark font-semibold"
                >
                  View full programme
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
                <Button
                  onClick={() => openModal("visitor")}
                  variant="ghost"
                  className="mt-2 w-full text-white/70 hover:text-white hover:bg-white/10 font-medium"
                >
                  Get programme updates
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
