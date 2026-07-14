"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { newsItems } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { useUI } from "@/components/site/ui-provider";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function News() {
  const { openModal } = useUI();
  const [hero, ...rest] = newsItems;

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="px-6 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow="News & Insights"
              title="Updates from Food Arabia"
              align="left"
              className="!mb-0"
            />
            <Link
              href="/news"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-dark"
            >
              View all news
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Hero article (left 2/3) + first small article (right 1/3) */}
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            {/* Hero article */}
            <article
              onClick={() => openModal("news", hero.id)}
              className="group relative md:col-span-2 rounded-2xl overflow-hidden cursor-pointer h-80 md:h-96"
            >
              <Image
                src={hero.image}
                alt={hero.title}
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="rounded bg-brand px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                    {hero.category}
                  </span>
                  <span className="text-xs text-white/60">{formatDate(hero.date)}</span>
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold text-white leading-tight text-balance">
                  {hero.title}
                </h3>
                <p className="mt-2 text-sm text-white/70 line-clamp-2 max-w-lg">{hero.excerpt}</p>
              </div>
            </article>

            {/* Second article — vertical card */}
            {rest[0] && (
              <article
                onClick={() => openModal("news", rest[0].id)}
                className="group relative rounded-2xl overflow-hidden cursor-pointer h-80 md:h-96"
              >
                <Image
                  src={rest[0].image}
                  alt={rest[0].title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="rounded bg-brand px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                      {rest[0].category}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-white leading-tight text-balance">
                    {rest[0].title}
                  </h3>
                </div>
              </article>
            )}
          </div>

          {/* Remaining articles row */}
          <div className="grid md:grid-cols-3 gap-4">
            {rest.slice(1).map((item) => (
              <article
                key={item.id}
                onClick={() => openModal("news", item.id)}
                className="group flex flex-col rounded-xl border border-border bg-card overflow-hidden cursor-pointer hover:shadow-md transition-all"
              >
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <div className="text-[10px] uppercase tracking-wide text-muted-foreground mb-1">
                    {formatDate(item.date)}
                  </div>
                  <h3 className="font-display font-semibold text-ink text-sm leading-snug line-clamp-2 group-hover:text-brand transition-colors">
                    {item.title}
                  </h3>
                  <div className="mt-auto pt-3">
                    <span className="text-xs font-medium text-brand inline-flex items-center gap-0.5">
                      Read more
                      <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
