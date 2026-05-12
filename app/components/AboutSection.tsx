"use client";

import { useEffect, useMemo, useState } from "react";
import { HiGlobeAlt, HiShieldCheck, HiTruck } from "react-icons/hi2";

import { ABOUT_SECTION_COPY, type AboutSectionLang } from "@/lib/about-section-copy";

import AboutImageSlider from "./AboutImageSlider";

const APP_LANG_KEY = "app-language";

const FEATURE_ICONS: Record<string, typeof HiGlobeAlt> = {
  onlineDelivery: HiTruck,
  competitivePricing: HiGlobeAlt,
  qualityCert: HiShieldCheck,
  personalApproach: HiTruck,
};

type TabId = "history" | "mission" | "vision";

export default function AboutSection() {
  const [lang, setLang] = useState<AboutSectionLang>(() => {
    if (typeof window === "undefined") return "az";
    const saved = window.localStorage.getItem(APP_LANG_KEY) as AboutSectionLang | null;
    return saved === "az" || saved === "en" || saved === "ru" ? saved : "az";
  });
  const [activeTab, setActiveTab] = useState<TabId>("history");

  useEffect(() => {
    const onLang = (event: Event) => {
      const next = (event as CustomEvent<AboutSectionLang>).detail;
      if (next === "az" || next === "en" || next === "ru") setLang(next);
    };
    window.addEventListener("app-language-change", onLang);
    return () => window.removeEventListener("app-language-change", onLang);
  }, []);

  const copy = ABOUT_SECTION_COPY[lang] ?? ABOUT_SECTION_COPY.az;

  const active = useMemo(
    () => copy.tabs.find((t) => t.id === activeTab) ?? copy.tabs[0],
    [copy.tabs, activeTab]
  );

  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden bg-linear-to-b from-slate-50 via-white to-orange-50/25 py-20 md:py-28"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(249,115,22,0.12),transparent)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 flex flex-col lg:order-1 lg:col-span-6 xl:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
              {copy.eyebrow}
            </p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold leading-tight tracking-tight text-slate-900 md:text-4xl lg:text-[2.35rem]">
              {copy.titleBefore}{" "}
              <span className="text-orange-600">{copy.titleAccent}</span>
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600">{copy.intro}</p>

            <div
              className="mt-8 flex flex-wrap justify-center gap-2 rounded-2xl border border-slate-200/90 bg-white/90 p-2 shadow-sm backdrop-blur-sm"
              role="tablist"
              aria-label={copy.tablistAria}
            >
              {copy.tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  id={`about-tab-${tab.id}`}
                  aria-controls={`about-panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex min-h-[50px] flex-1 cursor-pointer rounded-xl px-4 py-2.5 text-center text-sm font-medium transition-all sm:flex-none sm:px-6 ${
                    activeTab === tab.id
                      ? "bg-slate-900 text-white shadow-md shadow-slate-900/15"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div
              role="tabpanel"
              id={`about-panel-${active.id}`}
              aria-labelledby={`about-tab-${active.id}`}
              className="mt-6 min-h-[160px] rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_0_rgba(15,23,42,0.04)] md:min-h-[150px]"
            >
              <div className="flex gap-4">
                <span
                  className="mt-1 hidden h-12 w-1 shrink-0 rounded-full bg-orange-500 sm:block"
                  aria-hidden
                />
                <p className="text-[0.95rem] leading-relaxed text-slate-600">{active.content}</p>
              </div>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {copy.features.map(({ id, text }) => {
                const Icon = FEATURE_ICONS[id] ?? HiTruck;
                return (
                  <div
                    key={id}
                    className="group flex gap-3 rounded-xl border border-slate-200/90 bg-white/95 p-4 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600 transition-colors group-hover:bg-orange-500/15">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <p className="text-sm font-medium leading-snug text-slate-800">{text}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6 xl:col-span-6">
            <div className="relative mx-auto max-w-xl lg:mx-0 lg:max-w-none">
              <div
                className="pointer-events-none absolute -inset-4 rounded-3xl bg-linear-to-br from-orange-100/40 via-transparent to-slate-200/40 blur-2xl"
                aria-hidden
              />
              <div className="relative  ">
                <AboutImageSlider />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
