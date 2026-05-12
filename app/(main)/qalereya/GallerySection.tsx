"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { HiChevronLeft, HiChevronRight, HiXMark } from "react-icons/hi2";

import SectionReveal from "@/app/components/SectionReveal";
import { GALLERY_PAGE_COPY } from "@/lib/gallery-page-copy";
import {
  PAGE_COVER_GALLERY_API_URL,
  PAGE_COVER_SECTION_CLASS,
  parsePageCover,
  shouldShowPageCover,
} from "@/lib/page-covers";

const easeSoft = [0.25, 0.46, 0.45, 0.94] as const;

const APP_LANG_KEY = "app-language";
const GALLERY_CATEGORIES_API_URL =
  process.env.NEXT_PUBLIC_GALLERY_CATEGORIES_API_URL ??
  "https://azlubritech-project.runasp.net/api/gallerycategories/getall?isDeleted=false&activeOnly=false";

const GALLERY_HERO_FALLBACK_SRC =
  "https://images.unsplash.com/photo-1504222490343-c753b709b0cb?w=1920&q=80";

type LanguageCode = "az" | "en" | "ru";

type TranslationBlock = {
  title?: string;
  description?: string;
};

type GalleryItemApi = {
  id: string;
  imageUrl?: string | null;
  order?: number | null;
  isActive?: boolean | null;
  isDeleted?: boolean | null;
  translations?: Partial<Record<LanguageCode, TranslationBlock>>;
};

type GalleryCategoryApi = {
  id: string;
  slug?: string;
  order?: number | null;
  isActive?: boolean | null;
  isDeleted?: boolean | null;
  translations?: Partial<Record<LanguageCode, TranslationBlock>>;
  galleryItems?: GalleryItemApi[];
};

type GalleryImageView = {
  id: string;
  src: string;
  alt: string;
  title: string;
};

type GalleryCategoryView = {
  id: string;
  label: string;
  description: string;
  images: GalleryImageView[];
};

function pickTranslatedString(
  translations: Partial<Record<LanguageCode, TranslationBlock>> | undefined,
  lang: LanguageCode,
  key: keyof TranslationBlock
): string {
  const order: LanguageCode[] = [lang, "az", "en", "ru"];
  const seen = new Set<LanguageCode>();
  for (const code of order) {
    if (seen.has(code)) continue;
    seen.add(code);
    const v = translations?.[code]?.[key]?.trim();
    if (v) return v;
  }
  return "";
}

function normalizeItem(
  item: GalleryItemApi,
  lang: LanguageCode,
  fallbackAlt: string
): GalleryImageView | null {
  if (item.isDeleted === true) return null;
  if (item.isActive === false) return null;
  const src = item.imageUrl?.trim();
  if (!src) return null;
  const title = pickTranslatedString(item.translations, lang, "title");
  return {
    id: item.id,
    src,
    title: title || fallbackAlt,
    alt: title || fallbackAlt,
  };
}

function normalizeCategoriesPayload(
  payload: unknown,
  lang: LanguageCode,
  fallbackAlt: string,
  untitledCategory: string
): GalleryCategoryView[] {
  const list = Array.isArray(payload) ? payload : [];
  return list
    .filter((raw): raw is GalleryCategoryApi => {
      if (!raw || typeof raw !== "object" || !("id" in raw)) return false;
      const c = raw as GalleryCategoryApi;
      if (c.isDeleted === true) return false;
      if (c.isActive === false) return false;
      return true;
    })
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .map((cat) => {
      const label = pickTranslatedString(cat.translations, lang, "title");
      const description = pickTranslatedString(cat.translations, lang, "description");
      const items = (cat.galleryItems ?? [])
        .filter(Boolean)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((it) => normalizeItem(it, lang, fallbackAlt))
        .filter((x): x is GalleryImageView => x !== null);

      return {
        id: cat.id,
        label: label || untitledCategory,
        description,
        images: items,
      };
    });
}

const gridContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.06 },
  },
};

const gridItem = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: easeSoft },
  },
};

