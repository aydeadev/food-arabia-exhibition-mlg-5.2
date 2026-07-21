"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ArrowUpRight, X } from "lucide-react";
import { sectors } from "@/lib/content";
import {
  sectorImageSrc,
  sectorFallbackSrc,
  sectorParticipantCount,
  sectorHref,
} from "@/lib/sector-media";

// Smooth deceleration curve (matches the rest of the site)
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SectorModal({
  open,
  sectorId,
  onClose,
}: {
  open: boolean;
  sectorId?: string;
  onClose: () => void;
}) {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [errored, setErrored] = React.useState(false);

  const sector = React.useMemo(
    () => sectors.find((s) => s.id === sectorId),
    [sectorId]
  );
  const index = React.useMemo(
    () => sectors.findIndex((s) => s.id === sectorId),
    [sectorId]
  );
  const numeral = String(index + 1).padStart(2, "0");

  // Reset image error state when a different sector is opened
  React.useEffect(() => setErrored(false), [sectorId]);

  // Close first, then navigate — so the modal never re-opens on the next page
  const go = (href: string) => {
    onClose();
    router.push(href);
  };

  const img = sector
    ? errored
      ? sectorFallbackSrc(sector.id)
      : sectorImageSrc(sector.id)
    : "";
  const participants = sector ? sectorParticipantCount(sector.id) : 0;

  // Choreographed entrance — collapses to instant under reduced motion
  const container: Variants = reduce
    ? { hidden: {}, show: {} }
    : { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } } };
  const item: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 12 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
      };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="!rounded-none !p-0 overflow-hidden border-border bg-background sm:!max-w-4xl"
      >
        {sector && (
          <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr]">
            {/* ── IMAGE COLUMN — full-bleed editorial plate ── */}
            <div className="relative h-52 overflow-hidden bg-ink md:h-auto md:min-h-[540px]">
              {/* One-time settle (1.05 → 1.0) as the panel opens */}
              <motion.div
                className="absolute inset-0"
                initial={reduce ? false : { scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.1, ease: EASE }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={sectorId}
                  src={img}
                  alt={sector.name}
                  onError={() => setErrored(true)}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </motion.div>

              {/* Legibility gradient: top for the close button, bottom for the numeral */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-ink/45"
                aria-hidden
              />

              {/* Ghost index numeral — wayfinding anchor (matches the grid's 01–08) */}
              <motion.span
                aria-hidden
                className="pointer-events-none absolute bottom-3 left-5 select-none font-display text-[88px] font-bold leading-none text-white/15 md:bottom-5 md:left-7 md:text-[132px]"
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduce ? 0 : 0.5, duration: 0.7, ease: EASE }}
              >
                {numeral}
              </motion.span>

              {/* Pointy close button */}
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center bg-ink/40 text-white backdrop-blur-sm transition-colors hover:bg-brand"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* ── CONTENT COLUMN — editorial, staggered reveal ── */}
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="relative flex flex-col p-6 md:border-l md:border-brand md:p-10"
            >
              {/* Eyebrow */}
              <motion.p
                variants={item}
                className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand"
              >
                Industry Sector
              </motion.p>

              {/* Title + brand rule */}
              <motion.div variants={item} className="mt-4">
                <DialogTitle className="font-display text-3xl font-bold leading-[1.05] tracking-tight text-ink md:text-4xl">
                  {sector.name}
                </DialogTitle>
                <div className="mt-4 h-px w-10 bg-brand" aria-hidden />
              </motion.div>

              {/* Value line */}
              <motion.div variants={item} className="mt-6">
                <DialogDescription className="text-sm leading-relaxed text-muted-foreground md:text-[15px]">
                  {sector.description}
                </DialogDescription>
              </motion.div>

              {/* Stats — scale drama, hairline divider */}
              <motion.div variants={item} className="mt-8 flex items-stretch">
                <div className="pr-8">
                  <div className="font-display text-4xl font-bold tabular-nums text-ink md:text-5xl">
                    {participants}
                  </div>
                  <div className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Expected exhibitors
                  </div>
                </div>
                <div className="w-px bg-border" aria-hidden />
                <div className="pl-8">
                  <div className="font-display text-4xl font-bold tabular-nums text-ink md:text-5xl">
                    {sector.items.length}
                  </div>
                  <div className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Subcategories
                  </div>
                </div>
              </motion.div>

              {/* Subcategory chips — pointy, static labels */}
              <motion.div variants={item} className="mt-8 flex flex-wrap gap-2">
                {sector.items.map((it) => (
                  <span
                    key={it}
                    className="border border-border px-3 py-1.5 text-xs font-medium text-ink/80"
                  >
                    {it}
                  </span>
                ))}
              </motion.div>

              {/* Actions — real navigation, no nested modals */}
              <motion.div variants={item} className="mt-auto flex flex-col gap-3 pt-8">
                <button
                  onClick={() => go(sectorHref(sector.id))}
                  className="group inline-flex items-center justify-center gap-2 bg-ink py-3 text-sm font-semibold text-white transition-colors hover:bg-brand"
                >
                  Explore {sector.name}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
                <button
                  onClick={() => go("/exhibit")}
                  className="group inline-flex items-center justify-center gap-2 border border-border py-3 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand"
                >
                  Exhibit here
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </motion.div>
            </motion.div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}