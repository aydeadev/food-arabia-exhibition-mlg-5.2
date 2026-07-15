"use client";

import * as React from "react";
import {
  Search,
  Layers,
  Users,
  GraduationCap,
  Globe2,
  Lightbulb,
  ArrowRight,
} from "lucide-react";
import { whyVisitHighlights } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";

const iconMap = {
  Search,
  Layers,
  Users,
  GraduationCap,
  Globe2,
  Lightbulb,
} as const;

export function WhyVisit() {
  const { openModal } = useUI();
  return (
    <section id="why-visit" className="py-20 md:py-28 bg-background scroll-mt-32">
      <div className="mx-auto max-w-frame container-px">
        <SectionHeading
          eyebrow="Why Visit"
          title="Six reasons to attend Food Arabia"
          description="More than an exhibition — a strategic platform for sourcing, networking, learning, and accessing MENA food markets."
        />

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {whyVisitHighlights.map((item, i) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap] ?? Search;
            return (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 hover:border-brand/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                {/* number watermark */}
                <span className="absolute -right-2 -top-4 font-display text-7xl font-bold text-ink/[0.03] group-hover:text-brand/[0.05] transition-colors select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white transition-colors duration-300">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand bg-brand/8 rounded-full px-2.5 py-1">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-ink text-lg leading-tight mb-2 group-hover:text-brand transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            onClick={() => openModal("visitor")}
            className="bg-brand text-white hover:bg-brand-dark font-semibold"
          >
            Register to Visit
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            onClick={() => openModal("exhibitor-directory")}
            className="border-border text-ink hover:bg-muted font-medium"
          >
            Browse exhibitors
          </Button>
        </div>
      </div>
    </section>
  );
}