export default function GallerySection() {
  const [language, setLanguage] = useState<LanguageCode>(() => {
    if (typeof window === "undefined") return "az";
    const saved = window.localStorage.getItem(APP_LANG_KEY) as LanguageCode | null;
    return saved === "az" || saved === "en" || saved === "ru" ? saved : "az";
  });
  const [rawPayload, setRawPayload] = useState<unknown>(null);
  const [loadError, setLoadError] = useState(false);
  const [loading, setLoading] = useState(true);
  const hasLoadedOnceRef = useRef(false);
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const [heroImageUrl, setHeroImageUrl] = useState<string | null>(null);
  const [heroCoverEnabled, setHeroCoverEnabled] = useState(true);
  const [heroCoverReady, setHeroCoverReady] = useState(false);

  const ui = GALLERY_PAGE_COPY[language] ?? GALLERY_PAGE_COPY.az;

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
    (async () => {
      try {
        const res = await fetch(PAGE_COVER_GALLERY_API_URL, {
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
      const saved = window.localStorage.getItem(APP_LANG_KEY) as LanguageCode | null;
      return saved === "az" || saved === "en" || saved === "ru" ? saved : "az";
    })();

    (async () => {
      setLoading(!hasLoadedOnceRef.current);
      setLoadError(false);
      try {
        const response = await fetch(GALLERY_CATEGORIES_API_URL, {
          headers: { "Accept-Language": initialLang },
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) {
          if (mounted) {
            if (!hasLoadedOnceRef.current) setRawPayload([]);
            setLoadError(true);
          }
          return;
        }
        const data = (await response.json()) as unknown;
        if (mounted) {
          setRawPayload(data);
          hasLoadedOnceRef.current = true;
        }
      } catch {
        if (mounted) {
          if (!hasLoadedOnceRef.current) setRawPayload([]);
          setLoadError(true);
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

  const categories = useMemo(
    () =>
      normalizeCategoriesPayload(
        rawPayload,
        language,
        ui.imageAlt,
        ui.untitledCategory
      ),
    [rawPayload, language, ui.imageAlt, ui.untitledCategory]
  );

  const effectiveCategoryId = useMemo(() => {
    if (categories.length === 0) return "";
    if (activeCategoryId && categories.some((c) => c.id === activeCategoryId)) {
      return activeCategoryId;
    }
    return categories[0].id;
  }, [categories, activeCategoryId]);

  const activeCategory = useMemo(
    () => categories.find((c) => c.id === effectiveCategoryId),
    [categories, effectiveCategoryId]
  );

  const visibleImages = activeCategory?.images ?? [];

  const activeLabel = activeCategory?.label ?? "";

  const close = useCallback(() => setLightbox(null), []);

  const go = useCallback(
    (dir: -1 | 1) => {
      setLightbox((i) => {
        if (i === null) return null;
        const n = visibleImages.length;
        if (n === 0) return null;
        return (i + dir + n) % n;
      });
    },
    [visibleImages.length]
  );

  useEffect(() => {
    const t = window.setTimeout(() => setLightbox(null), 0);
    return () => window.clearTimeout(t);
  }, [effectiveCategoryId]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, go]);

  const showApiHeroCover =
    heroCoverReady && shouldShowPageCover(heroImageUrl, heroCoverEnabled);
  const heroSrc = showApiHeroCover ? heroImageUrl! : GALLERY_HERO_FALLBACK_SRC;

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
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/80">
            {ui.heroEyebrow}
          </p>
          <h1 className="mt-2 text-center text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
            {ui.heroTitle}
          </h1>
        </div>
      </section>

      <SectionReveal preset="fade" className="w-full">
        <section className="bg-orange-50/60 py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            {loadError && categories.length === 0 ? (
              <p className="text-center text-slate-600">{ui.loadError}</p>
            ) : loading && categories.length === 0 ? (
              <p className="text-center text-slate-600">{ui.loading}</p>
            ) : categories.length === 0 ? (
              <p className="text-center text-slate-600">{ui.emptyGallery}</p>
            ) : (
              <>
                <nav
                  className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-y-2 rounded-full bg-linear-to-r from-orange-600 to-orange-700 px-4 py-3 text-[18px] text-white shadow-lg shadow-orange-600/35 sm:gap-x-1 sm:px-5 sm:text-sm md:text-[18px]"
                  aria-label={ui.navAria}
                >
                  {categories.map((cat, index) => (
                    <span key={cat.id} className="flex items-center">
                      {index > 0 && (
                        <span className="mx-2 select-none text-white/35 sm:mx-3" aria-hidden>
                          |
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveCategoryId(cat.id)}
                        className={`relative px-1 py-1 transition-colors ${
                          effectiveCategoryId === cat.id
                            ? "font-semibold text-white"
                            : "text-white/65 hover:text-white/90"
                        }`}
                      >
                        {cat.label}
                        {effectiveCategoryId === cat.id && (
                          <span
                            className="absolute -bottom-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-white"
                            aria-hidden
                          />
                        )}
                      </button>
                    </span>
                  ))}
                </nav>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={effectiveCategoryId}
                    initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      reduceMotion
                        ? { opacity: 0, transition: { duration: 0 } }
                        : { opacity: 0, y: -10 }
                    }
                    transition={{ duration: reduceMotion ? 0 : 0.32, ease: easeSoft }}
                    className="mt-10 md:mt-12"
                  >
                    <h2 className="text-2xl font-bold tracking-tight text-orange-950 md:text-3xl lg:text-4xl">
                      {activeLabel}
                    </h2>
                   

                    {visibleImages.length === 0 ? (
                      <p className="mt-8 text-slate-600">{ui.emptyCategory}</p>
                    ) : reduceMotion ? (
                      <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                        {visibleImages.map((item, index) => (
                          <li key={item.id}>
                            <GalleryTile
                              item={item}
                              reduceMotion
                              onOpen={() => setLightbox(index)}
                              openImageSr={ui.openImageSr}
                            />
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <motion.ul
                        className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
                        variants={gridContainer}
                        initial="hidden"
                        animate="show"
                      >
                        {visibleImages.map((item, index) => (
                          <motion.li key={item.id} variants={gridItem}>
                            <GalleryTile
                              item={item}
                              reduceMotion={false}
                              onOpen={() => setLightbox(index)}
                              openImageSr={ui.openImageSr}
                            />
                          </motion.li>
                        ))}
                      </motion.ul>
                    )}
                  </motion.div>
                </AnimatePresence>
              </>
            )}
          </div>
        </section>
      </SectionReveal>

      {lightbox !== null && visibleImages[lightbox] && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={ui.lightboxAria}
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label={ui.closeLabel}
          >
            <HiXMark className="size-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 md:left-6"
            aria-label={ui.prevImageLabel}
          >
            <HiChevronLeft className="size-7" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 md:right-6"
            aria-label={ui.nextImageLabel}
          >
            <HiChevronRight className="size-7" />
          </button>

          <div
            className="relative max-h-[85vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black/40 shadow-2xl md:rounded-3xl">
              <Image
                src={visibleImages[lightbox].src}
                alt={visibleImages[lightbox].alt}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </div>
            <p className="mt-4 text-center text-lg font-medium text-white">
              {visibleImages[lightbox].title}
            </p>
            <p className="mt-1 text-center text-sm text-white/60">
              {lightbox + 1} / {visibleImages.length}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

const tileClassName =
  "group relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-white text-left shadow-md ring-0 transition hover:border-orange-400 hover:shadow-xl hover:shadow-orange-200/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 md:rounded-3xl";

function GalleryTile({
  item,
  onOpen,
  reduceMotion,
  openImageSr,
}: {
  item: GalleryImageView;
  onOpen: () => void;
  reduceMotion: boolean;
  openImageSr: string;
}) {
  const inner = (
    <>
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/15 to-transparent opacity-85 transition group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
        <p className="text-sm font-medium text-white drop-shadow md:text-base">{item.title}</p>
      </div>
      <span className="sr-only">
        {openImageSr}: {item.title}
      </span>
    </>
  );

  if (reduceMotion) {
    return (
      <button type="button" onClick={onOpen} className={tileClassName}>
        {inner}
      </button>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      className={tileClassName}
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
    >
      {inner}
    </motion.button>
  );
}
