"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

import SectionReveal from "@/app/components/SectionReveal";
import { BLOG_POSTS_API_URL, type LanguageCode, normalizeBlogItems } from "@/lib/blog-posts";
import {
  PAGE_COVER_NEWS_API_URL,
  PAGE_COVER_SECTION_CLASS,
  parsePageCover,
  shouldShowPageCover,
} from "@/lib/page-covers";
import { NEWS_PAGE_COPY } from "@/lib/news-page-copy";

import NewsCard from "./NewsCard";

const APP_LANG_KEY = "app-language";

const NEWS_LIST_HERO_FALLBACK_SRC =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1920&q=80";

export default function XeberlerListingClient() {
  const [language, setLanguage] = useState<LanguageCode>(() => {
    if (typeof window === "undefined") return "az";
    const saved = window.localStorage.getItem(APP_LANG_KEY) as LanguageCode | null;
    return saved === "az" || saved === "en" || saved === "ru" ? saved : "az";
  });
  const [rawPayload, setRawPayload] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);
  const hasLoadedOnceRef = useRef(false);
  const [failed, setFailed] = useState(false);
  const [heroImageUrl, setHeroImageUrl] = useState<string | null>(null);
  const [heroCoverEnabled, setHeroCoverEnabled] = useState(true);
  const [heroCoverReady, setHeroCoverReady] = useState(false);

  const copy = NEWS_PAGE_COPY[language] ?? NEWS_PAGE_COPY.az;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onLang = (event: Event) => {
      const next = (event as CustomEvent<LanguageCode>).detail;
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
        const response = await fetch(PAGE_COVER_NEWS_API_URL, {
          headers: {
            "Accept-Language": language,
          },
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) {
          if (mounted) {
            setHeroImageUrl(null);
            setHeroCoverEnabled(false);
            setHeroCoverReady(true);
          }
          return;
        }
        const json = (await response.json()) as unknown;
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
  }, [language]);

  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();
    (async () => {
      setLoading(!hasLoadedOnceRef.current);
      setFailed(false);
      try {
        const res = await fetch(BLOG_POSTS_API_URL, {
          headers: { "Accept-Language": language },
          signal: controller.signal,
          cache: "no-store",
        });
        if (!res.ok) {
          if (mounted) {
            if (!hasLoadedOnceRef.current) setRawPayload(null);
            setFailed(true);
          }
          return;
        }
        const json = (await res.json()) as unknown;
        if (mounted) {
          setRawPayload(json);
          hasLoadedOnceRef.current = true;
        }
      } catch {
        if (mounted) {
          if (!hasLoadedOnceRef.current) setRawPayload(null);
          setFailed(true);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [language]);

  const news = useMemo(() => {
    if (rawPayload === null) return [];
    try {
      return normalizeBlogItems(rawPayload, language);
    } catch {
      return [];
    }
  }, [rawPayload, language]);

  const showApiHeroCover =
    heroCoverReady && shouldShowPageCover(heroImageUrl, heroCoverEnabled);
  const heroSrc = showApiHeroCover ? heroImageUrl! : NEWS_LIST_HERO_FALLBACK_SRC;

  return (
    <main className="min-h-screen bg-white">
      <section className={PAGE_COVER_SECTION_CLASS}>
        <Image
          src={heroSrc}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/85">
            {copy.listHeroEyebrow}
          </p>
          <h1 className="mt-2 text-center text-4xl font-semibold tracking-tight text-white md:text-5xl">
            {copy.listHeroTitle}
          </h1>
        </div>
      </section>

      <SectionReveal preset="fade" className="w-full">
        <section className="bg-[#f3f5f7] py-14 md:py-20">
          <div className="mx-auto grid max-w-8xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 md:gap-8 md:px-6">
            {failed && news.length === 0 ? (
              <p className="col-span-full text-center text-slate-600">{copy.listError}</p>
            ) : loading && news.length === 0 ? (
              <p className="col-span-full text-center text-slate-600">{copy.loading}</p>
            ) : news.length === 0 ? (
              <p className="col-span-full text-center text-slate-600">{copy.listEmpty}</p>
            ) : (
              news.map((item, index) => (
                <NewsCard
                  key={item.id}
                  item={item}
                  staggerIndex={index}
                  readMoreLabel={copy.readMore}
                />
              ))
            )}
          </div>
        </section>
      </SectionReveal>
    </main>
  );
}
