"use client";

import * as React from "react";
import { Bookmark, BookmarkCheck, Trash2, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useUI } from "@/components/site/ui-provider";
import { sampleExhibitors } from "@/lib/content";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "fa-bookmarked-exhibitors";

function useBookmarks(refreshKey?: number) {
  const [bookmarks, setBookmarks] = React.useState<string[]>([]);

  React.useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setBookmarks(JSON.parse(stored));
    } catch {
      // ignore
    }
  }, [refreshKey]);

  const toggle = (id: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(id)
        ? prev.filter((b) => b !== id)
        : [...prev, id];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const remove = (id: string) => {
    setBookmarks((prev) => {
      const next = prev.filter((b) => b !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  return { bookmarks, toggle, remove };
}

export function BookmarkButton({
  exhibitorId,
  className,
}: {
  exhibitorId: string;
  className?: string;
}) {
  const { bookmarks, toggle } = useBookmarks();
  const isBookmarked = bookmarks.includes(exhibitorId);

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        toggle(exhibitorId);
      }}
      aria-label={isBookmarked ? "Remove bookmark" : "Save exhibitor"}
      className={cn(
        "flex h-8 w-8 items-center justify-center rounded-full transition-all",
        isBookmarked
          ? "text-brand bg-brand/10 hover:bg-brand/20"
          : "text-muted-foreground hover:text-brand hover:bg-muted",
        className
      )}
    >
      {isBookmarked ? (
        <BookmarkCheck className="h-4 w-4" />
      ) : (
        <Bookmark className="h-4 w-4" />
      )}
    </button>
  );
}

export function BookmarksModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [refreshKey, setRefreshKey] = React.useState(0);
  // Re-read localStorage every time the modal opens
  React.useEffect(() => {
    if (open) setRefreshKey((k) => k + 1);
  }, [open]);
  const { bookmarks, remove } = useBookmarks(refreshKey);
  const { openModal } = useUI();
  const bookmarkedExhibitors = sampleExhibitors.filter((e) =>
    bookmarks.includes(e.id)
  );

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="sm:max-w-[560px] max-h-[92vh] overflow-y-auto scroll-area-custom"
        aria-describedby={undefined}
      >
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <span className="h-px w-6 bg-brand" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
              Saved Exhibitors
            </span>
          </div>
          <DialogTitle className="font-display text-2xl font-bold text-ink flex items-center gap-2">
            <BookmarkCheck className="h-5 w-5 text-brand" />
            Your bookmarked exhibitors
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            {bookmarkedExhibitors.length === 0
              ? "You haven't saved any exhibitors yet. Browse the directory and bookmark companies to revisit them later."
              : `${bookmarkedExhibitors.length} exhibitor${bookmarkedExhibitors.length === 1 ? "" : "s"} saved.`}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-2">
          {bookmarkedExhibitors.length === 0 ? (
            <div className="py-12 text-center">
              <Bookmark className="h-10 w-10 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-sm text-muted-foreground mb-4">
                No saved exhibitors yet.
              </p>
              <Button
                onClick={() => {
                  onClose();
                  openModal("exhibitor-directory");
                }}
                className="bg-brand text-white hover:bg-brand-dark font-semibold"
              >
                Browse exhibitor directory
              </Button>
            </div>
          ) : (
            bookmarkedExhibitors.map((ex) => (
              <div
                key={ex.id}
                className="group flex items-center gap-3 rounded-lg border border-border bg-card p-3"
              >
                <button
                  onClick={() => {
                    onClose();
                    openModal("exhibitor-profile", ex.id);
                  }}
                  className="flex items-center gap-3 flex-1 min-w-0 text-left"
                >
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand text-xs font-bold">
                    {ex.name.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-ink truncate group-hover:text-brand transition-colors">
                      {ex.name}
                    </div>
                    <div className="text-[11px] text-muted-foreground truncate">
                      {ex.country} · {ex.sector} · Stand {ex.stand}
                    </div>
                  </div>
                </button>
                <button
                  onClick={() => remove(ex.id)}
                  aria-label="Remove bookmark"
                  className="flex-shrink-0 text-muted-foreground hover:text-red-500 p-1"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {bookmarkedExhibitors.length > 0 && (
          <div className="mt-4 pt-4 border-t border-border flex justify-end">
            <Button variant="outline" size="sm" onClick={onClose} className="border-border">
              Close
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
