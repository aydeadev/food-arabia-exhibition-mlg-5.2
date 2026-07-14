"use client";

import * as React from "react";
import { Mail, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { siteConfig } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function FinalCTA() {
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "loading" | "success">("idle");

  const onSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || status === "loading") return;
    setStatus("loading");
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "final-cta" }),
      });
      setStatus("success");
      setEmail("");
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("success");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section className="relative py-20 md:py-28 bg-ink text-white overflow-hidden">
      {/* Decorative accents */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, rgba(192,0,0,0.25), transparent 60%)",
        }}
        aria-hidden
      />

      <div className="relative px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="h-px w-8 bg-brand" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
              Stay Informed
            </span>
            <span className="h-px w-8 bg-brand" />
          </div>

          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance leading-tight mb-4">
            Get event updates delivered to your inbox
          </h2>
          <p className="text-sm md:text-base text-white/65 max-w-lg mx-auto mb-8">
            Programme announcements, exhibitor news, registration reminders, and market insights.
            Join the Food Arabia community.
          </p>

          {status === "success" ? (
            <div className="flex items-center justify-center gap-3 rounded-lg border border-brand/30 bg-brand/10 p-5 max-w-md mx-auto">
              <CheckCircle2 className="h-6 w-6 text-brand flex-shrink-0" />
              <div className="text-left">
                <div className="font-semibold text-white text-sm">You&apos;re subscribed</div>
                <div className="text-xs text-white/60">Watch your inbox for the next update.</div>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubscribe} className="max-w-md mx-auto">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
                  <Input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="pl-10 h-12 bg-white/5 border-white/15 text-white placeholder:text-white/40 focus-visible:border-brand"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={status === "loading"}
                  className="h-12 bg-brand text-white hover:bg-brand-dark font-semibold px-6 group"
                >
                  {status === "loading" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      Subscribe
                      <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </Button>
              </div>
              <p className="mt-3 text-[11px] text-white/40">
                By subscribing you agree to receive event-related emails from {siteConfig.organizer}.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
