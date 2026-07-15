"use client";

import * as React from "react";
import {
  Search,
  Users,
  Briefcase,
  Calendar,
  MapPin,
  Package,
  Newspaper,
  Mic2,
  HelpCircle,
  Download,
  Mail,
  Building2,
  X,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUI } from "@/components/site/ui-provider";

interface SearchItem {
  id: string;
  label: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
  keywords?: string;
}

export function SearchPalette() {
  const { openModal } = useUI();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Build search index
  const items: SearchItem[] = React.useMemo(
    () => [
      { id: "reg-visitor", label: "Register to Visit", category: "Action", icon: Users, action: () => openModal("visitor"), keywords: "sign up ticket register visitor" },
      { id: "book-stand", label: "Book a Stand", category: "Action", icon: Briefcase, action: () => openModal("exhibitor"), keywords: "exhibit stand book exhibitor" },
      { id: "download-brochure", label: "Download Brochure", category: "Action", icon: Download, action: () => openModal("brochure"), keywords: "brochure pdf download" },
      { id: "contact", label: "Contact the Team", category: "Action", icon: Mail, action: () => openModal("contact"), keywords: "contact email message" },
      { id: "sectors", label: "Browse Sectors", category: "Navigate", icon: Package, action: () => scrollToId("sectors"), keywords: "sectors categories food beverage" },
      { id: "exhibitors", label: "Exhibitor Directory", category: "Navigate", icon: Building2, action: () => openModal("exhibitor-directory"), keywords: "exhibitors directory companies brands" },
      { id: "programme", label: "Conference Programme", category: "Navigate", icon: Calendar, action: () => openModal("programme"), keywords: "programme schedule conference sessions" },
      { id: "speakers", label: "Featured Speakers", category: "Navigate", icon: Mic2, action: () => scrollToId("speakers"), keywords: "speakers keynote panel" },
      { id: "venue", label: "Venue & Travel", category: "Navigate", icon: MapPin, action: () => scrollToId("venue"), keywords: "venue travel algiers location" },
      { id: "news", label: "Latest News", category: "Navigate", icon: Newspaper, action: () => scrollToId("news"), keywords: "news updates articles" },
      { id: "faq", label: "FAQ", category: "Navigate", icon: HelpCircle, action: () => scrollToId("faq"), keywords: "faq questions help" },
      { id: "floor-plan", label: "Floor Plan", category: "Navigate", icon: MapPin, action: () => openModal("floor-plan"), keywords: "floor plan map halls" },
      { id: "gallery", label: "Media Gallery", category: "Navigate", icon: Newspaper, action: () => openModal("gallery"), keywords: "gallery photos media images" },
    ],
    [openModal]
  );

  const filtered = React.useMemo(() => {
    if (!query) return items;
    const q = query.toLowerCase();
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords?.toLowerCase().includes(q)
    );
  }, [query, items]);

  React.useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Cmd/Ctrl + K → open search
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    // Listen for custom trigger from header button
    const onTrigger = () => setOpen(true);
    window.addEventListener("fa-open-search", onTrigger);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("fa-open-search", onTrigger);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  React.useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setQuery("");
    }
  }, [open]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = filtered[activeIndex];
      if (item) {
        item.action();
        setOpen(false);
      }
    }
  };

  const handleItemClick = (item: SearchItem) => {
    item.action();
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center pt-[15vh] px-4 bg-ink/60 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl rounded-xl border border-border bg-card shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search input */}
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="h-5 w-5 text-muted-foreground flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search sections, actions, or pages…"
            className="flex-1 bg-transparent py-4 text-sm text-ink outline-none placeholder:text-muted-foreground"
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-[50vh] overflow-y-auto scroll-area-custom p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center">
              <Search className="h-8 w-8 text-muted-foreground/30 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">
                No results for &ldquo;{query}&rdquo;
              </p>
            </div>
          ) : (
            filtered.map((item, i) => {
              const Icon = item.icon;
              const isActive = i === activeIndex;
              return (
                <button
                  key={item.id}
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={() => handleItemClick(item)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                    isActive ? "bg-brand/10" : "hover:bg-muted"
                  )}
                >
                  <div
                    className={cn(
                      "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md",
                      isActive ? "bg-brand text-white" : "bg-muted text-muted-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className={cn("text-sm font-medium", isActive ? "text-brand" : "text-ink")}>
                      {item.label}
                    </div>
                    <div className="text-[10px] text-muted-foreground uppercase tracking-wide">
                      {item.category}
                    </div>
                  </div>
                  {isActive && <ArrowRight className="h-4 w-4 text-brand flex-shrink-0" />}
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-border px-4 py-2.5 flex items-center justify-between text-[10px] text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-border bg-muted px-1 py-0.5 font-medium">↑↓</kbd>
              Navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-border bg-muted px-1 py-0.5 font-medium">↵</kbd>
              Select
            </span>
          </div>
          <span>Food Arabia Search</span>
        </div>
      </div>
    </div>
  );
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
