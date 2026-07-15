"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Decorative wheat motif divider — a subtle row of wheat sheaf icons
 * inspired by the Food Arabia logo. Used between sections for visual
 * cohesion and brand reinforcement.
 */
export function WheatDivider({
  variant = "light",
  className,
}: {
  variant?: "light" | "dark" | "brand";
  className?: string;
}) {
  const color =
    variant === "dark"
      ? "text-white/15"
      : variant === "brand"
        ? "text-brand/20"
        : "text-ink/10";

  return (
    <div
      className={cn(
        "flex items-center justify-center gap-3 py-6 select-none",
        className
      )}
      aria-hidden
    >
      <span className={cn("h-px w-16 md:w-24 bg-current", color)} />
      <svg
        viewBox="0 0 24 24"
        className={cn("h-5 w-5", color)}
        fill="currentColor"
      >
        {/* Stylized wheat sheaf */}
        <path d="M12 2c-.4 0-.8.3-.8.8v3.2l-1.5-1.5c-.3-.3-.8-.3-1.1 0s-.3.8 0 1.1l2.6 2.6v2.2L9.7 8.8c-.3-.3-.8-.3-1.1 0s-.3.8 0 1.1l2.6 2.6v2.2L9.7 12.8c-.3-.3-.8-.3-1.1 0s-.3.8 0 1.1l2.6 2.6v4.9c0 .4.3.8.8.8s.8-.3.8-.8v-4.9l2.6-2.6c.3-.3.3-.8 0-1.1s-.8-.3-1.1 0L12 14.5v-2.2l2.6-2.6c.3-.3.3-.8 0-1.1s-.8-.3-1.1 0L12 10.5V8.3l2.6-2.6c.3-.3.3-.8 0-1.1s-.8-.3-1.1 0L12 6V2.8c0-.5-.4-.8-.8-.8z" />
      </svg>
      <span className={cn("h-px w-16 md:w-24 bg-current", color)} />
    </div>
  );
}
