"use client";

import * as React from "react";
import { Cookie, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CookieConsent() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    // Show after 2s delay, only if not previously accepted
    const dismissed = localStorage.getItem("fa-cookie-consent");
    if (!dismissed) {
      const timer = setTimeout(() => setVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("fa-cookie-consent", "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem("fa-cookie-consent", "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-[70] p-4 transition-all duration-500",
        visible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
      )}
    >
      <div className="mx-auto max-w-frame container-px">
        <div className="relative rounded-xl border border-border bg-card shadow-2xl p-5 md:p-6">
          <button
            onClick={decline}
            aria-label="Dismiss"
            className="absolute top-3 right-3 text-muted-foreground hover:text-ink transition-colors"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="flex items-start gap-3 flex-1">
              <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <Cookie className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-ink text-sm mb-1">
                  We use cookies
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed max-w-xl">
                  Food Arabia uses cookies to improve your experience, analyze
                  site traffic, and personalize content. By clicking
                  &ldquo;Accept&rdquo;, you consent to our use of cookies. Read
                  our{" "}
                  <a href="#" className="text-brand hover:underline font-medium">
                    Cookie Policy
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <Button
                onClick={decline}
                variant="outline"
                size="sm"
                className="border-border text-ink hover:bg-muted text-xs h-9"
              >
                Decline
              </Button>
              <Button
                onClick={accept}
                size="sm"
                className="bg-brand text-white hover:bg-brand-dark text-xs h-9 font-semibold"
              >
                <Check className="mr-1 h-3.5 w-3.5" />
                Accept
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
