"use client";

import * as React from "react";
import { Check, Star, Crown, Award, Gem, ArrowRight } from "lucide-react";
import { sponsorshipTiers } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const tierIcons = { Platinum: Crown, Gold: Award, Silver: Gem } as const;

export function SponsorshipTiers() {
  const { openModal } = useUI();
  return (
    <section id="sponsorship" className="py-20 md:py-28 bg-secondary/50 scroll-mt-32">
      <div className="mx-auto max-w-frame container-px">
        <SectionHeading
          eyebrow="Sponsorship Opportunities"
          title="Become a Food Arabia sponsor"
          description="Three tiers of visibility and engagement — from essential brand presence to maximum exclusivity. All packages are customisable to your goals."
        />

        <div className="mt-12 grid md:grid-cols-3 gap-6 items-start">
          {sponsorshipTiers.map((tier) => {
            const Icon = tierIcons[tier.name as keyof typeof tierIcons] ?? Star;
            return (
              <div
                key={tier.id}
                className={cn(
                  "relative rounded-2xl border bg-card p-6 md:p-8 transition-all duration-300 hover:-translate-y-1",
                  tier.highlight
                    ? "border-brand shadow-xl md:scale-105 md:-mt-2"
                    : "border-border hover:shadow-md"
                )}
              >
                {tier.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-md">
                      <Star className="h-2.5 w-2.5 fill-white" />
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Tier icon */}
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-xl mb-4",
                    tier.highlight
                      ? "bg-brand text-white"
                      : "bg-brand/10 text-brand"
                  )}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="font-display text-2xl font-bold text-ink">{tier.name}</h3>
                <p className="text-sm text-muted-foreground mt-1 mb-4">{tier.tagline}</p>

                <div className="flex items-baseline gap-1 mb-5 pb-5 border-b border-border">
                  <span className="font-display text-3xl font-bold text-ink">{tier.price}</span>
                  <span className="text-xs text-muted-foreground">/ package</span>
                </div>

                <ul className="space-y-2.5 mb-6">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-ink/85">
                      <span
                        className={cn(
                          "flex-shrink-0 mt-0.5",
                          tier.highlight ? "text-brand" : "text-brand/70"
                        )}
                      >
                        <Check className="h-4 w-4" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => openModal("contact")}
                  className={cn(
                    "w-full font-semibold",
                    tier.highlight
                      ? "bg-brand text-white hover:bg-brand-dark"
                      : "border border-brand text-brand hover:bg-brand hover:text-white bg-transparent"
                  )}
                  variant={tier.highlight ? "default" : "outline"}
                >
                  Enquire about {tier.name}
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          All sponsorship packages are customisable. Contact the team to discuss
          your specific goals and budget.
        </p>
      </div>
    </section>
  );
}
