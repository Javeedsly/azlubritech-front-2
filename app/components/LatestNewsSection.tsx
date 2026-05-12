"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  HiArrowUpRight,
  HiChevronLeft,
  HiChevronRight,
} from "react-icons/hi2";

import {
  BLOG_POSTS_API_URL,
  type LanguageCode,
  hrefXeberDetail,
  normalizeBlogItems,
} from "@/lib/blog-posts";
import { formatPublishedDateAz } from "@/lib/format-date";

const itemEase = [0.25, 0.46, 0.45, 0.94] as const;

const APP_LANG_KEY = "app-language";

const SECTION_COPY = {
  az: {
    title: "Son xəbərlər",
    sub: "Şirkət və tərəfdaş brendlərindən son xəbərlər.",
    allNews: "Bütün xəbərlər",
    read: "Oxu",
  },
  en: {
    title: "Latest news",
    sub: "Recent updates from the company and partner brands.",
    allNews: "All news",
    read: "Read",
  },
  ru: {
    title: "Последние новости",
    sub: "Свежие материалы от компании и брендов-партнёров.",
    allNews: "Все новости",
    read: "Читать",
  },
} as const;

export default function LatestNewsSection() {
  const [language, setLanguage] = useState<LanguageCode>(() => {
    if (typeof window === "undefined") return "az";
    const saved = window.localStorage.getItem(APP_LANG_KEY) as LanguageCode | null;
    return saved === "az" || saved === "en" || saved === "ru" ? saved : "az";
  });
  const [rawPayload, setRawPayload] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);
  const [fetchFailed, setFetchFailed] = useState(false);

  const [visibleCount, setVisibleCount] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const copy = SECTION_COPY[language] ?? SECTION_COPY.az;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onLanguageChange = (event: Event) => {
      const nextLang = (event as CustomEvent<LanguageCode>).detail;
      if (nextLang === "az" || nextLang === "en" || nextLang === "ru") {
        setLanguage(nextLang);
      }
    };
    window.addEventListener("app-language-change", onLanguageChange);
    return () => window.removeEventListener("app-language-change", onLanguageChange);
  }, []);

  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();
    const initialLang = (() => {
      if (typeof window === "undefined") return "az";
      const saved = window.localStorage.getItem(APP_LANG_KEY) as LanguageCode | null;
      return saved === "az" || saved === "en" || saved === "ru" ? saved : "az";
    })();

    (async () => {
      setLoading(true);
      setFetchFailed(false);
      try {
        const response = await fetch(BLOG_POSTS_API_URL, {
          headers: { "Accept-Language": initialLang },
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) {
          if (mounted) {
            setRawPayload(null);
            setFetchFailed(true);
          }
          return;
        }
        const json = (await response.json()) as unknown;
        if (mounted) setRawPayload(json);
      } catch {
        if (mounted) {
          setRawPayload(null);
          setFetchFailed(true);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, []);

  const news = useMemo(() => {
    if (fetchFailed || rawPayload === null) return [];
    return normalizeBlogItems(rawPayload, language);
  }, [rawPayload, language, fetchFailed]);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth >= 1024) setVisibleCount(3);
      else if (window.innerWidth >= 640) setVisibleCount(2);
      else setVisibleCount(1);
    };
    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const pageCount = Math.max(1, news.length - visibleCount + 1);
  const maxSlide = pageCount - 1;
  const slideIndex = Math.min(Math.max(0, activeIndex), maxSlide);

  useEffect(() => {
    setActiveIndex((prev) => Math.min(prev, maxSlide));
  }, [maxSlide]);

  useEffect(() => {
    setActiveIndex(0);
  }, [language]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % pageCount);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + pageCount) % pageCount);
  };

  useEffect(() => {
    if (news.length < 2 || pageCount < 2) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % pageCount);
    }, 3000);
    return () => window.clearInterval(id);
  }, [news.length, pageCount]);

  if (loading) {
    return (
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="mb-8 h-10 w-48 animate-pulse rounded-lg bg-slate-200" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={`news-skel-${i}`} className="overflow-hidden rounded-2xl border border-slate-200">
                <div className="aspect-video animate-pulse bg-slate-200" />
                <div className="space-y-2 p-5">
                  <div className="h-3 w-24 animate-pulse rounded bg-slate-200" />
                  <div className="h-5 w-full animate-pulse rounded bg-slate-200" />
                  <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (fetchFailed || news.length === 0) {
    return null;
  }

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-start md:justify-between">
          <div className="min-w-0">
            <h2 className="text-3xl font-bold tracking-tight text-slate-800 md:text-4xl">
              {copy.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 md:text-base">{copy.sub}</p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-4 md:pt-1">
            <Link
              href="/xeberler"
              className="inline-flex items-center gap-1 pb-0.5 text-sm font-medium text-[#f97316] transition-opacity hover:opacity-80"
            >
              {copy.allNews}
              <HiArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex gap-6 transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${slideIndex * (100 / visibleCount)}%)` }}
            >
              {news.map((item, index) => {
                const cardClassName =
                  "group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 ease-out motion-reduce:transition-colors " +
                  "hover:-translate-y-1.5 hover:border-[#1f3763]/35 hover:shadow-xl hover:shadow-[#1f3763]/10 motion-reduce:hover:translate-y-0";

                const article = (
                  <article>
                    <div className="relative aspect-video overflow-hidden rounded-t-2xl">
                      <Image
                        src={item.posterUrl}
                        alt=""
                        fill
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-out motion-reduce:transition-none group-hover:scale-[1.07]"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#1f3763]/55 via-[#1f3763]/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        aria-hidden
                      />
                      <div className="pointer-events-none absolute inset-0 flex items-end justify-end p-4">
                        <span
                          className="inline-flex translate-y-2 items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#1f3763] opacity-0 shadow-md transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none"
                          aria-hidden
                        >
                          {copy.read}
                          <HiArrowUpRight className="size-3.5" strokeWidth={2} />
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2 px-5 py-5">
                      <time
                        dateTime={item.publishedAt}
                        className="text-xs text-slate-500 transition-colors group-hover:text-slate-600"
                      >
                        {formatPublishedDateAz(item.publishedAt)}
                      </time>
                      <h3 className="text-base font-semibold tracking-tight text-slate-800 transition-colors duration-300 group-hover:text-[#1f3763] md:text-lg">
                        {item.title}
                      </h3>
                      {item.excerpt ? (
                        <p className="line-clamp-2 text-sm text-slate-600 transition-colors group-hover:text-slate-700">
                          {item.excerpt}
                        </p>
                      ) : null}
                    </div>
                  </article>
                );

                if (reduceMotion) {
                  return (
                    <Link
                      key={item.id}
                      href={hrefXeberDetail(item)}
                      className={cardClassName}
                      style={{ minWidth: `${100 / visibleCount}%` }}
                    >
                      {article}
                    </Link>
                  );
                }

                return (
                  <motion.div
                    key={item.id}
                    className={cardClassName}
                    style={{ minWidth: `${100 / visibleCount}%` }}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.45 }}
                    transition={{
                      duration: 0.58,
                      delay: index * 0.1,
                      ease: itemEase,
                    }}
                  >
                    <Link
                      href={hrefXeberDetail(item)}
                      className="block h-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[#1f3763]/40 focus-visible:ring-offset-2"
                    >
                      {article}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Əvvəlki xəbər"
              className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
            >
              <HiChevronLeft className="size-5" />
            </button>
            {Array.from({ length: pageCount }).map((_, index) => (
              <button
                key={`news-page-${index}`}
                type="button"
                aria-label={`Slayd ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 rounded-full transition-all ${
                  slideIndex === index ? "w-6 bg-slate-900" : "w-2 bg-slate-300"
                }`}
              />
            ))}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Növbəti xəbər"
              className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
            >
              <HiChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
