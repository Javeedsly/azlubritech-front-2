"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import SectionReveal from "@/app/components/SectionReveal";
import { BRAND_DETAIL_COPY, type BrandDetailLang } from "@/lib/brand-detail-copy";
import { PAGE_COVER_SECTION_CLASS } from "@/lib/page-covers";

import BrandAboutSection from "./BrandAboutSection";
import BrandGallerySection from "./BrandGallerySection";
import { BRAND_ITEM1_GALLERY } from "./brand-gallery-data";

const APP_LANG_KEY = "app-language";

export default function BrandItem1PageClient() {
  const [language, setLanguage] = useState<BrandDetailLang>("az");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = window.localStorage.getItem(APP_LANG_KEY) as BrandDetailLang | null;
    if (saved === "az" || saved === "en" || saved === "ru") setLanguage(saved);

    const onLang = (event: Event) => {
      const next = (event as CustomEvent<BrandDetailLang>).detail;
      if (next === "az" || next === "en" || next === "ru") setLanguage(next);
    };
    window.addEventListener("app-language-change", onLang);
    return () => window.removeEventListener("app-language-change", onLang);
  }, []);

  const pageCopy = BRAND_DETAIL_COPY[language] ?? BRAND_DETAIL_COPY.az;

  return (
    <main className="min-h-screen bg-white">
      <section className={PAGE_COVER_SECTION_CLASS}>
        <SectionReveal variant="hero" className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=1920&q=80"
            alt="Item 1 cover"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 flex items-center justify-center px-4">
            <h1 className="text-center text-4xl font-semibold tracking-tight text-white md:text-6xl">
              item1
            </h1>
          </div>
        </SectionReveal>
      </section>

      <SectionReveal preset="rise" className="w-full">
        <BrandAboutSection pageCopy={pageCopy} />
      </SectionReveal>

      <SectionReveal preset="rise" className="w-full">
        <BrandGallerySection items={BRAND_ITEM1_GALLERY} pageCopy={pageCopy} />
      </SectionReveal>
    </main>
  );
}
