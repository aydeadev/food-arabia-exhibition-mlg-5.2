"use client";

import * as React from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { X, ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";
import { galleryItems } from "@/lib/content";
import { cn } from "@/lib/utils";

export function GalleryModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [lightbox, setLightbox] = React.useState(false);

  const categories = React.useMemo(
    () => ["All", ...Array.from(new Set(galleryItems.map((g) => g.category)))],
    []
  );
  const [activeCategory, setActiveCategory] = React.useState("All");

  const filtered = React.useMemo(
    () =>
      activeCategory === "All"
        ? galleryItems
        : galleryItems.filter((g) => g.category === activeCategory),
    [activeCategory]
  );

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    setLightbox(true);
  };

  const next = () => setActiveIndex((i) => (i + 1) % filtered.length);
  const prev = () => setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);

  return (
    <>
      <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
        <DialogContent
          className="sm:max-w-[760px] max-h-[92vh] overflow-hidden flex flex-col"
          aria-describedby={undefined}
        >
          <DialogTitle className="font-display text-xl font-bold text-ink flex items-center gap-2">
            <ImageIcon className="h-5 w-5 text-brand" />
            Media Gallery
          </DialogTitle>

          {/* Category filter */}
          <div className="flex flex-wrap gap-1.5 mt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  activeCategory === cat
                    ? "bg-brand text-white"
                    : "bg-muted text-muted-foreground hover:bg-brand/10 hover:text-brand"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="mt-3 flex-1 overflow-y-auto scroll-area-custom -mx-1 px-1">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {filtered.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => openLightbox(i)}
                  className="group relative aspect-square overflow-hidden rounded-lg bg-muted"
                >
                  <Image
                    src={item.src}
                    alt={item.caption}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="text-[9px] uppercase tracking-wide text-white/60 mb-0.5">
                      {item.category}
                    </div>
                    <div className="text-[10px] text-white font-medium leading-tight line-clamp-2">
                      {item.caption}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <p className="mt-3 text-[11px] text-muted-foreground text-center">
            {filtered.length} items — illustrative preview. Full gallery with
            high-resolution media will be added after the event.
          </p>
        </DialogContent>
      </Dialog>

      {/* Lightbox */}
      {lightbox && filtered[activeIndex] && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 backdrop-blur-sm p-4"
          onClick={() => setLightbox(false)}
        >
          <button
            className="absolute top-5 right-5 text-white/70 hover:text-white"
            onClick={() => setLightbox(false)}
            aria-label="Close lightbox"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <div
            className="relative w-full max-w-4xl aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filtered[activeIndex].src}
              alt={filtered[activeIndex].caption}
              fill
              sizes="100vw"
              className="object-contain"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink to-transparent p-4">
              <div className="text-[10px] uppercase tracking-wide text-white/60 mb-1">
                {filtered[activeIndex].category}
              </div>
              <div className="text-sm text-white font-medium">
                {filtered[activeIndex].caption}
              </div>
              <div className="text-[10px] text-white/50 mt-1">
                {activeIndex + 1} / {filtered.length}
              </div>
            </div>
          </div>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </>
  );
}
