"use client";

import * as React from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Clock, User, ArrowRight, Calendar } from "lucide-react";
import { newsArticles, newsItems } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function NewsArticleModal({
  open,
  newsId,
  onClose,
}: {
  open: boolean;
  newsId?: string;
  onClose: () => void;
}) {
  const { openModal } = useUI();
  const article = newsId ? newsArticles[newsId] : undefined;
  const newsItem = newsItems.find((n) => n.id === newsId);

  return (
    <Dialog open={open && !!article} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="sm:max-w-[640px] max-h-[92vh] overflow-y-auto scroll-area-custom"
        aria-describedby={undefined}
      >
        {article && newsItem && (
          <>
            {newsItem.image && (
              <div className="relative aspect-[21/9] -mx-6 -mt-6 mb-2 overflow-hidden sm:rounded-t-lg">
                <Image
                  src={newsItem.image}
                  alt={article.title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center rounded-full bg-brand px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                    {article.category}
                  </span>
                </div>
              </div>
            )}
            <DialogHeader>
              <DialogTitle className="font-display text-2xl font-bold text-ink leading-tight text-balance">
                {article.title}
              </DialogTitle>
              <DialogDescription className="sr-only">
                Article published on {formatDate(article.date)}
              </DialogDescription>
            </DialogHeader>

            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground pb-4 border-b border-border">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-brand" />
                {formatDate(article.date)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-brand" />
                {article.readTime}
              </span>
              <span className="flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-brand" />
                {article.author}
              </span>
            </div>

            <div className="prose prose-sm max-w-none mt-4 space-y-4">
              {article.body.map((para, i) => (
                <p
                  key={i}
                  className="text-[15px] leading-relaxed text-ink/85"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                Want updates like this in your inbox?
              </p>
              <Button
                onClick={() => openModal("visitor")}
                size="sm"
                className="bg-brand text-white hover:bg-brand-dark font-semibold w-full sm:w-auto"
              >
                Register for updates
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
