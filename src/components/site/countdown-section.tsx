"use client";

import * as React from "react";
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";

function useCountdown(targetISO: string) {
  const [time, setTime] = React.useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  React.useEffect(() => {
    const target = new Date(targetISO).getTime();
    const update = () => {
      const diff = Math.max(0, target - Date.now());
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins: Math.floor((diff % 3600000) / 60000),
        secs: Math.floor((diff % 60000) / 1000),
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [targetISO]);
  return time;
}

export function CountdownSection() {
  const { openModal, t } = useUI();
  const countdown = useCountdown(siteConfig.eventDateISO);

  const units = [
    { label: "Days", value: countdown.days },
    { label: "Hours", value: countdown.hours },
    { label: "Minutes", value: countdown.mins },
    { label: "Seconds", value: countdown.secs },
  ];

  return (
    <section className="relative bg-ink text-white py-12 md:py-16 overflow-hidden">
      {/* decorative gradient */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(192,0,0,0.3), transparent 60%)",
        }}
        aria-hidden
      />
      {/* grain texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-frame container-px">
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-center">
          {/* Left: event info */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-px w-8 bg-brand" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                {t("header.startsIn")}
              </span>
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-balance">
              The inaugural Food Arabia Exhibition is approaching
            </h2>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/70">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-brand" />
                {siteConfig.eventDate}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-brand" />
                {siteConfig.venue}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-brand" />
                {siteConfig.openingHours}
              </span>
            </div>
          </div>

          {/* Right: countdown units */}
          <div className="flex items-center gap-2 md:gap-3">
            {units.map((unit, i) => (
              <React.Fragment key={unit.label}>
                {i > 0 && (
                  <span className="font-display text-2xl md:text-3xl font-bold text-brand/60">:</span>
                )}
                <div className="flex flex-col items-center min-w-[60px] md:min-w-[72px]">
                  <div className="relative">
                    <div className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                      <span className="font-display text-2xl md:text-4xl font-bold text-white tabular-nums tracking-tight">
                        {String(unit.value).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 text-[10px] uppercase tracking-[0.14em] text-white/50 font-medium">
                    {unit.label}
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* CTA row */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-6 border-t border-white/10">
          <p className="text-sm text-white/60 mr-auto">
            Secure your place at the inaugural edition.
          </p>
          <Button
            onClick={() => openModal("visitor")}
            className="bg-brand text-white hover:bg-brand-dark font-semibold"
          >
            {t("hero.registerVisit")}
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
