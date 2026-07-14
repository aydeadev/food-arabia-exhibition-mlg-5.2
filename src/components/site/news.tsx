"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { newsItems } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { useUI } from "@/components/site/ui-provider";

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function News() {
  const { openModal } = useUI();
  return (
    <section id="news" className="py-20 md:py-28 bg-background scroll-mt-32">
      <div className="mx-auto max-w-frame container-px">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Latest News"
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

        <div className="grid md:grid-cols-3 gap-6">
          {newsItems.map((item, i) => (
            <article
              key={item.id}
              onClick={() => openModal("news", item.id)}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card hover:shadow-lg hover:-translate-y-1 hover:border-brand/40 transition-all duration-300 cursor-pointer"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 33vw, 400px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority={i === 0}
                />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center rounded-full bg-brand px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-2">
                  {formatDate(item.date)}
                </div>
                <h3 className="font-display font-semibold text-ink text-base leading-snug text-balance group-hover:text-brand transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                  {item.excerpt}
                </p>
                <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                  <span className="text-xs font-medium text-brand inline-flex items-center gap-1">
                    Read more
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
