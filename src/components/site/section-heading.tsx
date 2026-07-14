"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "flex items-center gap-2 mb-3",
            align === "center" && "justify-center"
          )}
        >
          <span className="h-px w-8 bg-brand" />
          <span
            className={cn(
              "text-[11px] font-semibold uppercase tracking-[0.18em] text-brand"
            )}
          >
            {eyebrow}
          </span>
          {align === "center" && <span className="h-px w-8 bg-brand" />}
        </div>
      )}
      <h2
        className={cn(
          "font-display font-bold tracking-tight text-balance",
          dark ? "text-white" : "text-ink",
          "text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.08]"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base md:text-lg leading-relaxed text-pretty",
            dark ? "text-white/70" : "text-muted-foreground",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
