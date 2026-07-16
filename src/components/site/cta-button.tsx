"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { useUI } from "@/components/site/ui-provider";
import { cn } from "@/lib/utils";

type ModalKind = "visitor" | "exhibitor" | "brochure" | "contact";

interface CTAButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  modal: ModalKind;
  label: string;
  withArrow?: boolean;
}

/**
 * Client-side CTA button that opens a modal via the UI context.
 * Use on server pages where you need a button to trigger a modal.
 */
export function CTAButton({
  modal,
  label,
  withArrow = true,
  className,
  ...props
}: CTAButtonProps) {
  const { openModal } = useUI();
  return (
    <button
      type="button"
      onClick={() => openModal(modal)}
      className={cn(className)}
      {...props}
    >
      {label}
      {withArrow && (
        <span className="relative inline-flex h-5 w-5 items-center justify-center">
          <ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      )}
    </button>
  );
}
