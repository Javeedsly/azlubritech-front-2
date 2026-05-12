"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

import { BRANDS_SECTION_COPY } from "@/lib/brands-section-copy";
import { cn } from "@/lib/utils";
import { PARTNER_BRANDS } from "@/lib/partners";
import { Marquee } from "@/registry/magicui/marquee";

const itemEase = [0.25, 0.46, 0.45, 0.94] as const;

const MIN_ROW_ITEMS = 8;
const APP_LANG_KEY = "app-language";
const PARTNERS_API_URL =
  process.env.NEXT_PUBLIC_PARTNERS_API_URL ??
  "https://azlubritech-project.runasp.net/api/partners/getall?isDeleted=false&activeOnly=false";

type LanguageCode = "az" | "en" | "ru";

type PartnerRow = {
  id: string;
  name: string;
  logo?: string;
};

type PartnerApiItem = {
  id: string;
  imageUrl?: string | null;
  order?: number | null;
  isActive?: boolean | null;
};

function buildLoopRow(brands: PartnerRow[], offset: number) {
  if (brands.length === 0) return [];
  const count = Math.max(MIN_ROW_ITEMS, brands.length);
  return Array.from({ length: count }, (_, i) => brands[(i + offset) % brands.length]);
}

function PartnerMarqueeCard({
  name,
  logo,
}: {
  name: string;
  logo?: string;
}) {
  return (
    <figure
      className={cn(
        " relative flex h-full w-56 shrink-0 cursor-default flex-col justify-center overflow-hidden rounded-xl shadow-md  md:w-64",
        "",
        "transition-colors duration-300"
      )}
    >
      {logo ? (
        <div className="relative h-[120px] w-full">
          <Image
            src={logo}
            alt={name}
            fill
            sizes="(max-width: 768px) 224px, 256px"
            className="object-contain p-3 transition-all duration-300"
          />
        </div>
      ) : (
        <figcaption className="text-center text-sm font-semibold leading-snug text-zinc-300 md:text-base">
          {name}
        </figcaption>
      )}
    </figure>
  );
}

function BrandCard({ name, logo }: { name: string; logo?: string }) {
  return (
    <div className="group flex min-h-[132px] items-center justify-center  px-4 py-6 transition duration-300 hover:scale-110 hover:shadow-sm md:min-h-[152px]">
      {logo ? (
        <Image
          src={logo}
          alt={name}
          width={200}
          height={120}
          className="max-h-16 w-auto object-contain    transition-all duration-300  md:max-h-30"
        />
      ) : (
        <span className="text-center text-[15px] font-semibold leading-snug text-zinc-400 transition-colors duration-300 group-hover:text-zinc-200 md:text-base">
          {name}
        </span>
      )}
    </div>
  );
}

function BrandCardMotion({
  name,
  logo,
  staggerIndex,
  reduceMotion,
}: {
  name: string;
  logo?: string;
  staggerIndex: number;
  reduceMotion: boolean;
}) {
  if (reduceMotion) {
    return (
      <div className="h-full w-full">
        <BrandCard name={name} logo={logo} />
      </div>
    );
  }

  return (
    <motion.div
      className="h-full w-full"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{
        duration: 0.62,
        delay: staggerIndex * 0.075,
        ease: itemEase,
      }}
    >
      <BrandCard name={name} logo={logo} />
    </motion.div>
  );
}

function PartnersMarquee({ reduceMotion, brands }: { reduceMotion: boolean; brands: PartnerRow[] }) {
  if (brands.length === 0) return null;

  const firstRow = buildLoopRow(brands, 0);
  const secondRow = buildLoopRow(brands, Math.max(1, Math.floor(brands.length / 2)));

  if (reduceMotion) {
    return (
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
        {brands.map((brand, i) => (
          <BrandCardMotion
            key={brand.id}
            name={brand.name}
            logo={brand.logo}
            staggerIndex={i}
            reduceMotion
          />
        ))}
      </div>
    );
  }

  return (
    <div className="relative flex w-full flex-col items-center justify-center gap-1 overflow-hidden md:gap-2">
      <Marquee reverse pauseOnHover className="[--duration:32s] py-1">
        {firstRow.map((brand, index) => (
          <PartnerMarqueeCard
            key={`marquee-a-${brand.name}-${index}`}
            name={brand.name}
            logo={brand.logo}
          />
        ))}
      </Marquee>
      <Marquee pauseOnHover className="[--duration:38s] py-1">
        {secondRow.map((brand, index) => (
          <PartnerMarqueeCard
            key={`marquee-b-${brand.name}-${index}`}
            name={brand.name}
            logo={brand.logo}
          />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-1 w-1/4 " />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-1 w-1/4" />
    </div>
  );
}

export default function BrandsSection() {
  const reduceMotion = useReducedMotion();
  const [currentLang, setCurrentLang] = useState<LanguageCode>("az");
  const [apiBrands, setApiBrands] = useState<PartnerRow[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const savedLang = window.localStorage.getItem(APP_LANG_KEY) as LanguageCode | null;
    if (savedLang === "az" || savedLang === "en" || savedLang === "ru") {
      setCurrentLang(savedLang);
    }

    const onLanguageChange = (event: Event) => {
      const nextLang = (event as CustomEvent<LanguageCode>).detail;
      if (nextLang === "az" || nextLang === "en" || nextLang === "ru") {
        setCurrentLang(nextLang);
      }
    };

    window.addEventListener("app-language-change", onLanguageChange);
    return () => window.removeEventListener("app-language-change", onLanguageChange);
  }, []);

  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();

    const fetchPartners = async () => {
      try {
        const response = await fetch(PARTNERS_API_URL, {
          headers: {
            "Accept-Language": currentLang,
          },
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) return;

        const payload = (await response.json()) as PartnerApiItem[];
        if (!mounted) return;

        const partners = (Array.isArray(payload) ? payload : [])
          .filter((item) => item.isActive !== false && Boolean(item.imageUrl))
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
          .map((item, index) => ({
            id: item.id,
            name: `Partner ${index + 1}`,
            logo: item.imageUrl ?? undefined,
          }));

        setApiBrands(partners);
      } catch {
        if (mounted) setApiBrands([]);
      }
    };

    fetchPartners();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [currentLang]);

  const brands = useMemo(() => {
    if (apiBrands.length > 0) return apiBrands;
    return PARTNER_BRANDS.map((brand, index) => ({
      id: `${brand.name}-${index}`,
      name: brand.name,
      logo: brand.logo,
    }));
  }, [apiBrands]);

  const copy = BRANDS_SECTION_COPY[currentLang] ?? BRANDS_SECTION_COPY.az;

  return (
    <section id="terefdashlar" className="scroll-mt-24 bg-white py-16 md:py-24">
      <div className="mx-auto w-full px-4 md:px-6">
        <div className="mx-auto mb-10 flex max-w-6xl flex-col gap-4 sm:mb-12 sm:flex-row sm:items-start sm:gap-8 md:gap-10">
          <span className="text-xs font-bold uppercase tracking-[0.35em] text-orange-500 sm:pt-1 sm:[writing-mode:vertical-rl] sm:rotate-180">
            {copy.eyebrow}
          </span>
          <div className="min-w-0 flex-1 ">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-3xl">
              {copy.title}
            </h2>
            <p className="mt-2 text-sm font-medium text-slate-900 md:text-[18px]">
              {copy.subtitle}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-900 md:text-base">
              {copy.body}
            </p>
          </div>
        </div>

        <PartnersMarquee reduceMotion={!!reduceMotion} brands={brands} />
      </div>
    </section>
  );
}
