"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MapPin, Building, Maximize, Info, ArrowRight, Navigation } from "lucide-react";
import { floorPlan } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";
import { cn } from "@/lib/utils";

// Hall color mapping (matches sector gradient palette)
const hallColors: Record<string, { bg: string; border: string; text: string; label: string }> = {
  amber: { bg: "bg-amber-500/10", border: "border-amber-500/30", text: "text-amber-700", label: "bg-amber-500" },
  teal: { bg: "bg-teal-500/10", border: "border-teal-500/30", text: "text-teal-700", label: "bg-teal-500" },
  red: { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-700", label: "bg-red-500" },
  orange: { bg: "bg-orange-500/10", border: "border-orange-500/30", text: "text-orange-700", label: "bg-orange-500" },
  stone: { bg: "bg-stone-500/10", border: "border-stone-500/30", text: "text-stone-700", label: "bg-stone-500" },
  brand: { bg: "bg-brand/10", border: "border-brand/30", text: "text-brand", label: "bg-brand" },
};

export function FloorPlanModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { openModal } = useUI();
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="sm:max-w-[760px] max-h-[92vh] overflow-y-auto scroll-area-custom"
        aria-describedby={undefined}
      >
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <span className="h-px w-6 bg-brand" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
              Floor Plan
            </span>
          </div>
          <DialogTitle className="font-display text-2xl font-bold text-ink">
            Exhibition hall layout
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            An illustrative overview of the hall zones and facilities. The
            detailed stand allocation plan will be published once exhibitor
            bookings are confirmed.
          </DialogDescription>
        </DialogHeader>

        {/* Visual hall map */}
        <div className="mt-4 rounded-xl border border-border bg-secondary/40 p-4 md:p-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {floorPlan.halls.map((hall) => {
              const colors = hallColors[hall.color] ?? hallColors.brand;
              return (
                <div
                  key={hall.id}
                  className={cn(
                    "relative rounded-lg border-2 p-4 transition-all hover:shadow-sm cursor-default",
                    colors.bg,
                    colors.border
                  )}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className={cn("flex h-6 w-6 items-center justify-center rounded text-white text-[10px] font-bold", colors.label)}>
                      {hall.id.replace("hall-", "")}
                    </span>
                    <span className={cn("text-[10px] font-semibold uppercase tracking-wide", colors.text)}>
                      {hall.area}
                    </span>
                  </div>
                  <h4 className="font-display font-semibold text-ink text-xs leading-tight mb-1">
                    {hall.name}
                  </h4>
                  <div className="space-y-0.5">
                    {hall.sectors.map((s) => (
                      <div key={s} className="text-[10px] text-muted-foreground leading-tight">
                        {s}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Entrance marker */}
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Navigation className="h-3.5 w-3.5 text-brand" />
            <span>Main entrance &amp; registration located at the south end of Hall A</span>
          </div>
        </div>

        {/* Facilities */}
        <div className="mt-5">
          <div className="flex items-center gap-1.5 mb-3">
            <Building className="h-3.5 w-3.5 text-brand" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Venue Facilities
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {floorPlan.facilities.map((facility) => (
              <div
                key={facility}
                className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs text-ink/80"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand flex-shrink-0" />
                {facility}
              </div>
            ))}
          </div>
        </div>

        {/* Notice */}
        <div className="mt-4 flex items-start gap-2 rounded-lg bg-muted/50 p-3">
          <Info className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0 mt-0.5" />
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Layout is illustrative and subject to change. The official stand
            allocation plan with individual booth numbers will be shared with
            confirmed exhibitors.
          </p>
        </div>

        {/* CTAs */}
        <div className="mt-5 flex flex-col sm:flex-row gap-3 pt-2">
          <Button
            variant="outline"
            onClick={onClose}
            className="sm:flex-1 border-border text-ink hover:bg-muted font-medium"
          >
            Close
          </Button>
          <Button
            onClick={() => openModal("exhibitor")}
            className="sm:flex-1 bg-brand text-white hover:bg-brand-dark font-semibold"
          >
            Book a stand
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
