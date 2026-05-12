"use client";

import { useEffect, useState } from "react";

import {
  PRODUCTS_PAGE_COPY,
  type ProductsPageLang,
} from "@/lib/products-page-copy";

const APP_LANG_KEY = "app-language";

export function useProductsPageLang(): ProductsPageLang {
  const [lang, setLang] = useState<ProductsPageLang>(() => {
    if (typeof window === "undefined") return "az";
    const saved = window.localStorage.getItem(APP_LANG_KEY) as ProductsPageLang | null;
    return saved === "az" || saved === "en" || saved === "ru" ? saved : "az";
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const on = (event: Event) => {
      const next = (event as CustomEvent<ProductsPageLang>).detail;
      if (next === "az" || next === "en" || next === "ru") setLang(next);
    };
    window.addEventListener("app-language-change", on);
    return () => window.removeEventListener("app-language-change", on);
  }, []);

  return lang;
}

export function ProductsCategoryEmptyMessage() {
  const lang = useProductsPageLang();
  const copy = PRODUCTS_PAGE_COPY[lang] ?? PRODUCTS_PAGE_COPY.az;
  return (
    <p className="py-12 text-center text-slate-500">{copy.categoryEmptySearch}</p>
  );
}

export function ProductsBrandCategoriesHeading() {
  const lang = useProductsPageLang();
  const copy = PRODUCTS_PAGE_COPY[lang] ?? PRODUCTS_PAGE_COPY.az;
  return (
    <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
      {copy.brandCategoriesHeading}
    </h2>
  );
}
