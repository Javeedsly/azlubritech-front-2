"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { formatPublishedDate } from "@/lib/format-date";
import { PAGE_COVER_SECTION_CLASS } from "@/lib/page-covers";
import {
  type BlogPostApiItem,
  type LanguageCode,
  PLACEHOLDER_POSTER,
  pickHtmlContent,
  pickTranslatedString,
  stripHtml,
} from "@/lib/blog-posts";
import { NEWS_PAGE_COPY } from "@/lib/news-page-copy";

import XeberComments from "./XeberComments";

const APP_LANG_KEY = "app-language";

export default function XeberArticleClient({ post }: { post: BlogPostApiItem }) {
  const [language, setLanguage] = useState<LanguageCode>(() => {
    if (typeof window === "undefined") return "az";
    const saved = window.localStorage.getItem(APP_LANG_KEY) as LanguageCode | null;
    return saved === "az" || saved === "en" || saved === "ru" ? saved : "az";
  });

  useEffect(() => {
    const onLanguageChange = (event: Event) => {
      const nextLang = (event as CustomEvent<LanguageCode>).detail;
      if (nextLang === "az" || nextLang === "en" || nextLang === "ru") {
        setLanguage(nextLang);
      }
    };
    window.addEventListener("app-language-change", onLanguageChange);
    return () => window.removeEventListener("app-language-change", onLanguageChange);
  }, []);

  const title = useMemo(
    () => pickTranslatedString(post.translations, language, "title"),
    [post.translations, language]
  );

  const excerpt = useMemo(() => {
    const meta = pickTranslatedString(post.translations, language, "metaDescription");
    if (meta) return meta;
    return stripHtml(pickHtmlContent(post, language));
  }, [post, language]);

  const bodyHtml = useMemo(() => pickHtmlContent(post, language), [post, language]);

  const coverSrc = post.coverImageUrl?.trim() || PLACEHOLDER_POSTER;
  const videoSrc = post.videoUrl?.trim();
  const publishedAt = post.publishedDate?.trim() ?? "";
  const copy = NEWS_PAGE_COPY[language] ?? NEWS_PAGE_COPY.az;

  return (
    <main className="min-h-screen bg-white">
      <section className={PAGE_COVER_SECTION_CLASS}>
        <Image
          src={coverSrc}
          alt={title || ""}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <h1 className="max-w-4xl text-center text-2xl font-bold leading-tight text-white drop-shadow-sm md:text-3xl lg:text-4xl">
            {title}
          </h1>
        </div>
      </section>

      <XeberComments>
        <>
          <Link
            href="/xeberler"
            className="text-sm font-medium text-[#1f3763] underline-offset-2 hover:underline"
          >
            {copy.articleBack}
          </Link>

          <header className="mt-6">
            {publishedAt ? (
              <time dateTime={publishedAt} className="text-sm text-slate-500">
                {formatPublishedDate(publishedAt, language)}
              </time>
            ) : null}
            {excerpt ? (
              <p className="mt-4 text-lg leading-relaxed text-slate-600">{excerpt}</p>
            ) : null}
          </header>

          {videoSrc ? (
            <div className="relative mt-10 aspect-video w-full overflow-hidden rounded-2xl bg-slate-900 shadow-lg">
              <video
                className="size-full object-cover"
                controls
                playsInline
                poster={coverSrc}
                preload="metadata"
              >
                <source src={videoSrc} type="video/mp4" />
              </video>
            </div>
          ) : null}

          {bodyHtml ? (
            <article
              className="mt-10 max-w-none text-base leading-relaxed text-slate-700 [&_a]:text-[#1f3763] [&_a]:underline [&_li]:my-1 [&_ol]:my-4 [&_p]:mb-4 [&_ul]:my-4 [&_strong]:font-semibold"
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />
          ) : null}
        </>
      </XeberComments>
    </main>
  );
}
