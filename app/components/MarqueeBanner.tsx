"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { MARQUEE_BANNER_COPY, type MarqueeBannerLang } from "@/lib/marquee-banner-copy";

const APP_LANG_KEY = "app-language";

export default function MarqueeBanner() {
  const [lang, setLang] = useState<MarqueeBannerLang>("az");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = window.localStorage.getItem(APP_LANG_KEY) as MarqueeBannerLang | null;
    if (saved === "az" || saved === "en" || saved === "ru") setLang(saved);

    const onLang = (event: Event) => {
      const next = (event as CustomEvent<MarqueeBannerLang>).detail;
      if (next === "az" || next === "en" || next === "ru") setLang(next);
    };
    window.addEventListener("app-language-change", onLang);
    return () => window.removeEventListener("app-language-change", onLang);
  }, []);

  const text = MARQUEE_BANNER_COPY[lang] ?? MARQUEE_BANNER_COPY.az;

  return (
    <section className="relative h-24 overflow-hidden bg-black sm:h-32 md:h-40">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1484318571209-661cf29a69c3?w=1600&q=80"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="relative flex h-full items-center">
        <div
          className="flex min-w-full gap-16 whitespace-nowrap"
          style={{ animation: "marquee-left 20s linear infinite" }}
        >
          <p
            className="text-lg font-semibold uppercase tracking-[0.2em] text-transparent sm:text-2xl sm:tracking-[0.3em] md:text-4xl"
            style={{
              WebkitTextStroke: "1px rgba(255,255,255,0.75)",
            }}
          >
            {text}
          </p>
          <p
            className="text-lg font-semibold uppercase tracking-[0.2em] text-transparent sm:text-2xl sm:tracking-[0.3em] md:text-4xl"
            style={{
              WebkitTextStroke: "1px rgba(255,255,255,0.75)",
            }}
          >
            {text}
          </p>
        </div>
      </div>
    </section>
  );
}
