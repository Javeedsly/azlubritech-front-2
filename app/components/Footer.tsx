"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa6";

import {
  FOOTER_COPY,
  type FooterLang,
  getFooterPageLinks,
} from "@/lib/footer-copy";

const APP_LANG_KEY = "app-language";
const BRANDS_API_URL =
  process.env.NEXT_PUBLIC_BRANDS_API_URL ??
  "https://azlubritech-project.runasp.net/api/brands/getall?isDeleted=false&activeOnly=false";

type FooterBrandRow = {
  id: string;
  translations?: Partial<
    Record<FooterLang, { name?: string | null }>
  >;
};

const SOCIAL = {
  whatsapp: "https://api.whatsapp.com/send?phone=994509994700",
  instagram: "https://instagram.com/azlubritech?igshid=OHpxMDVvZWRxeHBo",
} as const;

const FOOTER_BG_VIDEO = "/footer-video.mp4";

export default function Footer() {
  const year = useMemo(() => new Date().getFullYear(), []);
  const [language, setLanguage] = useState<FooterLang>(() => {
    if (typeof window === "undefined") return "az";
    const saved = window.localStorage.getItem(APP_LANG_KEY) as FooterLang | null;
    return saved === "az" || saved === "en" || saved === "ru" ? saved : "az";
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onLang = (event: Event) => {
      const next = (event as CustomEvent<FooterLang>).detail;
      if (next === "az" || next === "en" || next === "ru") setLanguage(next);
    };
    window.addEventListener("app-language-change", onLang);
    return () => window.removeEventListener("app-language-change", onLang);
  }, []);

  const [brands, setBrands] = useState<FooterBrandRow[]>([]);

  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();

    (async () => {
      try {
        const response = await fetch(BRANDS_API_URL, {
          headers: { "Accept-Language": language },
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) return;
        const data = (await response.json()) as unknown;
        if (!mounted) return;
        setBrands(Array.isArray(data) ? (data as FooterBrandRow[]) : []);
      } catch {
        if (mounted) setBrands([]);
      }
    })();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [language]);

  const copy = FOOTER_COPY[language] ?? FOOTER_COPY.az;
  const pages = getFooterPageLinks(language);

  const getBrandName = (brand: FooterBrandRow) =>
    brand.translations?.[language]?.name?.trim() ||
    brand.translations?.az?.name?.trim() ||
    brand.translations?.en?.name?.trim() ||
    brand.translations?.ru?.name?.trim() ||
    "";

  return (
    <footer id="site-footer" className="relative overflow-hidden bg-[#191d27] text-white">
      <video
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
      >
        <source src={FOOTER_BG_VIDEO} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-slate-950/65" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-9">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block" aria-label={copy.logoAria}>
              <Image
                src="/logowhite.avif"
                alt="AzLubriTech"
                width={200}
                height={40}
                className="h-12 w-auto object-contain object-left"
              />
            </Link>
            <p className="mt-3 max-w-xs text-base leading-relaxed text-white/90">{copy.tagline}</p>
          </div>

          <div>
            <h3 className="text-[16px] font-semibold uppercase tracking-wider text-white/90">
              {copy.pagesTitle}
            </h3>
            <ul className="mt-3 space-y-1.5">
              {pages.map(({ href, label }) => (
                <li key={href + label}>
                  <Link
                    href={href}
                    className="text-[14px] text-white/90 transition-colors hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[16px] font-semibold uppercase tracking-wider text-white/90">
              {copy.productsColumnTitle}
            </h3>
            <ul className="mt-3 space-y-1.5">
              {brands.flatMap((brand) => {
                const label = getBrandName(brand);
                if (!label) return [];
                return [
                  <li key={brand.id}>
                    <Link
                      href={`/brendler/${brand.id}`}
                      className="text-[14px] text-white/90 transition-colors hover:text-white"
                    >
                      {label}
                    </Link>
                  </li>,
                ];
              })}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs md:flex-row md:items-center md:justify-between">
          <p className="text-[14px] text-white/80">
            © {year} {copy.copyright}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3 text-[16px] text-white/90">
              <a
                href={SOCIAL.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="transition-colors hover:text-white"
              >
                <FaWhatsapp />
              </a>
              <a
                href={SOCIAL.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-colors hover:text-white"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
