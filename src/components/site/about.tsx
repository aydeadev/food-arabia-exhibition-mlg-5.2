"use client";

import * as React from "react";
import { Quote, Target, Eye, Heart } from "lucide-react";
import { aboutContent, testimonials } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";

export function About() {
  const { openModal } = useUI();
  return (
    <section id="about" className="py-20 md:py-28 bg-background scroll-mt-32">
      <div className="mx-auto max-w-frame container-px">
        <SectionHeading
          eyebrow={aboutContent.eyebrow}
          title={aboutContent.title}
          description={aboutContent.body}
        />

        {/* Pillars */}
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          <div className="rounded-xl border border-border bg-card p-6 md:p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand mb-4">
              <Target className="h-5 w-5" />
            </div>
            <h3 className="font-display font-bold text-ink text-lg mb-2">
              Our Mission
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {aboutContent.mission}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 md:p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand mb-4">
              <Eye className="h-5 w-5" />
            </div>
            <h3 className="font-display font-bold text-ink text-lg mb-2">
              Our Vision
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {aboutContent.vision}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 md:p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand mb-4">
              <Heart className="h-5 w-5" />
            </div>
            <h3 className="font-display font-bold text-ink text-lg mb-2">
              Our Values
            </h3>
            <ul className="space-y-1.5">
              {aboutContent.values.map((v) => (
                <li
                  key={v}
                  className="text-sm text-muted-foreground flex items-center gap-2"
                >
                  <span className="h-1 w-1 rounded-full bg-brand" />
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-10 rounded-xl bg-ink text-white p-6 md:p-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-px w-8 bg-brand" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              What visitors can expect
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {aboutContent.highlights.map((h) => (
              <div
                key={h}
                className="rounded-lg border border-white/10 bg-white/[0.03] p-4 hover:bg-white/[0.06] transition-colors"
              >
                <div className="text-sm font-medium text-white/90 leading-snug">
                  {h}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-16">
          <SectionHeading
            eyebrow="Hear from the industry"
            title="What participants say about trade platforms like Food Arabia"
          />
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <figure
                key={i}
                className="relative rounded-xl border border-border bg-secondary/40 p-6 md:p-7"
              >
                <Quote className="h-7 w-7 text-brand/30 mb-4" />
                <blockquote className="text-sm md:text-[15px] text-ink/85 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 pt-4 border-t border-border">
                  <div className="text-sm font-semibold text-ink">
                    {t.author}
                  </div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-5 text-center text-xs text-muted-foreground">
            Testimonials reflect industry perspectives on regional food trade
            platforms. Attributed quotes from named participants will be added
            once confirmed.
          </p>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            onClick={() => openModal("visitor")}
            className="bg-brand text-white hover:bg-brand-dark font-semibold"
          >
            Register to Visit
          </Button>
          <Button
            variant="outline"
            onClick={() => openModal("contact")}
            className="border-border text-ink hover:bg-muted font-medium"
          >
            Contact the Team
          </Button>
        </div>
      </div>
    </section>
  );
}
