"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Youtube, ArrowRight, Globe } from "lucide-react";
import { siteConfig, footerQuickLinks, footerPracticalInfo } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SiteFooter() {
  const { openModal, language, setLanguage } = useUI();
  const [email, setEmail] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);

  const onSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    } catch {
      setSubscribed(true);
    }
  };

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-frame container-px py-14 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
          {/* Column 1 — event summary */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/food-arabia-logo-white.png"
                alt="Food Arabia"
                width={40}
                height={40}
              />
              <div className="leading-tight">
                <div className="font-display font-bold text-base">Food Arabia</div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-white/50">
                  Exhibition 2026
                </div>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed mb-4">
              The international exhibition for food, beverage, processing &amp;
              packaging industries.
            </p>
            <div className="space-y-1.5 text-xs text-white/70">
              <div className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-brand" />
                {siteConfig.eventDate}
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-brand" />
                {siteConfig.venue}
              </div>
            </div>
            <div className="mt-5 flex gap-2">
              <Button
                size="sm"
                onClick={() => openModal("visitor")}
                className="bg-brand text-white hover:bg-brand-dark text-xs font-semibold h-8"
              >
                Register
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => openModal("exhibitor")}
                className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white text-xs font-medium h-8"
              >
                Book a Stand
              </Button>
            </div>
          </div>

          {/* Column 2 — quick links */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {footerQuickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 hover:text-brand transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — practical info */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50 mb-4">
              Practical Info
            </h3>
            <ul className="space-y-3">
              {footerPracticalInfo.map((info) => (
                <li key={info.label}>
                  <div className="text-[10px] uppercase tracking-wide text-white/40">
                    {info.label}
                  </div>
                  <div className="text-sm text-white/80 mt-0.5">{info.value}</div>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-1.5 text-sm text-white/75 hover:text-brand transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-1.5 text-sm text-white/75 hover:text-brand transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {siteConfig.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 — stay connected */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50 mb-4">
              Stay Connected
            </h3>
            <p className="text-sm text-white/60 mb-3">
              Get event updates, programme announcements, and exhibitor news.
            </p>
            <form onSubmit={onSubscribe} className="flex gap-2 mb-4">
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="bg-white/5 border-white/15 text-white placeholder:text-white/40 text-sm h-9 focus-visible:border-brand"
              />
              <Button
                type="submit"
                size="sm"
                className="bg-brand text-white hover:bg-brand-dark h-9 px-3"
                aria-label="Subscribe"
              >
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
            {subscribed && (
              <p className="text-xs text-brand mb-3">
                ✓ Thank you. You&apos;re subscribed.
              </p>
            )}
            <div className="flex items-center gap-2 mb-4">
              {[
                { icon: Linkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
                { icon: Instagram, href: siteConfig.social.instagram, label: "Instagram" },
                { icon: Youtube, href: siteConfig.social.youtube, label: "YouTube" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/70 hover:bg-brand hover:border-brand hover:text-white transition-colors"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <Globe className="h-3.5 w-3.5 text-white/40" />
              {siteConfig.languages.map((lang, i) => (
                <React.Fragment key={lang.code}>
                  {i > 0 && <span className="text-white/30">·</span>}
                  <button
                    onClick={() => setLanguage(lang.code as "en" | "fr" | "ar")}
                    className={`text-xs ${
                      language === lang.code
                        ? "text-brand font-semibold"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    {lang.full}
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom legal row */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© {new Date().getFullYear()} {siteConfig.organizer}</span>
            <span className="hidden md:inline opacity-40">·</span>
            <Link href="#" className="hover:text-white/70 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white/70 transition-colors">Terms of Use</Link>
            <Link href="#" className="hover:text-white/70 transition-colors">Cookie Preferences</Link>
            <Link href="#" className="hover:text-white/70 transition-colors">Accessibility</Link>
          </div>
          <div className="flex items-center gap-3 text-white/40">
            <button
              onClick={() => openModal("admin")}
              className="hover:text-white/70 transition-colors"
              aria-label="Admin dashboard"
              title="Admin (Ctrl+Shift+A)"
            >
              Admin
            </button>
            <span className="opacity-40">·</span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3 w-3" />
              {siteConfig.city}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
