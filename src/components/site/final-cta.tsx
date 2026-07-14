"use client";

import * as React from "react";
import { ArrowRight, Download } from "lucide-react";
import { finalCtaContent } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";

export function FinalCTA() {
  const { openModal } = useUI();
  return (
    <section className="relative py-20 md:py-28 bg-brand text-white overflow-hidden">
      {/* decorative pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden
      />
      <div
        className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-dark/40 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -left-32 -bottom-32 h-96 w-96 rounded-full bg-black/20 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-frame container-px text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="h-px w-8 bg-white/50" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80">
            Join the inaugural edition
          </span>
          <span className="h-px w-8 bg-white/50" />
        </div>
        <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white text-balance max-w-3xl mx-auto leading-[1.05]">
          {finalCtaContent.title}
        </h2>
        <p className="mt-5 text-base md:text-lg text-white/85 max-w-xl mx-auto text-pretty">
          {finalCtaContent.body}
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            size="lg"
            onClick={() => openModal("visitor")}
            className="bg-white text-brand hover:bg-white/90 font-semibold shadow-xl"
          >
            {finalCtaContent.primaryCta}
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => openModal("exhibitor")}
            className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white font-semibold"
          >
            {finalCtaContent.secondaryCta}
          </Button>
          <button
            onClick={() => openModal("brochure")}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-white/85 hover:text-white transition-colors px-2 py-2"
          >
            <Download className="h-4 w-4" />
            {finalCtaContent.tertiaryCta}
          </button>
        </div>
      </div>
    </section>
  );
}
