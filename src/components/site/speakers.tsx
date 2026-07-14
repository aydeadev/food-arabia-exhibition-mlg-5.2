"use client";

import * as React from "react";
import { ArrowRight, Mic2, Award, Building2 } from "lucide-react";
import { featuredSpeakers, programmeThemes } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";

// Avatar gradient colors per speaker index
const avatarGradients = [
  "from-amber-600 to-red-700",
  "from-blue-600 to-indigo-700",
  "from-emerald-600 to-teal-700",
  "from-rose-600 to-pink-700",
  "from-violet-600 to-purple-700",
  "from-orange-600 to-amber-700",
] as const;

export function Speakers() {
  const { openModal } = useUI();
  return (
    <section id="speakers" className="py-20 md:py-28 bg-background scroll-mt-32">
      <div className="mx-auto max-w-frame container-px">
        <SectionHeading
          eyebrow="Featured Speakers"
          title="Industry leaders shaping the programme"
          description="An illustrative preview of the calibre of speakers Food Arabia will bring to the conference programme. Confirmed speakers will be announced in the lead-up to the event."
        />

        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-6">
          {featuredSpeakers.map((speaker, i) => {
            const gradient = avatarGradients[i % avatarGradients.length];
            const theme = programmeThemes.find((t) => t.id === speaker.theme);
            return (
              <button
                key={speaker.id}
                onClick={() => openModal("speaker", speaker.id)}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 hover:border-brand/40 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 text-left cursor-pointer"
              >
                {/* gradient accent */}
                <div
                  className={`absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${gradient} opacity-10 transition-opacity duration-300 group-hover:opacity-20`}
                  aria-hidden
                />

                <div className="relative flex items-center gap-3 mb-4">
                  {/* Avatar with initials */}
                  <div
                    className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${gradient} text-white font-display font-bold text-lg shadow-sm`}
                  >
                    {speaker.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-semibold text-ink text-sm leading-tight truncate">
                      {speaker.name}
                    </h3>
                    <p className="text-[11px] text-muted-foreground mt-0.5 truncate">
                      {speaker.role}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground mb-2">
                  <Building2 className="h-3 w-3 text-brand/70" />
                  <span className="truncate">{speaker.organization}</span>
                </div>

                <div className="pt-3 border-t border-border">
                  <div className="flex items-start gap-1.5">
                    <Mic2 className="h-3.5 w-3.5 text-brand flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-ink/80 leading-relaxed line-clamp-2">
                      {speaker.topic}
                    </p>
                  </div>
                  {theme && (
                    <span className="mt-2 inline-block rounded-full bg-brand/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-brand">
                      {theme.name}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Trust note + CTA */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Award className="h-3.5 w-3.5 text-brand" />
            Speaker profiles shown are illustrative. Confirmed speakers will be
            announced closer to the event.
          </div>
          <Button
            onClick={() => openModal("programme")}
            variant="outline"
            className="border-brand text-brand hover:bg-brand hover:text-white font-medium"
          >
            View conference programme
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
