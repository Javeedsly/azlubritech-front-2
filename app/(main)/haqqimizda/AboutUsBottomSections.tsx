"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { ABOUT_PAGE_COPY, type AboutPageLang } from "@/lib/about-page-copy";
import {
  ABOUT_US_SECTIONS_GETALL_URL,
  parseAboutUsSectionsForUi,
  type AboutUsSectionViewModel,
} from "@/lib/about-us-sections-api";

const APP_LANG_KEY = "app-language";

const HTML_BLOCK_CLASS =
  "text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8 md:text-[18px] md:leading-9 [&_a]:font-medium [&_a]:text-[#1f3763] [&_a]:underline-offset-2 hover:[&_a]:underline [&_li]:my-1 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-4 [&_p:last-child]:mb-0 [&_strong]:font-semibold [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6";

export default function AboutUsBottomSections() {
  const [language, setLanguage] = useState<AboutPageLang>(() => {
    if (typeof window === "undefined") return "az";
    const saved = window.localStorage.getItem(APP_LANG_KEY) as AboutPageLang | null;
    return saved === "az" || saved === "en" || saved === "ru" ? saved : "az";
  });

  const [sections, setSections] = useState<AboutUsSectionViewModel[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("loading");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onLang = (event: Event) => {
      const next = (event as CustomEvent<AboutPageLang>).detail;
      if (next === "az" || next === "en" || next === "ru") setLanguage(next);
    };
    window.addEventListener("app-language-change", onLang);
    return () => window.removeEventListener("app-language-change", onLang);
  }, []);

  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();

    (async () => {
      setStatus("loading");
      try {
        const response = await fetch(ABOUT_US_SECTIONS_GETALL_URL, {
          signal: controller.signal,
          cache: "no-store",
          headers: {
            "Accept-Language": language,
          },
        });
        if (!response.ok) {
          if (mounted) setStatus("error");
          return;
        }
        const json = await response.json();
        if (!mounted) return;
        setSections(parseAboutUsSectionsForUi(json, language));
        setStatus("idle");
      } catch {
        if (mounted) setStatus("error");
      }
    })();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [language]);

  const copy = ABOUT_PAGE_COPY[language] ?? ABOUT_PAGE_COPY.az;

  if (status === "loading") {
    return (
      <p className="text-[15px] leading-7 text-slate-500 sm:text-base md:text-[18px]">{copy.infoLoading}</p>
    );
  }

  if (status === "error") {
    return (
      <p className="text-[15px] leading-7 text-slate-600 sm:text-base md:text-[18px]">{copy.infoError}</p>
    );
  }

  if (sections.length === 0) {
    return (
      <p className="text-[15px] leading-7 text-slate-500 sm:text-base md:text-[18px]">{copy.infoEmpty}</p>
    );
  }

  return (
    <>
      {sections.map((section, index) => {
        const imageLeft = index % 2 === 0;
        const hasImage = Boolean(section.imageUrl);
        const hasHtml = Boolean(section.descriptionHtml?.trim());

        const imageBlock = hasImage ? (
          <div className="relative h-[220px] w-full overflow-hidden rounded-xl sm:h-[260px] md:h-[340px] lg:h-[420px]">
            <Image
              src={section.imageUrl!}
              alt={section.title.trim() || copy.heroTitle}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        ) : (
          <div
            className="relative min-h-[220px] w-full rounded-xl bg-slate-200/90 sm:min-h-[260px] md:min-h-[340px]"
            aria-hidden
          />
        );

        const textBlock = (
          <div className="min-w-0">
            {section.title.trim() ? (
              <h3 className="mb-3 text-lg font-semibold tracking-tight text-slate-900 md:text-xl">
                {section.title}
              </h3>
            ) : null}
            {hasHtml ? (
              <div className={HTML_BLOCK_CLASS} dangerouslySetInnerHTML={{ __html: section.descriptionHtml }} />
            ) : null}
          </div>
        );

        return (
          <div
            key={section.id}
            className={`grid gap-8 md:grid-cols-2 md:items-center md:gap-10 lg:gap-12 ${
              index === 0 ? "mt-8 sm:mt-10" : "mt-10 sm:mt-12"
            }`}
          >
            {imageLeft ? (
              <>
                {imageBlock}
                {textBlock}
              </>
            ) : (
              <>
                <div className="order-2 md:order-1">{textBlock}</div>
                <div className="order-1 md:order-2">{imageBlock}</div>
              </>
            )}
          </div>
        );
      })}
    </>
  );
}
