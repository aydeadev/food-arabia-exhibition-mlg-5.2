"use client";

import * as React from "react";
import { ArrowRight, CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/content";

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
    <section className="relative overflow-hidden bg-brand py-12 text-white md:py-16">
      {/* Subtle sheen so the red band isn't a flat slab */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 120% at 15% 0%, rgba(255,255,255,0.10), transparent 55%)",
        }}
        aria-hidden
      />

      <div className="container-px relative mx-auto max-w-frame">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Left — heading + description */}
          <div>
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
              Stay Informed
            </div>
            <h2 className="mb-2 font-display text-2xl font-bold leading-tight tracking-tight text-white md:text-3xl">
              Get event updates delivered to your inbox
            </h2>
            <p className="text-sm leading-relaxed text-white/80">
              Programme announcements, exhibitor news, and registration reminders.
            </p>
          </div>

          {/* Right — email form / success */}
          <div>
            {status === "success" ? (
              <div className="flex animate-in fade-in slide-in-from-bottom-2 items-center gap-3 border border-white/25 bg-white/10 p-4 duration-300">
                <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-white" />
                <div>
                  <div className="text-sm font-semibold text-white">You&apos;re subscribed</div>
                  <div className="text-xs text-white/70">
                    Watch your inbox for the next update from {siteConfig.organizer}.
                  </div>
                </div>
              </div>
            ) : (
              <>
                <form onSubmit={onSubscribe} className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    aria-label="Email address"
                    className="h-12 flex-1 border border-white/25 bg-white/10 px-4 text-white placeholder:text-white/50 transition-colors focus:border-white/70 focus:bg-white/15 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="group inline-flex h-12 items-center justify-center gap-1.5 bg-white px-6 font-semibold text-ink transition-colors hover:bg-ink hover:text-white disabled:opacity-60"
                  >
                    {status === "loading" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        Subscribe
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </form>
                <p className="mt-3 flex items-center gap-1.5 text-xs text-white/60">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  No spam. Unsubscribe anytime.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}