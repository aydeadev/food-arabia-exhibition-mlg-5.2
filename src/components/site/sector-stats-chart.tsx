"use client";

import * as React from "react";
import { BarChart3, TrendingUp } from "lucide-react";
import { sectorStats } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { useUI } from "@/components/site/ui-provider";
import { cn } from "@/lib/utils";

const colorMap: Record<string, string> = {
  amber: "bg-amber-500",
  teal: "bg-teal-500",
  blue: "bg-blue-500",
  red: "bg-red-500",
  orange: "bg-orange-500",
  green: "bg-green-500",
  yellow: "bg-yellow-500",
  stone: "bg-stone-500",
};

export function SectorStatsChart() {
  const { openModal } = useUI();
  const [animated, setAnimated] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const maxValue = Math.max(...sectorStats.map((s) => s.expected));

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-frame container-px">
        <SectionHeading
          eyebrow="Sector Distribution"
          title="Expected exhibitors by sector"
          description="Targeted exhibitor recruitment across all eight sector zones. Figures represent the organiser's goals for the inaugural edition."
        />

        <div ref={ref} className="mt-12 max-w-3xl mx-auto">
          {/* Bar chart */}
          <div className="space-y-4">
            {sectorStats.map((stat, i) => {
              const widthPercent = animated ? (stat.expected / maxValue) * 100 : 0;
              const barColor = colorMap[stat.color] ?? "bg-brand";
              return (
                <button
                  key={stat.sector}
                  onClick={() => openModal("exhibitor-directory")}
                  className="group block w-full text-left"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-ink group-hover:text-brand transition-colors">
                      {stat.sector}
                    </span>
                    <span className="text-sm font-bold text-ink tabular-nums">
                      {stat.expected}
                      <span className="text-muted-foreground font-normal text-xs ml-1">exhibitors</span>
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-muted overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-1000 ease-out group-hover:opacity-80",
                        barColor
                      )}
                      style={{
                        width: `${widthPercent}%`,
                        transitionDelay: `${i * 100}ms`,
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Summary footer */}
          <div className="mt-8 pt-6 border-t border-border flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <BarChart3 className="h-4 w-4 text-brand" />
              <span>Total targeted exhibitors</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-brand" />
              <span className="font-display text-2xl font-bold text-ink tabular-nums">
                {sectorStats.reduce((sum, s) => sum + s.expected, 0)}
              </span>
            </div>
          </div>

          <p className="mt-4 text-xs text-muted-foreground text-center">
            Click any sector to browse the exhibitor directory. Figures are
            pre-event targets and will be verified after the exhibition.
          </p>
        </div>
      </div>
    </section>
  );
}
