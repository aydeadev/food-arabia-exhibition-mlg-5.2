"use client";

import * as React from "react";

type ModalKind =
  | "visitor"
  | "exhibitor"
  | "contact"
  | "brochure"
  | "sector"
  | "exhibitor-directory"
  | "exhibitor-profile"
  | "news"
  | "programme"
  | "admin"
  | "floor-plan"
  | "speaker"
  | "gallery"
  | null;

interface ModalState {
  kind: ModalKind;
  payload?: string; // sector id, news id, etc.
}

interface UIContextValue {
  activeModal: ModalState;
  openModal: (kind: ModalKind, payload?: string) => void;
  closeModal: () => void;
  language: "en" | "fr" | "ar";
  setLanguage: (lang: "en" | "fr" | "ar") => void;
}

const UIContext = React.createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [activeModal, setActiveModal] = React.useState<ModalState>({ kind: null });
  const [language, setLanguageState] = React.useState<"en" | "fr" | "ar">("en");

  const openModal = React.useCallback((kind: ModalKind, payload?: string) => {
    setActiveModal({ kind, payload });
    document.body.style.overflow = "hidden";
  }, []);

  const closeModal = React.useCallback(() => {
    setActiveModal({ kind: null });
    document.body.style.overflow = "";
  }, []);

  const setLanguage = React.useCallback((lang: "en" | "fr" | "ar") => {
    setLanguageState(lang);
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    }
  }, []);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      // Ctrl+Shift+A → open admin dashboard
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "A" || e.key === "a")) {
        e.preventDefault();
        setActiveModal({ kind: "admin" });
        document.body.style.overflow = "hidden";
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeModal]);

  return (
    <UIContext.Provider
      value={{ activeModal, openModal, closeModal, language, setLanguage }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = React.useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used within UIProvider");
  return ctx;
}
