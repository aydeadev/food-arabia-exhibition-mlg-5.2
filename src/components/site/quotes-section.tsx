"use client";

import * as React from "react";
import Image from "next/image";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { testimonials } from "@/lib/content";
import { cn } from "@/lib/utils";

export function QuotesSection() {
  const [active, setActive] = React.useState(0);
  const count = testimonials.length;

  const next = () => setActive((i) => (i + 1) % count);
  const prev = () => setActive((i) => (i - 1 + count) % count);

  React.useEffect(() => {
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [count]);

  // Decorative images for each testimonial
  const images = [
    "/images/experiences/matchmaking.png",
    "/images/experiences/launches.png",
    "/images/experiences/demonstrations.png",
  ];

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="px-6 lg:px-10">
        <div className="mx-auto max-w-5xl">
          {/* Heading */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="h-px w-8 bg-brand" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                Hear From The Industry
              </span>
              <span className="h-px w-8 bg-brand" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink tracking-tight">
              What participants say
            </h2>
          </div>

          {/* Two-column layout: image left, quote right */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left — image */}
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                {images.map((src, i) => (
                  <Image
                    key={i}
                    src={src}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className={cn(
                      "object-cover transition-opacity duration-700",
                      i === active ? "opacity-100" : "opacity-0"
                    )}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />
              </div>
              {/* Decorative quote icon */}
              <div className="absolute -top-4 -left-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-lg">
                <Quote className="h-5 w-5" />
              </div>
            </div>

            {/* Right — quote */}
            <div>
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-brand text-brand" />
                ))}
              </div>

              {/* Quote text */}
              <div className="relative min-h-[140px]">
                {testimonials.map((t, i) => (
                  <blockquote
                    key={i}
                    className={cn(
                      "absolute inset-0 transition-all duration-500",
                      i === active
                        ? "opacity-100 translate-y-0"
                        : i < active
                          ? "opacity-0 -translate-y-4"
                          : "opacity-0 translate-y-4"
                    )}
                  >
                    <p className="font-display text-lg md:text-xl font-medium text-ink leading-relaxed text-balance italic">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <figcaption className="mt-4">
                      <div className="text-sm font-semibold text-ink">{t.author}</div>
                      <div className="text-xs text-muted-foreground">{t.role}</div>
                    </figcaption>
                  </blockquote>
                ))}
              </div>

              {/* Navigation */}
              <div className="flex items-center gap-3 mt-8">
                <button
                  onClick={prev}
                  aria-label="Previous quote"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-brand hover:text-white hover:border-brand transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={next}
                  aria-label="Next quote"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-brand hover:text-white hover:border-brand transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                {/* Dots */}
                <div className="flex gap-1.5 ml-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActive(i)}
                      aria-label={`Quote ${i + 1}`}
                      className={cn(
                        "h-1.5 rounded-full transition-all",
                        i === active ? "w-6 bg-brand" : "w-1.5 bg-border"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <p className="mt-8 text-center text-[11px] text-muted-foreground">
            Testimonials reflect industry perspectives on regional food trade platforms.
          </p>
        </div>
      </div>
    </section>
  );
}
