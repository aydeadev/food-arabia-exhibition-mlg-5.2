"use client";

import * as React from "react";
import { Globe2, Building2, Users, Briefcase, Mic2, Package } from "lucide-react";

const tickerItems = [
  { icon: Users, text: "20,000+ expected trade visitors" },
  { icon: Building2, text: "500+ exhibitors" },
  { icon: Globe2, text: "30+ countries represented" },
  { icon: Mic2, text: "200+ conference speakers" },
  { icon: Package, text: "8 sector zones" },
  { icon: Briefcase, text: "B2B matchmaking" },
] as const;

export function ValueTicker() {
  // Duplicate items for seamless marquee loop
  const items = [...tickerItems, ...tickerItems];
  return (
    <div className="relative bg-ink text-white py-3 overflow-hidden border-y border-white/5">
      {/* fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-ink to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-ink to-transparent z-10 pointer-events-none" />

      <div className="flex w-max animate-marquee">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <div
              key={i}
              className="flex items-center gap-2 px-6 whitespace-nowrap"
            >
              <Icon className="h-4 w-4 text-brand flex-shrink-0" />
              <span className="text-sm font-medium text-white/85">
                {item.text}
              </span>
              <span className="ml-6 text-white/20">•</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
