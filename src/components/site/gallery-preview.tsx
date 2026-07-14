"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight, ImageIcon, Play } from "lucide-react";
import { galleryItems } from "@/lib/content";
import { SectionHeading } from "@/components/site/section-heading";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";

export function GalleryPreview() {
  const { openModal } = useUI();
  // Show first 6 items in the preview grid
  const previewItems = galleryItems.slice(0, 6);

  return (
    <section id="gallery" className="py-20 md:py-28 bg-secondary/50 scroll-mt-32">
      <div className="mx-auto max-w-frame container-px">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Media Gallery"
            title="A look at the Food Arabia experience"
            align="left"
            className="!mb-0"
          />
          <Button
            onClick={() => openModal("gallery")}
            variant="outline"
            className="border-brand text-brand hover:bg-brand hover:text-white font-medium"
          >
            <ImageIcon className="mr-1.5 h-4 w-4" />
            Open full gallery
          </Button>
        </div>

        {/* Mosaic grid — varied tile sizes for visual interest */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {previewItems.map((item, i) => (
            <button
              key={item.id}
              onClick={() => openModal("gallery")}
              className={`group relative overflow-hidden rounded-xl bg-ink ${
                i === 0
                  ? "col-span-2 row-span-2 aspect-square md:aspect-auto md:min-h-[320px]"
                  : "aspect-square"
              }`}
            >
              <Image
                src={item.src}
                alt={item.caption}
                fill
                sizes={i === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 text-left">
                <div className="text-[9px] uppercase tracking-wide text-brand font-semibold mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.category}
                </div>
                <div className={`text-white font-medium leading-tight line-clamp-2 ${i === 0 ? "text-sm md:text-base" : "text-xs"}`}>
                  {item.caption}
                </div>
              </div>
              {/* Play icon overlay for first tile */}
              {i === 0 && (
                <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-brand/90 text-white backdrop-blur-sm">
                  <Play className="h-4 w-4 fill-white ml-0.5" />
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
          <span>{galleryItems.length} items in the gallery</span>
          <button
            onClick={() => openModal("gallery")}
            className="group inline-flex items-center gap-1 font-semibold text-brand hover:text-brand-dark"
          >
            Browse all
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
