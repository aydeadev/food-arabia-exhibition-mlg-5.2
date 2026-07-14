"use client";

import * as React from "react";
import { Share2, Linkedin, Facebook, Twitter, Link2, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ShareButton() {
  const [open, setOpen] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const url = typeof window !== "undefined" ? window.location.href : "https://foodarabia-expo.com";
  const shareText = "Food Arabia Exhibition 2026 — International Food, Beverage, Processing & Packaging. 17–19 Nov 2026, Algiers.";

  const links = [
    {
      label: "LinkedIn",
      icon: Linkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    },
    {
      label: "Twitter / X",
      icon: Twitter,
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`,
    },
    {
      label: "Facebook",
      icon: Facebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Share this page"
        className="fixed bottom-6 left-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white shadow-lg border border-white/10 transition-all duration-300 hover:bg-brand hover:scale-110"
      >
        <Share2 className="h-5 w-5" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/60 backdrop-blur-sm p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-xl border border-border bg-card p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-ink text-lg flex items-center gap-2">
                <Share2 className="h-5 w-5 text-brand" />
                Share Food Arabia
              </h3>
              <button
                onClick={() => setOpen(false)}
                className="text-muted-foreground hover:text-ink"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-xs text-muted-foreground mb-4">
              Help spread the word about Food Arabia Exhibition 2026.
            </p>
            <div className="grid grid-cols-3 gap-2 mb-3">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-1.5 rounded-lg border border-border bg-secondary/50 p-3 hover:border-brand/40 hover:bg-brand/5 transition-colors"
                >
                  <link.icon className="h-5 w-5 text-brand" />
                  <span className="text-[10px] font-medium text-ink">{link.label}</span>
                </a>
              ))}
            </div>
            <Button
              onClick={copyLink}
              variant="outline"
              className="w-full border-border text-ink hover:bg-muted font-medium"
            >
              {copied ? (
                <><Check className="mr-1.5 h-4 w-4 text-brand" /> Link copied!</>
              ) : (
                <><Link2 className="mr-1.5 h-4 w-4" /> Copy link</>
              )}
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
