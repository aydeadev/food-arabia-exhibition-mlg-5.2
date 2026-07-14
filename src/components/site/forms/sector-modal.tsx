"use client";

import * as React from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Check, Package } from "lucide-react";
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

  return (
    <Dialog open={open && !!sector} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="sm:max-w-[560px] max-h-[92vh] overflow-y-auto scroll-area-custom p-0"
        aria-describedby={undefined}
      >
        {sector && (
          <>
            <DialogTitle className="sr-only">{sector.name}</DialogTitle>

            {/* Image header */}
            <div className="relative h-48 overflow-hidden rounded-t-lg">
              <Image
                src={sectorImages[sector.id] ?? "/images/experiences/launches.png"}
                alt={sector.name}
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5">
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand mb-1">
                  Sector
                </div>
                <h2 className="font-display text-xl font-bold text-ink">
                  {sector.name}
                </h2>
              </div>
              {/* Participant badge */}
              <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1.5 shadow-sm">
                <Users className="h-3.5 w-3.5 text-brand" />
                <span className="text-xs font-semibold text-ink">
                  {sectorParticipants[sector.id] ?? 40}+ exhibitors
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {sector.description}
              </p>

              {/* Subcategories */}
              <div className="mb-4">
                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-2">
                  Subcategories
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {sector.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-xs text-ink"
                    >
                      <Check className="h-3 w-3 text-brand" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  onClick={() => openModal("exhibitor-directory")}
                  className="flex-1 border-border text-ink hover:bg-muted font-medium text-sm"
                >
                  <Package className="mr-1 h-3.5 w-3.5" />
                  Browse Exhibitors
                </Button>
                <Button
                  onClick={() => openModal("exhibitor")}
                  className="flex-1 bg-brand text-white hover:bg-brand-dark font-semibold text-sm"
                >
                  Exhibit Here
                  <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
