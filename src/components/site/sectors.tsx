"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { sectors } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { useUI } from "@/components/site/ui-provider";
import { Reveal } from "./reveal";
import {
  sectorImageSrc,
  sectorFallbackSrc,
  sectorParticipantCount,
} from "@/lib/sector-media";

const imgCls = "absolute inset-0 h-full w-full object-cover"; // photo is a stable plate — no zoom

function SectorCard({
  id,
  name,
  index,
  onOpen,
}: {
  id: string;
  name: string;
  index: number;
  onOpen: () => void;
}) {
  const [errored, setErrored] = React.useState(false);
  const src = errored ? sectorFallbackSrc(id) : sectorImageSrc(id);
  const participants = sectorParticipantCount(id);

  return (
    <button
      onClick={onOpen}
      className="group relative aspect-[3/4] cursor-pointer overflow-hidden bg-ink"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={name}
        loading="lazy"
        decoding="async"
        onError={() => setErrored(true)}
        className={imgCls}
      />

      {/* Top scrim (for the index + arrow) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-ink/45 to-transparent"
        aria-hidden
      />
      {/* Bottom scrim — deepens one step on hover (the only photo response) */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent transition-colors duration-500 group-hover:via-ink/45"
        aria-hidden
      />

      {/* Top-left index */}
      <span className="absolute left-4 top-4 font-display text-[11px] font-semibold tabular-nums tracking-[0.18em] text-white/70">
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Top-right explore affordance (pointy, desktop-only) */}
      <span className="absolute right-4 top-4 hidden h-9 w-9 translate-y-1 items-center justify-center border border-white/40 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:flex">
        <ArrowUpRight className="h-4 w-4" />
      </span>

      {/* Bottom content — the TEXT moves on hover; meta rises + fades in */}
      <div className="absolute inset-x-0 bottom-0 p-5 text-left transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2">
        <h3 className="font-display text-base font-bold leading-tight text-white md:text-lg">
          {name}
        </h3>
        <p className="mt-1.5 text-xs leading-snug opacity-100 transition-all duration-500 md:translate-y-1 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <span className="font-semibold text-brand">{participants}</span>
          <span className="ml-1 text-white/60">expected exhibitors</span>
        </p>
      </div>
    </button>
  );
}

export function Sectors() {
  const { openModal } = useUI();

  return (
    <section id="sectors" className="bg-background py-20 md:py-28">
      <div className="px-6 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Industry Sectors"
            title="Explore the sectors"
            description="Eight grouped categories covering the complete food value chain — from products and ingredients to processing and packaging."
          />

          <Reveal>
            <div className="mt-12 grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4">
              {sectors.map((sector, i) => (
                <SectorCard
                  key={sector.id}
                  id={sector.id}
                  name={sector.name}
                  index={i}
                  onOpen={() => openModal("sector", sector.id)}
                />
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                onClick={() => openModal("exhibitor-directory")}
                className="group inline-flex items-center gap-2 border border-ink/20 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand"
              >
                Browse Exhibitor Directory
                <span className="relative inline-flex h-5 w-5 items-center justify-center">
                  <ArrowUpRight className="absolute h-4 w-4 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </button>
              <button
                onClick={() => openModal("exhibitor")}
                className="group inline-flex items-center gap-2 bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Exhibit in Your Sector
                <span className="relative inline-flex h-5 w-5 items-center justify-center">
                  <ArrowUpRight className="absolute h-4 w-4 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}