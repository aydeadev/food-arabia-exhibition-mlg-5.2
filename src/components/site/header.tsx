"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  ChevronDown,
  Calendar,
  MapPin,
  Globe,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig, navItems } from "@/lib/content";
import { useUI } from "@/components/site/ui-provider";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false);
  const [atTop, setAtTop] = React.useState(true);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [openMenu, setOpenMenu] = React.useState<string | null>(null);
  const { openModal, language, setLanguage } = useUI();
  const closeTimeout = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  React.useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setAtTop(y < 40);
      setScrolled(y > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = !isHome || scrolled || !atTop;

  const handleMenuEnter = (label: string) => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setOpenMenu(label);
  };
  const handleMenuLeave = () => {
    closeTimeout.current = setTimeout(() => setOpenMenu(null), 120);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-[0_1px_0_0_rgba(0,0,0,0.02)]"
          : "bg-transparent"
      )}
    >
      {/* Layer 1 — utility bar (full width) */}
      <div
        className={cn(
          "hidden md:block border-b transition-all duration-300",
          solid
            ? "border-border bg-muted/40"
            : "border-white/10 bg-black/20 backdrop-blur-sm"
        )}
      >
        <div className="px-6 lg:px-10">
          <div className="flex h-9 items-center justify-between text-[12px]">
            <div
              className={cn(
                "flex items-center gap-6",
                solid ? "text-muted-foreground" : "text-white/85"
              )}
            >
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 opacity-70" />
                {siteConfig.eventDate}
              </span>
              <span className="hidden lg:flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 opacity-70" />
                {siteConfig.venue}
              </span>
            </div>
            <div
              className={cn(
                "flex items-center gap-6",
                solid ? "text-muted-foreground" : "text-white/85"
              )}
            >
              <CountdownBadge solid={solid} />
              <div className="flex items-center gap-1">
                <Globe className="h-3.5 w-3.5 opacity-70" />
                {siteConfig.languages.map((lang, i) => (
                  <React.Fragment key={lang.code}>
                    {i > 0 && <span className="opacity-30">·</span>}
                    <button
                      onClick={() => setLanguage(lang.code as "en" | "fr" | "ar")}
                      className={cn(
                        "px-1 transition-colors hover:text-brand",
                        language === lang.code
                          ? "font-semibold text-brand"
                          : solid
                            ? "text-muted-foreground"
                            : "text-white/85"
                      )}
                    >
                      {lang.label}
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Layer 2 — brand + CTAs (full width) */}
      <div className="px-6 lg:px-10">
        <div
          className={cn(
            "flex items-center justify-between transition-all duration-300",
            solid ? "h-16" : "h-20"
          )}
        >
          <Link
            href="/"
            className="flex items-center gap-3 group"
            aria-label="Food Arabia Exhibition home"
          >
            <div className="relative">
              <Image
                src={solid ? "/food-arabia-logo-dark.png" : "/food-arabia-logo-white.png"}
                alt="Food Arabia Exhibition logo"
                width={solid ? 140 : 160}
                height={solid ? 81 : 93}
                className="transition-all duration-300"
                priority
              />
            </div>
            <div className="hidden sm:block leading-tight">
              <div
                className={cn(
                  "font-display font-bold tracking-tight transition-colors",
                  solid ? "text-ink text-xl" : "text-white text-2xl"
                )}
              >
                Food Arabia
              </div>
              <div
                className={cn(
                  "text-[11px] uppercase tracking-[0.18em] font-medium transition-colors",
                  solid ? "text-muted-foreground" : "text-white/70"
                )}
              >
                Exhibition 2026
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => openModal("exhibitor")}
              className={cn(
                "hidden md:inline-flex text-sm font-medium",
                solid
                  ? "text-ink hover:text-brand hover:bg-brand/5"
                  : "text-white hover:bg-white/10 hover:text-white"
              )}
            >
              Book a Stand
            </Button>
            <Button
              size="sm"
              onClick={() => openModal("visitor")}
              className="bg-brand text-white hover:bg-brand-dark text-sm font-semibold shadow-sm"
            >
              Register to Visit
            </Button>
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    "md:hidden",
                    solid ? "text-ink" : "text-white hover:bg-white/10"
                  )}
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:w-[400px] p-0">
                <MobileNav onClose={() => setMobileOpen(false)} />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Layer 3 — main navigation (full width) */}
      <div
        className={cn(
          "hidden md:block border-t transition-all duration-300",
          solid ? "border-border bg-background/95" : "border-white/10 bg-black/10"
        )}
      >
        <div className="px-6 lg:px-10">
          <nav className="flex items-center">
            {navItems.map((item) => {
              const hasDropdown = "hasDropdown" in item && item.hasDropdown;
              const isActive = pathname === item.href;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={hasDropdown ? () => handleMenuEnter(item.label) : undefined}
                  onMouseLeave={hasDropdown ? handleMenuLeave : undefined}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "group/nav relative flex items-center gap-1 px-4 py-3 text-[13px] font-medium tracking-wide transition-colors",
                      isActive && "text-brand",
                      !isActive && (solid
                        ? "text-ink/80 hover:text-brand"
                        : "text-white/85 hover:text-white")
                    )}
                  >
                    {item.label}
                    {hasDropdown && (
                      <ChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform group-hover/nav:rotate-180" />
                    )}
                    <span
                      className={cn(
                        "absolute bottom-1 left-4 right-4 h-px origin-left scale-x-0 transition-transform duration-300 group-hover/nav:scale-x-100",
                        isActive && "scale-x-100",
                        "bg-brand"
                      )}
                    />
                  </Link>
                  {hasDropdown && openMenu === item.label && (
                    <MegaMenu item={item} solid={solid} />
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}

function CountdownBadge({ solid }: { solid: boolean }) {
  const [timeLeft, setTimeLeft] = React.useState({ days: 0, hours: 0, mins: 0 });
  React.useEffect(() => {
    const target = new Date(siteConfig.eventDateISO).getTime();
    const update = () => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins: Math.floor((diff % 3600000) / 60000),
      });
    };
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, []);
  return (
    <span
      className={cn(
        "hidden lg:flex items-center gap-1.5 font-medium tabular-nums",
        solid ? "text-brand" : "text-white"
      )}
    >
      <span className="opacity-70">Starts in</span>
      <span className="font-semibold">
        {timeLeft.days}d {timeLeft.hours}h {timeLeft.mins}m
      </span>
    </span>
  );
}

