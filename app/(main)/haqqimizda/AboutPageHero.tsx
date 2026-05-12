"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { ABOUT_PAGE_COPY, type AboutPageLang } from "@/lib/about-page-copy";
import {
  PAGE_COVER_ABOUT_API_URL,
  PAGE_COVER_SECTION_CLASS,
  parsePageCover,
  shouldShowPageCover,
} from "@/lib/page-covers";

const APP_LANG_KEY = "app-language";

export default function AboutPageHero() {
  const [language, setLanguage] = useState<AboutPageLang>(() => {
    if (typeof window === "undefined") return "az";
    const saved = window.localStorage.getItem(APP_LANG_KEY) as AboutPageLang | null;
    return saved === "az" || saved === "en" || saved === "ru" ? saved : "az";
  });

  const [heroImageUrl, setHeroImageUrl] = useState<string | null>(null);
  const [heroCoverEnabled, setHeroCoverEnabled] = useState(true);
  const [heroCoverReady, setHeroCoverReady] = useState(false);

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

  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();
    (async () => {
      try {
        const res = await fetch(PAGE_COVER_ABOUT_API_URL, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!res.ok) {
          if (mounted) {
            setHeroImageUrl(null);
            setHeroCoverEnabled(false);
            setHeroCoverReady(true);
          }
          return;
        }
        const json = (await res.json()) as unknown;
        const parsed = parsePageCover(json);
        if (mounted) {
          setHeroImageUrl(parsed.imageUrl);
          setHeroCoverEnabled(parsed.coverEnabled);
          setHeroCoverReady(true);
        }
      } catch {
        if (mounted) {
          setHeroImageUrl(null);
          setHeroCoverEnabled(false);
          setHeroCoverReady(true);
        }
      }
    })();
    return () => {
      mounted = false;
      controller.abort();
    };
  }, []);

  const showApiHeroCover =
    heroCoverReady && shouldShowPageCover(heroImageUrl, heroCoverEnabled);

  return (
    <section className={`${PAGE_COVER_SECTION_CLASS} bg-slate-700`}>
      {showApiHeroCover ? (
        <>
          <Image
            src={heroImageUrl!}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/50" />
        </>
      ) : null}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/80">
          {copy.heroEyebrow}
        </p>
        <h1 className="mt-2 text-center text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
          {copy.heroTitle}
        </h1>
      </div>
    </section>
  );
}
