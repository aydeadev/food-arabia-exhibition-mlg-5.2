"use client";

import * as React from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { extendedTestimonials } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function TestimonialsCarousel() {
  const [active, setActive] = React.useState(0);
  const { openModal } = useUI();
  const count = extendedTestimonials.length;

  const next = () => setActive((i) => (i + 1) % count);
  const prev = () => setActive((i) => (i - 1 + count) % count);

  // Auto-advance every 6 seconds
  React.useEffect(() => {
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [count]);

  return (
    <section className="py-20 md:py-28 bg-secondary/50">
      <div className="mx-auto max-w-frame container-px">
        <SectionHeading
          eyebrow="Hear from the industry"
          title="What participants say about trade platforms like Food Arabia"
        />

        <div className="mt-12 max-w-4xl mx-auto">
          {/* Main carousel */}
          <div className="relative">
            {/* Large quote icon */}
            <Quote className="absolute -top-4 left-1/2 -translate-x-1/2 h-12 w-12 text-brand/15" />

            <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 md:p-12">
              {/* Slides */}
              <div className="relative min-h-[200px]">
                {extendedTestimonials.map((t, i) => (
                  <figure
                    key={t.id}
                    className={cn(
                      "absolute inset-0 transition-all duration-500",
                      i === active
                        ? "opacity-100 translate-x-0"
                        : i < active
                          ? "opacity-0 -translate-x-8 pointer-events-none"
                          : "opacity-0 translate-x-8 pointer-events-none"
                    )}
                  >
                    <blockquote className="text-center">
                      {/* Stars */}
                      <div className="flex justify-center gap-0.5 mb-4">
                        {[...Array(5)].map((_, s) => (
                          <Star key={s} className="h-4 w-4 fill-brand text-brand" />
                        ))}
                      </div>
                      <p className="font-display text-lg md:text-2xl font-medium text-ink leading-relaxed text-balance">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                      <figcaption className="mt-6 flex items-center justify-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/10 text-brand font-display font-bold text-sm">
                          {t.sector.charAt(0)}
                        </div>
                        <div className="text-left">
                          <div className="text-sm font-semibold text-ink">{t.perspective}</div>
                          <div className="text-xs text-muted-foreground">
                            {t.role} · {t.sector}
                          </div>
                        </div>
                      </figcaption>
                    </blockquote>
                  </figure>
                ))}
              </div>

              {/* Navigation arrows */}
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-background border border-border text-muted-foreground hover:bg-brand hover:text-white hover:border-brand transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-background border border-border text-muted-foreground hover:bg-brand hover:text-white hover:border-brand transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Dots indicator */}
          <div className="mt-6 flex justify-center gap-2">
            {extendedTestimonials.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setActive(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={cn(
                  "h-2 rounded-full transition-all",
                  i === active ? "w-8 bg-brand" : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                )}
              />
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Testimonials reflect industry perspectives on regional food trade
            platforms. Attributed quotes from named participants will be added
            once confirmed.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            onClick={() => openModal("visitor")}
            className="bg-brand text-white hover:bg-brand-dark font-semibold"
          >
            Register to Visit
          </Button>
        </div>
      </div>
    </section>
  );
}
