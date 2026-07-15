"use client";

import * as React from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { ArrowUpRight, Users, Building2, Package } from "lucide-react";
import { sectors } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";

const sectorImages: Record<string, string> = {
  "food-grocery": "/images/experiences/launches.png",
  "beverages": "/images/experiences/demonstrations.png",
  "dairy": "/images/experiences/innovation.png",
  "meat-halal": "/images/experiences/matchmaking.png",
  "bakery-confectionery": "/images/experiences/demonstrations.png",
  "fresh-organic": "/images/experiences/innovation.png",
  "ingredients": "/images/experiences/launches.png",
  "processing-packaging": "/images/experiences/conference.png",
};

const sectorParticipants: Record<string, number> = {
  "food-grocery": 120,
  "beverages": 80,
  "dairy": 60,
  "meat-halal": 55,
  "bakery-confectionery": 50,
  "fresh-organic": 45,
  "ingredients": 40,
  "processing-packaging": 50,
};

export function SectorModal({
  open,
  sectorId,
  onClose,
}: {
  open: boolean;
  sectorId?: string;
  onClose: () => void;
}) {
  const { openModal } = useUI();
  const sector = React.useMemo(
    () => sectors.find((s) => s.id === sectorId),
    [sectorId]
  );

  const img = sector ? (sectorImages[sector.id] ?? "/images/experiences/launches.png") : "";
  const participants = sector ? (sectorParticipants[sector.id] ?? 40) : 0;

  return (
    <Dialog open={open && !!sector} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="sm:max-w-[600px] max-h-[92vh] overflow-y-auto scroll-area-custom p-0 border-0"
        aria-describedby={undefined}
      >
        {sector && (
          <>
            <DialogTitle className="sr-only">{sector.name}</DialogTitle>

            {/* Full-width image — pointy corners, no rounded top */}
            <div className="relative h-64 overflow-hidden">
              <Image
                src={img}
                alt={sector.name}
                fill
                sizes="100vw"
                className="object-cover"
              />
              {/* Dark gradient from bottom for text overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />

              {/* Sector label + name overlaid on image */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand mb-1.5">
                  Industry Sector
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-white leading-tight">
                  {sector.name}
                </h2>
              </div>
            </div>

            {/* Content area — clean layout */}
            <div className="p-6">
              {/* Stats row — participant count + sector position */}
              <div className="flex items-center gap-6 mb-5 pb-5 border-b border-border">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center bg-brand/10">
                    <Building2 className="h-5 w-5 text-brand" />
                  </div>
                  <div>
                    <div className="font-display text-xl font-bold text-ink leading-none">
                      {participants}
                    </div>
                    <div className="text-[10px] uppercase tracking-wide text-muted-foreground mt-1">
                      Participating Companies
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center bg-brand/10">
                    <Package className="h-5 w-5 text-brand" />
                  </div>
                  <div>
                    <div className="font-display text-xl font-bold text-ink leading-none">
                      {sector.items.length}
                    </div>
                    <div className="text-[10px] uppercase tracking-wide text-muted-foreground mt-1">
                      Subcategories
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                {sector.description}
              </p>

              {/* Subcategories — clean list, no chips */}
              <div className="mb-6">
                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-3">
                  What you&apos;ll find
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {sector.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-sm text-ink/80"
                    >
                      <span className="h-1.5 w-1.5 bg-brand flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions — clean buttons with arrow hover */}
              <div className="flex gap-2">
                <button
                  onClick={() => openModal("exhibitor-directory")}
                  className="group flex-1 inline-flex items-center justify-center gap-2 border border-border py-2.5 text-sm font-medium text-ink hover:border-brand hover:text-brand transition-colors"
                >
                  Browse Exhibitors
                  <span className="relative inline-flex h-5 w-5 items-center justify-center">
                    <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </button>
                <button
                  onClick={() => openModal("exhibitor")}
                  className="group flex-1 inline-flex items-center justify-center gap-2 bg-brand py-2.5 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
                >
                  Exhibit Here
                  <span className="relative inline-flex h-5 w-5 items-center justify-center">
                    <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
