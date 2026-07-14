"use client";

import * as React from "react";
import { Calendar, MapPin, Clock, BadgeCheck, Navigation } from "lucide-react";
import { factsRail } from "@/lib/content";

const iconMap = [Calendar, MapPin, Clock, BadgeCheck, Navigation] as const;

export function FactsRail() {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-frame container-px">
        <div className="grid grid-cols-2 md:grid-cols-5 divide-x divide-border">
          {factsRail.map((fact, i) => {
            const Icon = iconMap[i] ?? Calendar;
            return (
              <div
                key={fact.label}
                className="flex flex-col gap-1 px-3 py-5 md:py-6 first:pl-0"
              >
                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  <Icon className="h-3 w-3 text-brand" />
                  {fact.label}
                </div>
                <div className="text-[13px] md:text-sm font-medium text-ink leading-snug">
                  {fact.value}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
