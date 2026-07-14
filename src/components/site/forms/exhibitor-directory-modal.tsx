"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, MapPin, Building2, Star, X, Info, ArrowRight } from "lucide-react";
import { sampleExhibitors, sectors } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";

export function ExhibitorDirectoryModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { openModal } = useUI();
  const [query, setQuery] = React.useState("");
  const [sectorFilter, setSectorFilter] = React.useState<string>("all");
  const [countryFilter, setCountryFilter] = React.useState<string>("all");

  const countries = React.useMemo(
    () => [...new Set(sampleExhibitors.map((e) => e.country))].sort(),
    []
  );

  const filtered = React.useMemo(() => {
    return sampleExhibitors.filter((e) => {
      if (sectorFilter !== "all" && e.sector !== sectorFilter) return false;
      if (countryFilter !== "all" && e.country !== countryFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          e.name.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q) ||
          e.sector.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, sectorFilter, countryFilter]);

  const clearFilters = () => {
    setQuery("");
    setSectorFilter("all");
    setCountryFilter("all");
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="sm:max-w-[760px] max-h-[92vh] overflow-hidden flex flex-col"
        aria-describedby={undefined}
      >
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <span className="h-px w-6 bg-brand" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
              Exhibitor Directory
            </span>
          </div>
          <DialogTitle className="font-display text-2xl font-bold text-ink">
            Explore participating companies
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Search and filter by sector or country. Sample profiles shown below
            are illustrative — the full directory will populate as exhibitors
            are confirmed.
          </DialogDescription>
        </DialogHeader>

        {/* Filters */}
        <div className="grid sm:grid-cols-[1fr_160px_160px_auto] gap-2 mt-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search exhibitors…"
              className="pl-9"
            />
          </div>
          <Select value={sectorFilter} onValueChange={setSectorFilter}>
            <SelectTrigger><SelectValue placeholder="Sector" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All sectors</SelectItem>
              {sectors.map((s) => (
                <SelectItem key={s.id} value={s.name}>{s.name.split(",")[0]}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={countryFilter} onValueChange={setCountryFilter}>
            <SelectTrigger><SelectValue placeholder="Country" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All countries</SelectItem>
              {countries.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
          {(query || sectorFilter !== "all" || countryFilter !== "all") && (
            <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground">
              <X className="h-4 w-4 mr-1" /> Clear
            </Button>
          )}
        </div>

        {/* Results */}
        <div className="mt-2 text-xs text-muted-foreground">
          {filtered.length} of {sampleExhibitors.length} exhibitors
        </div>

        <div className="mt-2 flex-1 overflow-y-auto scroll-area-custom -mx-1 px-1 space-y-2">
          {filtered.length === 0 ? (
            <div className="py-12 text-center">
              <Info className="h-8 w-8 text-muted-foreground/40 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">
                No exhibitors match your filters.
              </p>
              <Button variant="outline" size="sm" onClick={clearFilters} className="mt-3">
                Clear filters
              </Button>
            </div>
          ) : (
            filtered.map((ex) => (
              <button
                key={ex.id}
                onClick={() => openModal("exhibitor-profile", ex.id)}
                className="group w-full text-left rounded-lg border border-border bg-card p-4 hover:border-brand/40 hover:shadow-sm transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-display font-semibold text-ink text-sm group-hover:text-brand transition-colors">
                          {ex.name}
                        </h3>
                        {ex.featured && (
                          <span className="inline-flex items-center gap-0.5 rounded-full bg-brand/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-brand">
                            <Star className="h-2.5 w-2.5 fill-brand" /> Featured
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground leading-relaxed line-clamp-2">
                        {ex.description}
                      </p>
                      <div className="mt-2 flex items-center gap-3 text-[11px] text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-brand/70" />
                          {ex.country}
                        </span>
                        <span className="opacity-40">·</span>
                        <span className="truncate">{ex.sector}</span>
                        <span className="opacity-40">·</span>
                        <span className="font-medium text-ink">Stand {ex.stand}</span>
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-brand transition-all flex-shrink-0 mt-1" />
                </div>
              </button>
            ))
          )}
        </div>

        {/* Footer CTA */}
        <div className="mt-3 pt-3 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            Want to be listed here? Exhibit at Food Arabia 2026.
          </p>
          <Button
            onClick={() => openModal("exhibitor")}
            size="sm"
            className="bg-brand text-white hover:bg-brand-dark font-semibold w-full sm:w-auto"
          >
            Book a stand
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
