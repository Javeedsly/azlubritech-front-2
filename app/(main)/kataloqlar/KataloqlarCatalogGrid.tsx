"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { CATALOGS_PAGE_COPY } from "@/lib/catalogs-page-copy";
import {
  PAGE_COVER_CATALOGS_API_URL,
  PAGE_COVER_SECTION_CLASS,
  parsePageCover,
  shouldShowPageCover,
} from "@/lib/page-covers";
import {
  CATALOGS_API_URL,
  catalogDownloadFilename,
  catalogFileDownloadHref,
  fetchCatalogPdfBlob,
  type CatalogDisplayItem,
  type CatalogLanguageCode,
  normalizeCatalogItems,
  triggerBlobDownload,
} from "@/lib/catalogs";
import { formatPublishedDate } from "@/lib/format-date";

const APP_LANG_KEY = "app-language";

const CATALOGS_HERO_FALLBACK_SRC =
  "https://images.unsplash.com/photo-1487754180451-c456f7a85b94?w=1920&q=80";

export default function KataloqlarCatalogGrid() {
  const [language, setLanguage] = useState<CatalogLanguageCode>(() => {
    if (typeof window === "undefined") return "az";
    const saved = window.localStorage.getItem(APP_LANG_KEY) as CatalogLanguageCode | null;
    return saved === "az" || saved === "en" || saved === "ru" ? saved : "az";
  });
  const [rawPayload, setRawPayload] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const [heroImageUrl, setHeroImageUrl] = useState<string | null>(null);
  const [heroCoverEnabled, setHeroCoverEnabled] = useState(true);
  const [heroCoverReady, setHeroCoverReady] = useState(false);

  const copy = CATALOGS_PAGE_COPY[language] ?? CATALOGS_PAGE_COPY.az;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onLang = (event: Event) => {
      const next = (event as CustomEvent<CatalogLanguageCode>).detail;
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
        const res = await fetch(PAGE_COVER_CATALOGS_API_URL, {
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

  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();
    const initialLang = (() => {
      if (typeof window === "undefined") return "az";
      const saved = window.localStorage.getItem(APP_LANG_KEY) as CatalogLanguageCode | null;
      return saved === "az" || saved === "en" || saved === "ru" ? saved : "az";
    })();

    (async () => {
      setLoading(true);
      setFailed(false);
      try {
        const res = await fetch(CATALOGS_API_URL, {
          headers: { "Accept-Language": initialLang },
          signal: controller.signal,
          cache: "no-store",
        });
        if (!res.ok) {
          if (mounted) {
            setRawPayload(null);
            setFailed(true);
          }
          return;
        }
        const json = (await res.json()) as unknown;
        if (mounted) setRawPayload(json);
      } catch {
        if (mounted) {
          setRawPayload(null);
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
  }, []);

  const items = useMemo(
    () => (failed || rawPayload === null ? [] : normalizeCatalogItems(rawPayload, language)),
    [rawPayload, language, failed]
  );

  const showApiHeroCover =
    heroCoverReady && shouldShowPageCover(heroImageUrl, heroCoverEnabled);
  const heroSrc = showApiHeroCover ? heroImageUrl! : CATALOGS_HERO_FALLBACK_SRC;

  return (
    <>
      <section className={PAGE_COVER_SECTION_CLASS}>
        <Image
          src={heroSrc}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/85">
            {copy.heroEyebrow}
          </p>
          <h1 className="mt-2 text-center text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
            {copy.heroTitle}
          </h1>
        </div>
      </section>

      {loading ? (
        <section className="border-t border-white/10 py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={`cat-skel-${i}`}
                  className="overflow-hidden rounded-2xl ring-1 ring-white/10"
                >
                  <div className="aspect-video animate-pulse bg-slate-200" />
                  <div className="space-y-3 p-5 md:p-6">
                    <div className="h-5 w-4/5 animate-pulse rounded bg-slate-200" />
                    <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : failed ? (
        <section className="border-t border-white/10 py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 text-center text-slate-600 md:px-6">
            {copy.error}
          </div>
        </section>
      ) : items.length === 0 ? (
        <section className="border-t border-white/10 py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 text-center text-slate-600 md:px-6">
            {copy.empty}
          </div>
        </section>
      ) : (
        <section className="border-t border-white/10 py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <CatalogCard
                  key={item.id}
                  item={item}
                  language={language}
                  hoverHint={copy.hoverHint}
                  ariaSuffix={copy.ariaSuffix}
                  downloadFailed={copy.downloadFailed}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function CatalogCard({
  item,
  language,
  hoverHint,
  ariaSuffix,
  downloadFailed,
}: {
  item: CatalogDisplayItem;
  language: CatalogLanguageCode;
  hoverHint: string;
  ariaSuffix: string;
  downloadFailed: string;
}) {
  const [busy, setBusy] = useState(false);
  const [localError, setLocalError] = useState(false);
  const inFlight = useRef(false);

  const dateLabel = useMemo(() => {
    if (!item.dateIso?.trim()) return "";
    return formatPublishedDate(item.dateIso, language);
  }, [item.dateIso, language]);

  const runDownload = useCallback(async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    setLocalError(false);
    setBusy(true);
    try {
      const url = catalogFileDownloadHref(item.pdfUrl);
      const blob = await fetchCatalogPdfBlob(url);
      if (!blob) {
        setLocalError(true);
        return;
      }
      triggerBlobDownload(blob, catalogDownloadFilename(item.title));
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }, [item.pdfUrl, item.title]);

  return (
    <div className="rounded-2xl ring-1 ring-white/10 shadow-lg shadow-orange-500/10">
      <button
        type="button"
        disabled={busy}
        onClick={runDownload}
        aria-label={`${item.title}. ${ariaSuffix}`}
        aria-busy={busy}
        className="group flex w-full flex-col overflow-hidden rounded-2xl text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 enabled:cursor-pointer disabled:opacity-70"
      >
        <div className="relative aspect-video w-full shrink-0 overflow-hidden">
          <Image
            src={item.imageSrc}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/55 px-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
            aria-hidden
          >
            <p className="text-center text-sm font-medium leading-snug text-white md:text-base">
              {hoverHint}
            </p>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-3 bg-white p-5 md:gap-4 md:p-6">
          {dateLabel ? (
            <time dateTime={item.dateIso} className="text-xs font-medium text-slate-500">
              {dateLabel}
            </time>
          ) : null}
          <h2 className="text-base font-bold leading-snug text-black md:text-lg">{item.title}</h2>
          {item.description ? (
            <p className="line-clamp-4 text-sm leading-relaxed text-black">{item.description}</p>
          ) : null}
        </div>
      </button>
      {localError ? (
        <p className="border-t border-red-100 bg-white px-5 py-2 text-xs text-red-600 md:px-6" role="alert">
          {downloadFailed}
        </p>
      ) : null}
    </div>
  );
}
