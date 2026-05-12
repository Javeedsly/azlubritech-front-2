"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { HiClock, HiEnvelope, HiMapPin, HiPhone } from "react-icons/hi2";

import {
  PAGE_COVER_CONTACT_API_URL,
  PAGE_COVER_SECTION_CLASS,
  parsePageCover,
  shouldShowPageCover,
} from "@/lib/page-covers";
import {
  CONTACT_FACTS,
  CONTACT_PAGE_COPY,
  type ContactLang,
} from "./contact-copy";
import ContactForm from "./ContactForm";

const APP_LANG_KEY = "app-language";

function telHref(raw: string) {
  return `tel:${raw.replace(/\s/g, "")}`;
}

export default function ElaqePageContent() {
  const [language, setLanguage] = useState<ContactLang>(() => {
    if (typeof window === "undefined") return "az";
    const saved = window.localStorage.getItem(APP_LANG_KEY) as ContactLang | null;
    return saved === "az" || saved === "en" || saved === "ru" ? saved : "az";
  });

  const copy = CONTACT_PAGE_COPY[language] ?? CONTACT_PAGE_COPY.az;

  /** `null` — hələ yüklənməyib və ya cavabda şəkil yoxdur */
  const [heroImageUrl, setHeroImageUrl] = useState<string | null>(null);
  const [heroCoverEnabled, setHeroCoverEnabled] = useState(true);
  const [heroImageReady, setHeroImageReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onLang = (event: Event) => {
      const next = (event as CustomEvent<ContactLang>).detail;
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
        const res = await fetch(PAGE_COVER_CONTACT_API_URL, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!res.ok) {
          if (mounted) {
            setHeroImageUrl(null);
            setHeroCoverEnabled(false);
            setHeroImageReady(true);
          }
          return;
        }
        const json = (await res.json()) as unknown;
        const parsed = parsePageCover(json);
        if (mounted) {
          setHeroImageUrl(parsed.imageUrl);
          setHeroCoverEnabled(parsed.coverEnabled);
          setHeroImageReady(true);
        }
      } catch {
        if (mounted) {
          setHeroImageUrl(null);
          setHeroCoverEnabled(false);
          setHeroImageReady(true);
        }
      }
    })();
    return () => {
      mounted = false;
      controller.abort();
    };
  }, []);

  const showCoverImage =
    heroImageReady && shouldShowPageCover(heroImageUrl, heroCoverEnabled);

  return (
    <main className="min-h-screen bg-white">
      <section className={PAGE_COVER_SECTION_CLASS}>
        {showCoverImage ? (
          <Image
            src={heroImageUrl}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <div
            className="absolute inset-0 bg-slate-500"
            aria-hidden
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/85">
            {copy.heroEyebrow}
          </p>
          <h1 className="mt-2 text-center text-4xl font-semibold tracking-tight text-white md:text-5xl">
            {copy.heroTitle}
          </h1>
        </div>
      </section>

      <section className="bg-[#f3f5f7] py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 md:grid-cols-2 md:gap-16 md:px-6">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 md:text-2xl">{copy.infoTitle}</h2>
            <p className="mt-2 text-slate-600">{copy.infoIntro}</p>

            <ul className="mt-8 space-y-6">
              <li className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#f97316] text-white">
                  <HiMapPin className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{copy.labelAddress}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                    {copy.addressLine}
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#f97316] text-white">
                  <HiPhone className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{copy.labelPhone}</p>
                  <div className="flex flex-col">
                    <a
                      href={telHref(CONTACT_FACTS.phone)}
                      className="mt-0.5 block text-sm leading-relaxed text-slate-600 underline-offset-2 hover:text-slate-900 hover:underline"
                    >
                      {CONTACT_FACTS.phone}
                    </a>
                    <a
                      href={telHref(CONTACT_FACTS.phone2)}
                      className="mt-0.5 block text-sm leading-relaxed text-slate-600 underline-offset-2 hover:text-slate-900 hover:underline"
                    >
                      {CONTACT_FACTS.phone2}
                    </a>
                  </div>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#f97316] text-white">
                  <HiEnvelope className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{copy.labelEmail}</p>
                  <a
                    href={`mailto:${CONTACT_FACTS.email}`}
                    className="mt-0.5 block text-sm text-[#1f3763] underline-offset-2 hover:underline"
                  >
                    {CONTACT_FACTS.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#f97316] text-white">
                  <HiClock className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{copy.labelHours}</p>
                  <p className="mt-0.5 text-sm text-slate-600">{copy.hoursLine}</p>
                </div>
              </li>
            </ul>
          </div>

          <ContactForm copy={copy.form} />
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="text-lg font-semibold text-slate-900 md:text-xl">{copy.mapTitle}</h2>
          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
            <iframe
              title={copy.mapIframeTitle}
              src={copy.mapEmbedSrc}
              width={600}
              height={450}
              className="h-[min(450px,60vh)] w-full max-w-full border-0 md:h-[450px]"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
