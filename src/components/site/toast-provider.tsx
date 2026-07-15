"use client";

import * as React from "react";
import { CheckCircle2, Info, AlertCircle, X, Bell } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastType = "success" | "info" | "error";

interface Toast {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
}

interface ToastContextValue {
  toast: (type: ToastType, title: string, message?: string) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<Toast[]>([]);

  const toast = React.useCallback((type: ToastType, title: string, message?: string) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { id, type, title, message }]);
    // Auto-dismiss after 4s
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const dismiss = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {/* Toast container */}
      <div className="fixed top-20 right-4 z-[80] flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => {
          const Icon =
            t.type === "success" ? CheckCircle2 : t.type === "error" ? AlertCircle : Info;
          const accent =
            t.type === "success"
              ? "text-green-600 bg-green-50 border-green-200"
              : t.type === "error"
                ? "text-red-600 bg-red-50 border-red-200"
                : "text-brand bg-brand/5 border-brand/20";
          return (
            <div
              key={t.id}
              className={cn(
                "pointer-events-auto flex items-start gap-3 rounded-lg border bg-card shadow-lg p-4 pr-10 min-w-[280px] max-w-sm animate-in slide-in-from-right-5 fade-in-0 duration-300",
                accent
              )}
              role="alert"
            >
              <Icon className="h-5 w-5 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-ink">{t.title}</div>
                {t.message && (
                  <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                    {t.message}
                  </div>
                )}
              </div>
              <button
                onClick={() => dismiss(t.id)}
                className="absolute top-2 right-2 text-muted-foreground hover:text-ink"
                aria-label="Dismiss"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
