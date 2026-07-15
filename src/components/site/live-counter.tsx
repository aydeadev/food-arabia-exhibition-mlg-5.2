"use client";

import * as React from "react";
import { Users, TrendingUp, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface PublicStats {
  registeredVisitors: number;
  exhibitorEnquiries: number;
  visitorCountries: number;
  newsletterSubscribers: number;
}

/**
 * Live registration counter — shows real visitor registration count.
 * Polls /api/stats/public every 30 seconds.
 * Falls back gracefully if the API is unavailable.
 */
export function LiveCounter({
  variant = "badge",
  className,
}: {
  variant?: "badge" | "inline";
  className?: string;
}) {
  const [stats, setStats] = React.useState<PublicStats | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let active = true;
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/stats/public", { cache: "no-store" });
        const data = await res.json();
        if (active && data.ok) {
          setStats(data.stats);
        }
      } catch {
        // silent fail
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchStats();
    const id = setInterval(fetchStats, 30000); // poll every 30s
    return () => {
      active = false;
      clearInterval(id);
    };
  }, []);

  if (loading) {
    return (
      <span className={cn("inline-flex items-center gap-1.5 text-xs text-muted-foreground", className)}>
        <Loader2 className="h-3 w-3 animate-spin" />
      </span>
    );
  }

  if (!stats || stats.registeredVisitors === 0) {
    // Don't show "0 visitors" — use the expected figure instead
    return null;
  }

  if (variant === "inline") {
    return (
      <span className={cn("inline-flex items-center gap-1.5 text-xs font-medium text-ink", className)}>
        <TrendingUp className="h-3.5 w-3.5 text-brand" />
        <span className="tabular-nums font-semibold text-brand">
          {stats.registeredVisitors.toLocaleString()}
        </span>
        <span className="text-muted-foreground">already registered</span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-brand/5 px-2.5 py-1 text-xs font-medium text-brand",
        className
      )}
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
      </span>
      <Users className="h-3.5 w-3.5" />
      <span className="tabular-nums font-semibold">
        {stats.registeredVisitors.toLocaleString()}
      </span>
      <span className="text-brand/70">registered</span>
    </span>
  );
}
