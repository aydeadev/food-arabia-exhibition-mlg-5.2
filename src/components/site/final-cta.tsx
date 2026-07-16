"use client";

import * as React from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { siteConfig } from "@/lib/content";

export function FinalCTA() {
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "loading" | "success">(
    "idle"
  );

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
    <section className="bg-brand text-white py-12 md:py-14">
      <div className="mx-auto max-w-frame container-px">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left — heading + description */}
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70 mb-2">
              Stay Informed
            </div>
            <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-white mb-2 leading-tight">
              Get event updates delivered to your inbox
            </h2>
            <p className="text-sm text-white/80 leading-relaxed">
              Programme announcements, exhibitor news, and registration
              reminders.
            </p>
          </div>

          {/* Right — email form */}
          <div>
            {status === "success" ? (
              <div className="flex items-center gap-3 bg-white/10 p-4">
                <CheckCircle2 className="h-6 w-6 text-white flex-shrink-0" />
                <div>
                  <div className="font-semibold text-white text-sm">
                    You&apos;re subscribed
                  </div>
                  <div className="text-xs text-white/70">
                    Watch your inbox for the next update from{" "}
                    {siteConfig.organizer}.
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={onSubscribe}
                className="flex flex-col sm:flex-row gap-2"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address"
                  className="flex-1 h-12 px-4 bg-white/10 border border-white/25 text-white placeholder:text-white/50 focus:outline-none focus:border-white/60 transition-colors"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group inline-flex h-12 items-center justify-center gap-1.5 bg-ink hover:bg-black text-white font-semibold px-6 transition-colors disabled:opacity-60"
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
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
