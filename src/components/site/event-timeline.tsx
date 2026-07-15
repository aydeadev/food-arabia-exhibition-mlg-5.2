"use client";

import * as React from "react";
import { CheckCircle2, Circle, Calendar, ArrowRight } from "lucide-react";
import { eventTimeline } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function EventTimeline() {
  const { openModal } = useUI();
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-frame container-px">
        <SectionHeading
          eyebrow="Event Timeline"
          title="Key milestones on the road to Food Arabia"
          description="From exhibitor recruitment to the three-day exhibition — here are the key dates and phases."
        />

        <div className="mt-14 relative">
          {/* Vertical line (desktop) / Horizontal line (mobile) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />

          <div className="space-y-8 md:space-y-0">
            {eventTimeline.map((item, i) => {
              const isLeft = i % 2 === 0;
              const isLast = i === eventTimeline.length - 1;
              return (
                <div
                  key={item.id}
                  className={cn(
                    "relative md:grid md:grid-cols-2 md:gap-8 items-center",
                    !isLast && "md:pb-12"
                  )}
                >
                  {/* Connector dot — desktop */}
                  <div className="hidden md:flex absolute left-1/2 top-6 -translate-x-1/2 z-10">
                    <div
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full border-2 bg-background",
                        item.status === "active"
                          ? "border-brand bg-brand"
                          : item.status === "event"
                            ? "border-brand"
                            : "border-border"
                      )}
                    >
                      {item.status === "active" && (
                        <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                      )}
                      {item.status === "event" && (
                        <CheckCircle2 className="h-3 w-3 text-brand" />
                      )}
                    </div>
                  </div>

                  {/* Content card */}
                  <div
                    className={cn(
                      "md:col-span-1",
                      isLeft ? "md:pr-12 md:text-right" : "md:col-start-2 md:pl-12"
                    )}
                  >
                    <div
                      className={cn(
                        "relative rounded-xl border bg-card p-5 md:p-6 transition-all hover:shadow-md",
                        item.status === "active"
                          ? "border-brand/40 shadow-sm"
                          : item.status === "event"
                            ? "border-brand/30 bg-brand/5"
                            : "border-border"
                      )}
                    >
                      {/* Phase badge */}
                      <div
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide mb-3",
                          isLeft ? "md:mr-0" : "",
                          item.status === "active"
                            ? "bg-brand text-white"
                            : item.status === "event"
                              ? "bg-brand/10 text-brand"
                              : "bg-muted text-muted-foreground"
                        )}
                      >
                        {item.status === "active" && (
                          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                        )}
                        {item.phase}
                      </div>

                      <div
                        className={cn(
                          "flex items-center gap-1.5 text-[11px] text-muted-foreground mb-2",
                          isLeft ? "md:justify-end" : ""
                        )}
                      >
                        <Calendar className="h-3 w-3 text-brand" />
                        {item.date}
                      </div>

                      <h3 className="font-display font-bold text-ink text-base md:text-lg leading-tight mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>

                      {item.status === "active" && (
                        <Button
                          onClick={() => openModal("exhibitor")}
                          size="sm"
                          className={cn(
                            "mt-4 bg-brand text-white hover:bg-brand-dark font-semibold text-xs",
                            isLeft ? "md:ml-auto" : ""
                          )}
                        >
                          Book a stand
                          <ArrowRight className="ml-1 h-3.5 w-3.5" />
                        </Button>
                      )}
                      {item.status === "upcoming" && (
                        <Button
                          onClick={() => openModal("visitor")}
                          variant="ghost"
                          size="sm"
                          className={cn(
                            "mt-4 text-brand hover:text-brand-dark hover:bg-brand/5 font-medium text-xs",
                            isLeft ? "md:ml-auto" : ""
                          )}
                        >
                          Get notified
                          <ArrowRight className="ml-1 h-3.5 w-3.5" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
