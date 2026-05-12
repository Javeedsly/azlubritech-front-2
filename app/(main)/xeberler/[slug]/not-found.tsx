"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import type { LanguageCode } from "@/lib/blog-posts";
import { NEWS_PAGE_COPY } from "@/lib/news-page-copy";

const APP_LANG_KEY = "app-language";

export default function XeberDetailNotFound() {
  const [language, setLanguage] = useState<LanguageCode>(() => {
    if (typeof window === "undefined") return "az";
    const saved = window.localStorage.getItem(APP_LANG_KEY) as LanguageCode | null;
    return saved === "az" || saved === "en" || saved === "ru" ? saved : "az";
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onLang = (event: Event) => {
      const next = (event as CustomEvent<LanguageCode>).detail;
      if (next === "az" || next === "en" || next === "ru") setLanguage(next);
    };
    window.addEventListener("app-language-change", onLang);
    return () => window.removeEventListener("app-language-change", onLang);
  }, []);

  const copy = NEWS_PAGE_COPY[language] ?? NEWS_PAGE_COPY.az;

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">{copy.notFoundTitle}</h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          {copy.notFoundBody1}{" "}
          <code className="rounded bg-slate-200/80 px-1 py-0.5 text-xs">/xeberler/…</code>
        </p>
        <p className="mt-3 text-sm text-slate-600">{copy.notFoundBody2}</p>
        <Link
          href="/xeberler"
          className="mt-8 inline-flex rounded-full bg-[#1f3763] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#162a4d]"
        >
          {copy.notFoundBack}
        </Link>
      </div>
    </main>
  );
}
