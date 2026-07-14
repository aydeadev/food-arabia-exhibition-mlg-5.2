"use client";

import * as React from "react";
import Image from "next/image";
import { experiences } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";

export function Experiences() {
  const [active, setActive] = React.useState(0);
  const { openModal } = useUI();
  const current = experiences[active];

  return (
    <section
      id="experiences"
      className="py-20 md:py-28 bg-secondary/50 scroll-mt-32"
    >
      <div className="mx-auto max-w-frame container-px">
        <SectionHeading
          eyebrow="Event Experiences"
          title="More than an exhibition floor"
          description="Food Arabia brings together a conference programme, live demonstrations, business matchmaking, product launches, an innovation showcase, and country pavilions."
        />

        <div className="mt-12 grid lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Media panel */}
          <div className="relative aspect-[4/3] lg:aspect-auto rounded-xl overflow-hidden bg-ink min-h-[320px]">
            {experiences.map((exp, i) => (
              <Image
                key={exp.id}
                src={exp.image}
                alt={exp.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={cn(
                  "object-cover transition-opacity duration-500",
                  i === active ? "opacity-100" : "opacity-0"
                )}
                priority={i === 0}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <div className="flex items-center gap-2 mb-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">
                  Experience
                </span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-white">
                {current.title}
              </h3>
            </div>
            {/* index indicator */}
            <div className="absolute top-5 right-5 flex gap-1.5">
              {experiences.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === active ? "w-6 bg-brand" : "w-1.5 bg-white/40 hover:bg-white/70"
                  )}
                  aria-label={`View experience ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Selector list */}
          <div className="flex flex-col">
            <div className="flex-1 flex flex-col">
              {experiences.map((exp, i) => (
                <button
                  key={exp.id}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={cn(
                    "group relative text-left border-b border-border py-5 px-4 md:px-5 -mx-4 md:-mx-5 rounded-lg transition-all duration-300",
                    i === active
                      ? "bg-card shadow-sm"
                      : "hover:bg-card/50"
                  )}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        "flex-shrink-0 flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold transition-colors",
                        i === active
                          ? "bg-brand text-white"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3">
                        <h4
                          className={cn(
                            "font-display font-semibold transition-colors",
                            i === active ? "text-brand text-lg" : "text-ink text-base"
                          )}
                        >
                          {exp.title}
                        </h4>
                        <ArrowRight
                          className={cn(
                            "h-4 w-4 flex-shrink-0 transition-all",
                            i === active
                              ? "text-brand translate-x-0 opacity-100"
                              : "text-muted-foreground -translate-x-1 opacity-0 group-hover:opacity-60"
                          )}
                        />
                      </div>
                      <p
                        className={cn(
                          "mt-1 text-sm leading-relaxed transition-all",
                          i === active
                            ? "text-muted-foreground max-h-32 opacity-100"
                            : "text-muted-foreground/70 max-h-0 lg:max-h-32 opacity-0 lg:opacity-70 overflow-hidden"
                        )}
                      >
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-xs text-muted-foreground">
                {active + 1} / {experiences.length} experiences
              </p>
              <Button
                variant="outline"
                onClick={() => openModal("visitor")}
                className="border-brand text-brand hover:bg-brand hover:text-white font-medium"
              >
                Register to attend
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
