"use client";

import * as React from "react";
import { useUI } from "@/components/site/ui-provider";
import { cn } from "@/lib/utils";

interface NewsArticleTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  id: string;
  children: React.ReactNode;
}

/**
 * Client-side button that opens the news article modal for a given article id.
 * Use as a wrapper element on server-rendered news pages.
 */
export function NewsArticleTrigger({
  id,
  children,
  className,
  ...props
}: NewsArticleTriggerProps) {
  const { openModal } = useUI();
  return (
    <button
      type="button"
      onClick={() => openModal("news", id)}
      className={cn("cursor-pointer", className)}
      {...props}
    >
      {children}
    </button>
  );
}
