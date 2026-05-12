"use client";

import { useEffect, useMemo, useState } from "react";

import { ABOUT_PAGE_COPY } from "@/lib/about-page-copy";
import { normalizeAboutTimelines, type NormalizedTimelineItem } from "@/lib/about-us-api";

import { useAboutUsPayload } from "@/app/components/AboutUsPayloadProvider";

const VISIBLE_COUNT = 3;

function pinPositions(count: number): number[] {
  if (count <= 0) return [];
  if (count === 1) return [50];
  if (count === 2) return [33, 67];
  return [16.6, 50, 83.4];
}

function renderDescription(html: string) {
  const trimmed = html.trim();
  if (!trimmed) return null;
  if (trimmed.includes("<")) {
    return (
      <div
        className="mt-2 text-sm leading-relaxed text-slate-600 [&_p]:mb-2 [&_p:last-child]:mb-0 [&_a]:font-medium [&_a]:text-[#1f3763] [&_a]:underline-offset-2 hover:[&_a]:underline"
        dangerouslySetInnerHTML={{ __html: trimmed }}
      />
    );
  }
  return <p className="mt-2 text-sm leading-relaxed text-slate-600">{trimmed}</p>;
}

export default function AboutTimelineSlider() {
  const { payload, status, language } = useAboutUsPayload();
  const copy = ABOUT_PAGE_COPY[language] ?? ABOUT_PAGE_COPY.az;

  const items = useMemo(
    () => normalizeAboutTimelines(payload, language),
    [payload, language]
  );

  const showCarousel = items.length > VISIBLE_COUNT;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [language]);

  useEffect(() => {
    if (items.length === 0) return;
    setActiveIndex((i) => Math.min(i, items.length - 1));
  }, [items.length]);

  const visibleItems: NormalizedTimelineItem[] = useMemo(() => {
    if (items.length === 0) return [];
    if (!showCarousel) return items;
    return Array.from({ length: VISIBLE_COUNT }, (_, i) => items[(activeIndex + i) % items.length]);
  }, [items, showCarousel, activeIndex]);

  const pinLefts = pinPositions(visibleItems.length);

  const goPrev = () => {
    if (items.length === 0) return;
    setActiveIndex((i) => (i - 1 + items.length) % items.length);
  };

  const goNext = () => {
    if (items.length === 0) return;
    setActiveIndex((i) => (i + 1) % items.length);
  };

  if (status === "loading") {
    return (
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm sm:rounded-2xl">
        <div className="px-3 py-10 text-center sm:px-4 md:px-8">
          <p className="text-sm text-slate-500 sm:text-base">{copy.timelineLoading}</p>
        </div>
      </section>
    );
  }

  if (status === "error" || items.length === 0) {
    return (
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm sm:rounded-2xl">
        <div className="px-3 py-10 text-center sm:px-4 md:px-8">
          <p className="text-sm text-slate-500 sm:text-base">
            {status === "error" ? copy.infoError : copy.timelineEmpty}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm sm:rounded-2xl">
      <div className="px-3 pb-6 pt-6 sm:px-4 sm:pb-8 sm:pt-8 md:px-8">
        {showCarousel ? (
          <div className="mb-4 flex items-center justify-end gap-2 sm:mb-5">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
              aria-label={copy.timelinePrev}
            >
              ‹
            </button>
            <button
              type="button"
              onClick={goNext}
              className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
              aria-label={copy.timelineNext}
            >
              ›
            </button>
          </div>
        ) : null}

        <div className="relative">
          <svg
            viewBox="0 0 1200 140"
            className="h-16 w-full sm:h-20 md:h-28"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              d="M0 70 C100 10, 200 130, 300 70 C400 10, 500 130, 600 70 C700 10, 800 130, 900 70 C1000 10, 1100 130, 1200 70"
              fill="none"
              stroke="#05070d"
              strokeWidth="26"
              strokeLinecap="round"
            />
            <path
              d="M0 70 C100 10, 200 130, 300 70 C400 10, 500 130, 600 70 C700 10, 800 130, 900 70 C1000 10, 1100 130, 1200 70"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="10 13"
            />
          </svg>

          <div className="pointer-events-none absolute inset-0 hidden md:block">
            {visibleItems.map((item, idx) => {
              const left = pinLefts[idx] ?? 50;
              return (
                <div
                  key={`pin-${item.id}-${idx}`}
                  className="absolute -translate-x-1/2"
                  style={{ left: `${left}%`, top: "20%" }}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full md:h-14 md:w-14 ${item.pinColor} shadow-lg`}
                  >
                    <span className="rounded-full bg-white px-2 py-1 text-xl font-bold leading-none text-slate-900 md:text-2xl">
                      {item.step}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-2 flex justify-center gap-3 sm:mt-3 sm:gap-4 md:hidden">
          {visibleItems.map((item) => (
            <div
              key={`m-pin-${item.id}`}
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${item.pinColor} shadow-md sm:h-11 sm:w-11`}
            >
              <span className="rounded-full bg-white px-1.5 py-0.5 text-lg font-bold leading-none text-slate-900">
                {item.step}
              </span>
            </div>
          ))}
        </div>

        <div
          className={`mt-5 grid gap-4 sm:mt-6 sm:gap-5 md:gap-6 ${
            visibleItems.length === 1
              ? "md:grid-cols-1"
              : visibleItems.length === 2
                ? "md:grid-cols-2"
                : "md:grid-cols-3"
          }`}
        >
          {visibleItems.map((item) => (
            <article key={item.id} className="rounded-xl bg-slate-50 p-4 text-center sm:p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 sm:text-xs">
                {item.year}
              </p>
              <h3 className="mt-1.5 text-xl font-semibold text-slate-900 sm:mt-2 sm:text-2xl">
                {item.shortTitle}
              </h3>
              {item.title ? (
                <p className="mt-1 text-sm font-medium text-slate-700">{item.title}</p>
              ) : null}
              {renderDescription(item.descriptionHtml)}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
