"use client";

import * as React from "react";
import { Mail, CheckCircle2, Loader2, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { siteConfig } from "@/lib/content";

export function NewsletterSection() {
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
        body: JSON.stringify({ email, source: "newsletter-section" }),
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
    <section className="py-16 md:py-20 bg-background">
      <div className="mx-auto max-w-frame container-px">
        <div className="relative overflow-hidden rounded-2xl bg-ink text-white p-8 md:p-12">
          {/* decorative accents */}
          <div
            className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand/20 blur-3xl"
            aria-hidden
          />
          <div
            className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-brand/10 blur-3xl"
            aria-hidden
          />

          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Bell className="h-4 w-4 text-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Stay informed
                </span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-balance">
                Get event updates, programme announcements, and exhibitor news
              </h2>
              <p className="mt-3 text-sm text-white/65 leading-relaxed max-w-md">
                Join the Food Arabia community to receive early access to the
                full programme, speaker announcements, and registration
                reminders.
              </p>
            </div>

            <div>
              {status === "success" ? (
                <div className="flex items-center gap-3 rounded-lg border border-brand/30 bg-brand/10 p-5">
                  <CheckCircle2 className="h-6 w-6 text-brand flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-white text-sm">
                      You&apos;re subscribed
                    </div>
                    <div className="text-xs text-white/60 mt-0.5">
                      Watch your inbox for the next Food Arabia update.
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubscribe} className="space-y-3">
                  <div className="relative">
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
                    className="w-full h-12 bg-brand text-white hover:bg-brand-dark font-semibold"
                  >
                    {status === "loading" ? (
                      <><Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> Subscribing…</>
                    ) : (
                      "Subscribe to updates"
                    )}
                  </Button>
                  <p className="text-[11px] text-white/45 leading-relaxed">
                    By subscribing you agree to receive event-related emails
                    from {siteConfig.organizer}. You can unsubscribe at any time.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
