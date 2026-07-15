"use client";

import * as React from "react";
import { Calendar, Mic2, Package, BadgeCheck } from "lucide-react";
import { quickHighlights } from "@/lib/content";
import { cn } from "@/lib/utils";

const iconMap = {
  Calendar,
  Mic2,
  Package,
  BadgeCheck,
} as const;

/**
 * Quick highlights bar — compact stat strip placed between sections
 * to break up content with data points and add visual rhythm.
 */
export function QuickHighlights({ variant = "light" }: { variant?: "light" | "dark" }) {
  const isDark = variant === "dark";
  return (
    <section
      className={cn(
        "py-8 md:py-10",
        isDark ? "bg-ink text-white" : "bg-secondary/50"
      )}
    >
      <div className="mx-auto max-w-frame container-px">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {quickHighlights.map((item, i) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap] ?? Calendar;
            return (
              <div
                key={i}
                className={cn(
                  "flex items-center gap-3 md:gap-4 rounded-xl border p-4 md:p-5 transition-all hover:shadow-sm",
                  isDark
                    ? "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
                    : "border-border bg-card hover:border-brand/30"
                )}
              >
                <div
                  className={cn(
                    "flex h-10 w-10 md:h-12 md:w-12 flex-shrink-0 items-center justify-center rounded-lg",
                    isDark ? "bg-brand/20 text-brand" : "bg-brand/10 text-brand"
                  )}
                >
                  <Icon className="h-5 w-5 md:h-6 md:w-6" />
                </div>
                <div className="min-w-0">
                  <div
                    className={cn(
                      "font-display text-2xl md:text-3xl font-bold tabular-nums leading-none",
                      isDark ? "text-white" : "text-ink"
                    )}
                  >
                    {item.value}
                  </div>
                  <div
                    className={cn(
                      "text-[10px] md:text-xs uppercase tracking-wide mt-1",
                      isDark ? "text-white/55" : "text-muted-foreground"
                    )}
                  >
                    {item.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
