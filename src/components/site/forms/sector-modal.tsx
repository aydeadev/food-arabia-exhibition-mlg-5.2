"use client";

import * as React from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Package, Users } from "lucide-react";
import { sectors } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";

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
        className="sm:max-w-[560px] max-h-[92vh] overflow-y-auto scroll-area-custom"
        aria-describedby={undefined}
      >
        {sector && (
          <>
            <DialogHeader>
              <div className="flex items-center gap-2 mb-1">
                <span className="h-px w-6 bg-brand" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Sector
                </span>
              </div>
              <DialogTitle className="font-display text-2xl font-bold text-ink">
                {sector.name}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {sector.description}
              </DialogDescription>
            </DialogHeader>

            <div className="mt-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-3">
                Subcategories
              </div>
              <div className="grid grid-cols-2 gap-2">
                {sector.items.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5 text-sm text-ink"
                  >
                    <Check className="h-3.5 w-3.5 text-brand flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-secondary/60 p-4">
                <div className="flex items-center gap-1.5 mb-1">
                  <Package className="h-3.5 w-3.5 text-brand" />
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Exhibit here
                  </span>
                </div>
                <div className="text-sm text-ink font-medium">
                  Book a stand in this sector zone
                </div>
              </div>
              <div className="rounded-lg bg-secondary/60 p-4">
                <div className="flex items-center gap-1.5 mb-1">
                  <Users className="h-3.5 w-3.5 text-brand" />
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Find suppliers
                  </span>
                </div>
                <div className="text-sm text-ink font-medium">
                  Browse exhibitors in this sector
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse sm:flex-row gap-3 pt-2">
              <Button
                variant="outline"
                onClick={() => openModal("exhibitor-directory")}
                className="sm:flex-1 border-border text-ink hover:bg-muted font-medium"
              >
                Browse exhibitors
              </Button>
              <Button
                onClick={() => openModal("exhibitor")}
                className="sm:flex-1 bg-brand text-white hover:bg-brand-dark font-semibold"
              >
                Exhibit in {sector.name.split(",")[0]}
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