function MegaMenu({
  item,
  solid,
}: {
  item: (typeof navItems)[number];
  solid: boolean;
}) {
  // Only items with hasDropdown have children and feature
  const children = "children" in item ? item.children : [];
  const feature = "feature" in item ? item.feature : null;

  return (
    <div
      className={cn(
        "absolute left-0 top-full z-50 w-[560px] pt-1",
        "animate-in fade-in-0 slide-in-from-top-1 duration-150"
      )}
    >
      <div className="rounded-lg border border-border bg-card shadow-xl overflow-hidden">
        <div className="grid grid-cols-5">
          {/* Left column — links */}
          <div className="col-span-3 p-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand mb-3">
              {item.label}
            </div>
            <ul className="space-y-1">
              {children.map((child) => (
                <li key={child.label}>
                  <Link
                    href={child.href}
                    className="flex items-center justify-between rounded-md px-3 py-2 text-sm text-ink/80 hover:bg-muted hover:text-brand transition-colors group"
                  >
                    <span>{child.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-60 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column — feature panel with image */}
          {feature && (
            <div className="col-span-2 relative overflow-hidden border-l border-border">
              {/* Background image */}
              {feature.image && (
                <div className="absolute inset-0">
                  <Image
                    src={feature.image}
                    alt=""
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/50" />
                </div>
              )}
              {/* Content overlay */}
              <div className="relative p-5 flex flex-col justify-end min-h-[200px]">
                <p className="text-[13px] leading-relaxed text-white/90 mb-4">
                  {feature.text}
                </p>
                <Button
                  size="sm"
                  asChild
                  className="w-full bg-brand text-white hover:bg-brand-dark text-[13px] font-semibold"
                >
                  <Link href={feature.href} className="flex items-center justify-center gap-1.5">
                    {feature.cta}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MobileNav({ onClose }: { onClose: () => void }) {
  const { openModal, language, setLanguage } = useUI();
  return (
    <div className="flex h-full flex-col">
      <SheetHeader className="border-b border-border p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/food-arabia-logo-dark.png"
              alt="Food Arabia"
              width={100}
              height={58}
            />
            <div className="leading-tight">
              <div className="font-display font-bold text-lg">Food Arabia</div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Exhibition 2026
              </div>
            </div>
          </div>
          <SheetTitle className="sr-only">Menu</SheetTitle>
        </div>
      </SheetHeader>
      <div className="flex-1 overflow-y-auto scroll-area-custom">
        <div className="p-5 space-y-4 bg-muted/30">
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Event
          </div>
          <div className="flex items-center gap-2 text-sm text-ink">
            <Calendar className="h-4 w-4 text-brand" />
            {siteConfig.eventDate}
          </div>
          <div className="flex items-center gap-2 text-sm text-ink">
            <MapPin className="h-4 w-4 text-brand" />
            {siteConfig.venue}
          </div>
          <div className="flex items-center gap-2 pt-1">
            {siteConfig.languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code as "en" | "fr" | "ar")}
                className={cn(
                  "px-2.5 py-1 rounded text-xs font-medium border transition-colors",
                  language === lang.code
                    ? "bg-brand text-white border-brand"
                    : "bg-card text-muted-foreground border-border"
                )}
              >
                {lang.full}
              </button>
            ))}
          </div>
        </div>
        <div className="p-5 space-y-3">
          <Button
            onClick={() => {
              onClose();
              openModal("visitor");
            }}
            className="w-full bg-brand text-white hover:bg-brand-dark font-semibold"
          >
            Register to Visit
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              onClose();
              openModal("exhibitor");
            }}
            className="w-full border-brand text-brand hover:bg-brand hover:text-white font-semibold"
          >
            Book a Stand
          </Button>
        </div>

        {/* Nav items — only Visit and About have expandable sections */}
        <div className="px-5 pb-5">
          {navItems.map((item) => {
            const hasDropdown = "hasDropdown" in item && item.hasDropdown;
            if (hasDropdown) {
              return (
                <Accordion key={item.label} type="single" collapsible>
                  <AccordionItem value={item.label} className="border-border">
                    <AccordionTrigger className="text-sm font-semibold text-ink hover:no-underline">
                      {item.label}
                    </AccordionTrigger>
                    <AccordionContent className="pb-2">
                      <ul className="space-y-1 pl-1">
                        {("children" in item ? item.children : []).map((child) => (
                          <li key={child.label}>
                            <Link
                              href={child.href}
                              onClick={onClose}
                              className="block rounded-md px-3 py-2 text-[13px] text-muted-foreground hover:text-brand hover:bg-muted transition-colors"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              );
            }
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="block py-3 text-sm font-semibold text-ink hover:text-brand border-b border-border"
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="p-5 border-t border-border mt-4">
          <Link
            href="/contact"
            onClick={onClose}
            className="block text-sm font-medium text-ink hover:text-brand"
          >
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
