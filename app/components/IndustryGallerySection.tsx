"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { HiArrowRight } from "react-icons/hi2";

const easeSoft = [0.25, 0.46, 0.45, 0.94] as const;

const APP_LANG_KEY = "app-language";
const GALLERY_ITEMS_API_URL =
  process.env.NEXT_PUBLIC_GALLERY_ITEMS_API_URL ??
  "https://azlubritech-project.runasp.net/api/galleryitems/getall?isDeleted=false&activeOnly=false";

type LanguageCode = "az" | "en" | "ru";

type GalleryApiItem = {
  id: string;
  imageUrl?: string | null;
  order?: number | null;
  isActive?: boolean | null;
  isDeleted?: boolean | null;
  translations?: Partial<
    Record<
      LanguageCode,
      {
        title?: string;
        description?: string;
      }
    >
  >;
};

type GalleryDisplayItem = {
  id: string;
  src: string;
  title: string;
};

const SECTION_I18N = {
  az: {
    heading: "İstehsal və sənaye mühiti",
    sub: "Texniki komandamızın iş proseslərindən və müştərilərimizə təqdim etdiyimiz həllərdən kadrlar.",
    link: "Tam qalereyaya keç",
  },
  en: {
    heading: "Production and industrial environment",
    sub: "Moments from our technical team's processes and the solutions we deliver to clients.",
    link: "View full gallery",
  },
  ru: {
    heading: "Производство и промышленная среда",
    sub: "Кадры с работы технической команды и решений, которые мы предлагаем клиентам.",
    link: "Перейти в полную галерею",
  },
} as const;

function pickTitle(item: GalleryApiItem, lang: LanguageCode): string {
  const tr = item.translations?.[lang];
  const direct = tr?.title?.trim();
  if (direct) return direct;
  const fallbackAz = item.translations?.az?.title?.trim();
  if (fallbackAz) return fallbackAz;
  const fallbackEn = item.translations?.en?.title?.trim();
  if (fallbackEn) return fallbackEn;
  const fallbackRu = item.translations?.ru?.title?.trim();
  return fallbackRu ?? "";
}

function normalizeRawGalleryPayload(payload: unknown): GalleryApiItem[] {
  const list = Array.isArray(payload) ? payload : [];
  return list
    .filter((raw): raw is GalleryApiItem => {
      if (!raw || typeof raw !== "object" || !("id" in raw)) return false;
      const item = raw as GalleryApiItem;
      if (item.isDeleted === true) return false;
      if (item.isActive === false) return false;
      if (!item.imageUrl?.trim()) return false;
      return true;
    })
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

function toDisplayItems(items: GalleryApiItem[], lang: LanguageCode): GalleryDisplayItem[] {
  return items.map((item) => ({
    id: item.id,
    src: item.imageUrl!.trim(),
    title: pickTitle(item, lang),
  }));
}

function GalleryCard({
  item,
  index,
  reduceMotion,
}: {
  item: GalleryDisplayItem;
  index: number;
  reduceMotion: boolean;
}) {
  const card = (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:border-slate-300 hover:shadow-md">
      <div className="relative aspect-4/3 w-full shrink-0 bg-slate-100">
        <Image
          src={item.src}
          alt={item.title || "Gallery"}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col border-t border-slate-100 px-4 py-3.5 md:px-5 md:py-4">
        <p className="text-sm font-medium leading-snug text-slate-900 md:text-[0.9375rem]">
          {item.title || "—"}
        </p>
      </div>
    </article>
  );

  if (reduceMotion) {
    return card;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.5,
        delay: index * 0.06,
        ease: easeSoft,
      }}
    >
      {card}
    </motion.div>
  );
}

export default function IndustryGallerySection() {
  const reduceMotion = useReducedMotion();
  const [language, setLanguage] = useState<LanguageCode>(() => {
    if (typeof window === "undefined") return "az";
    const saved = window.localStorage.getItem(APP_LANG_KEY) as LanguageCode | null;
    return saved === "az" || saved === "en" || saved === "ru" ? saved : "az";
  });
  const [rawItems, setRawItems] = useState<GalleryApiItem[]>([]);
  const [loading, setLoading] = useState(true);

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

    const load = async () => {
      setLoading(true);
      try {
        const response = await fetch(GALLERY_ITEMS_API_URL, {
          headers: {
            "Accept-Language": initialLang,
          },
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) {
          if (mounted) setRawItems([]);
          return;
        }
        const data = (await response.json()) as unknown;
        if (!mounted) return;
        setRawItems(normalizeRawGalleryPayload(data));
      } catch {
        if (mounted) setRawItems([]);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, []);

  const items = useMemo(
    () => toDisplayItems(rawItems, language),
    [rawItems, language]
  );

  const copy = useMemo(
    () => SECTION_I18N[language] ?? SECTION_I18N.az,
    [language]
  );

  return (
    <section className="border-y border-slate-200 bg-slate-50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col gap-3 border-l-4 border-orange-500 pl-5 md:pl-6">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
              {copy.heading}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base">
              {copy.sub}
            </p>
          </div>
          <Link
            href="/qalereya"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-orange-600 underline-offset-4 transition hover:text-orange-700 hover:underline"
          >
            {copy.link}
            <HiArrowRight className="size-4 shrink-0" aria-hidden />
          </Link>
        </div>

        {loading ? (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={`gallery-skel-${i}`}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="aspect-4/3 animate-pulse bg-slate-200" />
                <div className="space-y-2 px-4 py-3.5 md:px-5 md:py-4">
                  <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        ) : items.length === 0 ? null : (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {items.map((item, index) => (
              <GalleryCard
                key={item.id}
                item={item}
                index={index}
                reduceMotion={!!reduceMotion}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
