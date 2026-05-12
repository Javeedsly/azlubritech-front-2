"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";

import SectionReveal from "@/app/components/SectionReveal";
import { BRAND_DETAIL_COPY } from "@/lib/brand-detail-copy";
import { PAGE_COVER_SECTION_CLASS, shouldShowPageCover } from "@/lib/page-covers";
import {
  buildBrandImagesByBrandUrl,
  parseBrandGalleryItemsFromApi,
} from "@/lib/brand-images-gallery";
import {
  BRAND_SLIDERS_API_BASE_URL,
  parseBrandSliderImageUrls,
} from "@/lib/brand-sliders";

import BrandAboutSection from "../item1/BrandAboutSection";

import BrandGallerySection from "../item1/BrandGallerySection";
import type { BrandGalleryItem } from "../item1/brand-gallery-data";

type LanguageCode = "az" | "en" | "ru";

const APP_LANG_KEY = "app-language";
const BRAND_BY_ID_API_BASE =
  process.env.NEXT_PUBLIC_BRAND_BY_ID_API_BASE_URL ??
  "https://azlubritech-project.runasp.net/api/brands/getbyid";

type BrandTranslation = {
  name?: string | null;
  title?: string | null;
  shortDescription?: string | null;
  description?: string | null;
};

type BrandDetailResponse = {
  translations?: Partial<Record<LanguageCode, BrandTranslation>>;
  coverImageUrl?: string | null;
  externalUrl?: string | null;
  certificateUrl?: string | null;
  id?: string;
};

type BrandStatisticResponseItem = {
  id: string;
  brandId?: string | null;
  value?: number | string | null;
  suffix?: string | null;
  order?: number | null;
  translations?: Partial<
    Record<
      LanguageCode,
      {
        title?: string | null;
      }
    >
  >;
};

type BrandStatisticView = {
  id: string;
  title: string;
  value: string;
  order: number;
};

const BRAND_STATISTICS_API_URL =
  process.env.NEXT_PUBLIC_BRAND_STATISTICS_API_URL ??
  "https://azlubritech-project.runasp.net/api/brandstatistics/getall?isDeleted=false&activeOnly=false";
