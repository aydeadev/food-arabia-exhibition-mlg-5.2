"use client";

import * as React from "react";
import {
  DoorOpen,
  Building2,
  Factory,
  Mic2,
  Lightbulb,
  Handshake,
  Coffee,
  MapPin,
} from "lucide-react";
import { venueZones } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const iconMap = {
  DoorOpen,
  Building2,
  Factory,
  Mic2,
  Lightbulb,
  Handshake,
  Coffee,
} as const;

// Visual layout positions for each zone in the SVG-style map
const zoneLayout: Record<string, { gridArea: string; bg: string }> = {
  "vz-entrance": { gridArea: "1 / 1 / 2 / 5", bg: "bg-brand/15 border-brand/40" },
  "vz-hall-a": { gridArea: "2 / 1 / 4 / 3", bg: "bg-amber-100 border-amber-300" },
  "vz-hall-c": { gridArea: "2 / 3 / 4 / 5", bg: "bg-red-100 border-red-300" },
  "vz-conference": { gridArea: "4 / 1 / 6 / 3", bg: "bg-blue-100 border-blue-300" },
  "vz-innovation": { gridArea: "4 / 3 / 5 / 5", bg: "bg-violet-100 border-violet-300" },
  "vz-hall-e": { gridArea: "5 / 3 / 6 / 5", bg: "bg-stone-200 border-stone-400" },
  "vz-matchmaking": { gridArea: "6 / 1 / 7 / 3", bg: "bg-emerald-100 border-emerald-300" },
  "vz-cafe": { gridArea: "6 / 3 / 7 / 5", bg: "bg-orange-100 border-orange-300" },
};

export function VenueMap() {
  const [hovered, setHovered] = React.useState<string | null>(null);
  const { openModal } = useUI();

  return (
    <div className="grid lg:grid-cols-[1fr_320px] gap-8 items-start">
      {/* Map grid */}
      <div className="relative">
        <div
          className="grid gap-2 p-3 rounded-xl border-2 border-border bg-secondary/40"
          style={{ gridTemplateColumns: "repeat(4, 1fr)", gridTemplateRows: "repeat(6, 1fr)", minHeight: "400px" }}
        >
          {venueZones.map((zone) => {
            const Icon = iconMap[zone.icon as keyof typeof iconMap] ?? MapPin;
            const layout = zoneLayout[zone.id];
            const isHovered = hovered === zone.id;
            return (
              <button
                key={zone.id}
                onMouseEnter={() => setHovered(zone.id)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(zone.id)}
                className={cn(
                  "relative flex flex-col items-center justify-center gap-1.5 rounded-lg border-2 p-3 text-center transition-all cursor-pointer",
                  layout?.bg ?? "bg-muted border-border",
                  isHovered ? "scale-[1.03] shadow-md z-10" : "hover:shadow-sm"
                )}
                style={layout ? { gridArea: layout.gridArea } : undefined}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 md:h-6 md:w-6 transition-transform",
                    isHovered ? "scale-110" : ""
                  )}
                />
                <div className="text-[10px] md:text-xs font-semibold text-ink leading-tight">
                  {zone.name}
                </div>
                <div className="text-[9px] md:text-[10px] text-muted-foreground leading-tight hidden md:block">
                  {zone.area}
                </div>
              </button>
            );
          })}
        </div>

        {/* Legend / compass */}
        <div className="mt-3 flex items-center justify-between text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3 text-brand" />
            Illustrative layout — actual positions may vary
          </span>
          <span className="font-semibold">N ↑</span>
        </div>
      </div>

      {/* Info panel */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-1.5 mb-3">
          <span className="h-px w-6 bg-brand" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
            Venue Layout
          </span>
        </div>
        <h3 className="font-display font-bold text-ink text-lg mb-3">
          {hovered
            ? venueZones.find((z) => z.id === hovered)?.name
            : "Hover a zone to explore"}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 min-h-[40px]">
          {hovered
            ? venueZones.find((z) => z.id === hovered)?.area
            : "Explore the exhibition venue layout. Each zone hosts specific sectors and activities."}
        </p>

        <div className="space-y-1.5">
          {venueZones.map((zone) => {
            const Icon = iconMap[zone.icon as keyof typeof iconMap] ?? MapPin;
            const isActive = hovered === zone.id;
            return (
              <button
                key={zone.id}
                onMouseEnter={() => setHovered(zone.id)}
                className={cn(
                  "flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left transition-colors",
                  isActive ? "bg-brand/10" : "hover:bg-muted"
                )}
              >
                <Icon className={cn("h-3.5 w-3.5 flex-shrink-0", isActive ? "text-brand" : "text-muted-foreground")} />
                <span className={cn("text-xs", isActive ? "text-brand font-semibold" : "text-ink/80")}>
                  {zone.name}
                </span>
              </button>
            );
          })}
        </div>

        <Button
          onClick={() => openModal("floor-plan")}
          variant="outline"
          className="w-full mt-4 border-brand text-brand hover:bg-brand hover:text-white font-medium text-xs"
        >
          View detailed floor plan
        </Button>
      </div>
    </div>
  );
}
