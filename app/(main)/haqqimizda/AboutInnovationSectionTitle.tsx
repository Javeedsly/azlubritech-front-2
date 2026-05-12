"use client";

import { useEffect, useState } from "react";

import { ABOUT_PAGE_COPY, type AboutPageLang } from "@/lib/about-page-copy";

const APP_LANG_KEY = "app-language";

export default function AboutInnovationSectionTitle() {
  const [language, setLanguage] = useState<AboutPageLang>(() => {
    if (typeof window === "undefined") return "az";
    const saved = window.localStorage.getItem(APP_LANG_KEY) as AboutPageLang | null;
    return saved === "az" || saved === "en" || saved === "ru" ? saved : "az";
  });

  const copy = ABOUT_PAGE_COPY[language] ?? ABOUT_PAGE_COPY.az;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onLang = (event: Event) => {
      const next = (event as CustomEvent<AboutPageLang>).detail;
      if (next === "az" || next === "en" || next === "ru") setLanguage(next);
    };
    window.addEventListener("app-language-change", onLang);
    return () => window.removeEventListener("app-language-change", onLang);
  }, []);

  return (
    <h2 className="text-2xl font-medium tracking-tight text-slate-700 sm:text-3xl md:text-4xl lg:text-5xl">
      {copy.innovationSectionTitle}
    </h2>
  );
}