export default function BrandDetailPage() {
  const params = useParams<{ brandId: string }>();
  const brandId = params?.brandId;

  const [language, setLanguage] = useState<LanguageCode>("az");
  const [data, setData] = useState<BrandDetailResponse | null>(null);
  const [statistics, setStatistics] = useState<BrandStatisticView[]>([]);
  const [brandSliderImages, setBrandSliderImages] = useState<string[]>([]);
  const [galleryItems, setGalleryItems] = useState<BrandGalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const savedLang = window.localStorage.getItem(APP_LANG_KEY) as LanguageCode | null;
    if (savedLang === "az" || savedLang === "en" || savedLang === "ru") {
      setLanguage(savedLang);
    }

    const onLanguageChange = (event: Event) => {
      const nextLang = (event as CustomEvent<LanguageCode>).detail;
      if (nextLang === "az" || nextLang === "en" || nextLang === "ru") {
        setLanguage(nextLang);
      }
    };

    window.addEventListener("app-language-change", onLanguageChange);
    return () => window.removeEventListener("app-language-change", onLanguageChange);
  }, []);

  const endpoint = useMemo(() => {
    if (!brandId) return "";
    return `${BRAND_BY_ID_API_BASE}/${brandId}`;
  }, [brandId]);

  useEffect(() => {
    if (!endpoint) return;

    let mounted = true;
    const controller = new AbortController();

    const fetchBrandDetail = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(endpoint, {
          headers: {
            "Accept-Language": language,
          },
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const payload = (await response.json()) as BrandDetailResponse;
        if (!mounted) return;
        setData(payload);
      } catch (err) {
        if (!mounted) return;
        setError(err instanceof Error ? err.message : "Unknown error");
        setData(null);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchBrandDetail();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [endpoint, language]);

  useEffect(() => {
    if (!brandId) return;

    let mounted = true;
    const controller = new AbortController();

    const fetchBrandStatistics = async () => {
      try {
        const response = await fetch(BRAND_STATISTICS_API_URL, {
          headers: {
            "Accept-Language": language,
          },
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) return;

        const payload = (await response.json()) as BrandStatisticResponseItem[];
        if (!mounted) return;

        const mapped: BrandStatisticView[] = (Array.isArray(payload) ? payload : [])
          .filter((item) => item.brandId === brandId)
          .map((item) => {
            const title =
              item.translations?.[language]?.title?.trim() ||
              item.translations?.az?.title?.trim() ||
              item.translations?.en?.title?.trim() ||
              item.translations?.ru?.title?.trim() ||
              "";
            const numericValue = item.value == null ? "" : String(item.value);
            const suffix = item.suffix?.trim() || "";
            return {
              id: item.id,
              title,
              value: `${numericValue}${suffix}`.trim(),
              order: item.order ?? 0,
            };
          })
          .filter((item) => item.title.length > 0 && item.value.length > 0)
          .sort((a, b) => a.order - b.order);

        setStatistics(mapped);
      } catch {
        if (mounted) setStatistics([]);
      }
    };

    fetchBrandStatistics();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [brandId, language]);

  useEffect(() => {
    if (!brandId) return;

    let mounted = true;
    const controller = new AbortController();

    const fetchBrandSliders = async () => {
      try {
        const response = await fetch(`${BRAND_SLIDERS_API_BASE_URL}/${brandId}`, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) return;

        const payload = await response.json();
        if (!mounted) return;

        setBrandSliderImages(parseBrandSliderImageUrls(payload));
      } catch {
        if (mounted) setBrandSliderImages([]);
      }
    };

    fetchBrandSliders();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [brandId]);

  useEffect(() => {
    if (!brandId) return;

    let mounted = true;
    const controller = new AbortController();

    const fetchGallery = async () => {
      try {
        const response = await fetch(buildBrandImagesByBrandUrl(brandId), {
          headers: {
            "Accept-Language": language,
          },
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) {
          if (mounted) setGalleryItems([]);
          return;
        }
        const payload = await response.json();
        if (!mounted) return;
        setGalleryItems(parseBrandGalleryItemsFromApi(payload, language));
      } catch {
        if (mounted) setGalleryItems([]);
      }
    };

    fetchGallery();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [brandId, language]);

  const pageCopy = BRAND_DETAIL_COPY[language] ?? BRAND_DETAIL_COPY.az;

  const translation = data?.translations?.[language] ?? data?.translations?.az;
  const heroTitle = translation?.name?.trim() || "";
  const brandTitle = translation?.title?.trim() || pageCopy.defaultBrandTitle;
  const brandShortDescription = translation?.shortDescription?.trim() || "";
  const brandDescription = translation?.description?.trim() || "";
  const externalUrl = data?.externalUrl?.trim() || "";
  const certificateFileUrl = data?.certificateUrl?.trim() || "";
  const coverUrl = data?.coverImageUrl?.trim() ?? "";
  const showHeroCover = shouldShowPageCover(coverUrl, true);

  return (
    <main className="min-h-screen bg-white">
      <section className={`${PAGE_COVER_SECTION_CLASS} bg-slate-700`}>
        {showHeroCover ? (
          <>
            <Image
              src={coverUrl}
              alt={heroTitle}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/45" />
          </>
        ) : null}
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <h1 className="text-center text-4xl font-semibold tracking-tight text-white md:text-6xl">
            {heroTitle}
          </h1>
        </div>
      </section>

      {error ? (
        <div className="mx-auto mt-6 max-w-7xl px-4 md:px-6">
          <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {pageCopy.errorPrefix} {error}
          </p>
        </div>
      ) : null}

      {loading ? (
        <div className="mx-auto mt-6 max-w-7xl px-4 md:px-6">
          <p className="text-sm text-slate-600">{pageCopy.loading}</p>
        </div>
      ) : null}

    
        <BrandAboutSection
          brandName={heroTitle}
          brandTitle={brandTitle}
          brandShortDescription={brandShortDescription}
          brandDescription={brandDescription}
          externalUrl={externalUrl}
          certificateFileUrl={certificateFileUrl}
          statistics={statistics}
          brandSliderImages={brandSliderImages}
          pageCopy={pageCopy}
        />
    

      {/* <SectionReveal preset="fadeUp" className="w-full">
        <BrandProductsTabs />
      </SectionReveal> */}
      <SectionReveal preset="rise" className="w-full">
        <BrandGallerySection items={galleryItems} pageCopy={pageCopy} />
      </SectionReveal>
    </main>
  );
}
