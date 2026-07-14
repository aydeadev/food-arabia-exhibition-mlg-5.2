"use client";

import * as React from "react";

type ModalType = "visitor" | "exhibitor" | "contact" | "brochure" | null;

interface UIContextValue {
  activeModal: ModalType;
  openModal: (type: ModalType) => void;
  closeModal: () => void;
  language: "en" | "fr" | "ar";
  setLanguage: (lang: "en" | "fr" | "ar") => void;
}

const UIContext = React.createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [activeModal, setActiveModal] = React.useState<ModalType>(null);
  const [language, setLanguageState] = React.useState<"en" | "fr" | "ar">("en");

  const openModal = React.useCallback((type: ModalType) => {
    setActiveModal(type);
    document.body.style.overflow = "hidden";
  }, []);

  const closeModal = React.useCallback(() => {
    setActiveModal(null);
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
