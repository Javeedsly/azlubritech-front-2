"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useMemo, useRef, useState } from "react";

import { useProductsPageLang } from "../../ProductsI18n";
import {
  catalogDownloadFilename,
  catalogFileDownloadHref,
  fetchCatalogPdfBlob,
  triggerBlobDownload,
} from "@/lib/catalogs";
import { extractListItemsFromHtml, stripHtml } from "@/lib/html-text";
import type { ProductsPageLang } from "@/lib/products-page-copy";
import { PRODUCTS_PAGE_COPY } from "@/lib/products-page-copy";
import {
  pickLocalizedString,
  pickProductFullDescription,
  pickProductMainTitle,
  pickProductShortDescriptionHtml,
  pickProductSubtitle,
} from "@/lib/product-detail-i18n";

type ProductTranslationBlock = {
  name?: string | null;
  title?: string | null;
  shortDescription?: string | null;
  fullDescription?: string | null;
};

type SpecItem = {
  id: string;
  order?: number | null;
  translations?: Partial<
    Record<ProductsPageLang, { title?: string | null; value?: string | null }>
  >;
};

export type ProductDetailViewProps = {
  productSlug: string;
  detailImageUrl: string;
  productTranslations: Partial<Record<ProductsPageLang, ProductTranslationBlock>>;
  brandNames: Partial<Record<ProductsPageLang, string>>;
  categoryLabels: Partial<Record<ProductsPageLang, string>>;
  categorySlugFallback: string;
  activeBrandId: string;
  categoryIdForQuery: string;
  technicalPdfUrl: string;
  specificationItems: SpecItem[];
  recommendationChips: string[];
};

export function ProductDetailView({
  productSlug,
  detailImageUrl,
  productTranslations,
  brandNames,
  categoryLabels,
  categorySlugFallback,
  activeBrandId,
  categoryIdForQuery,
  technicalPdfUrl,
  specificationItems,
  recommendationChips,
}: ProductDetailViewProps) {
  const lang = useProductsPageLang();
  const copy = PRODUCTS_PAGE_COPY[lang] ?? PRODUCTS_PAGE_COPY.az;
  const listHref = `/mehsullar?brandId=${activeBrandId}&categoryId=${categoryIdForQuery}`;

  const mainTitle = useMemo(() => {
    const c = PRODUCTS_PAGE_COPY[lang] ?? PRODUCTS_PAGE_COPY.az;
    const t = pickProductMainTitle(lang, productTranslations);
    return t || c.fallbackProduct;
  }, [lang, productTranslations]);

  const productSubtitle = useMemo(
    () => pickProductSubtitle(lang, productTranslations, mainTitle),
    [lang, productTranslations, mainTitle]
  );

  const shortHtml = useMemo(
    () => pickProductShortDescriptionHtml(lang, productTranslations),
    [lang, productTranslations]
  );

  const fullDescription = useMemo(
    () => pickProductFullDescription(lang, productTranslations, shortHtml),
    [lang, productTranslations, shortHtml]
  );

  const shortDescriptionItems = useMemo(() => extractListItemsFromHtml(shortHtml), [shortHtml]);
  const shortDescriptionPlain = useMemo(() => stripHtml(shortHtml), [shortHtml]);

  const activeBrandName = useMemo(() => {
    const c = PRODUCTS_PAGE_COPY[lang] ?? PRODUCTS_PAGE_COPY.az;
    return pickLocalizedString(lang, brandNames) || c.fallbackBrand;
  }, [lang, brandNames]);

  const activeCategoryLabel = useMemo(
    () => pickLocalizedString(lang, categoryLabels) || categorySlugFallback,
    [lang, categoryLabels, categorySlugFallback]
  );

  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfError, setPdfError] = useState(false);
  const pdfInFlight = useRef(false);

  const runPdfDownload = useCallback(async () => {
    if (!technicalPdfUrl.trim() || pdfInFlight.current) return;
    pdfInFlight.current = true;
    setPdfError(false);
    setPdfBusy(true);
    try {
      const url = catalogFileDownloadHref(technicalPdfUrl);
      const blob = await fetchCatalogPdfBlob(url);
      if (!blob) {
        setPdfError(true);
        return;
      }
      triggerBlobDownload(blob, catalogDownloadFilename(mainTitle || productSlug));
    } finally {
      pdfInFlight.current = false;
      setPdfBusy(false);
    }
  }, [technicalPdfUrl, mainTitle, productSlug]);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 text-slate-100 shadow-lg">
      <div className="relative overflow-hidden border-b border-slate-700/80 bg-linear-to-b from-slate-800 to-slate-900 px-6 pb-6 pt-8 md:px-10 md:pb-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(59,130,246,0.2),transparent)]" />
        <div className="relative grid items-center gap-6 md:grid-cols-2">
          <div className="mx-auto w-full max-w-md">
            <div className="relative aspect-square overflow-hidden rounded-xl border border-slate-700/70 bg-slate-800/60">
              <Image
                src={detailImageUrl}
                alt={mainTitle}
                fill
                priority
                className="object-contain p-6"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f97316]">
              <Link href={listHref} className="hover:text-orange-300">
                {activeBrandName}
              </Link>{" "}
              /{" "}
              <Link href={listHref} className="hover:text-orange-300">
                {activeCategoryLabel}
              </Link>
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white md:text-4xl">{mainTitle}</h2>
            <p className="mt-2 text-lg font-medium text-[#f97316]">{productSubtitle}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-8 px-6 py-7 md:grid-cols-2 md:px-10">
        <div>
          <h3 className="text-2xl font-semibold text-white">{copy.specifications}</h3>
          {specificationItems.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {specificationItems.map((item) => {
                const title = pickLocalizedString(lang, {
                  az: item.translations?.az?.title,
                  en: item.translations?.en?.title,
                  ru: item.translations?.ru?.title,
                });
                const value = pickLocalizedString(lang, {
                  az: item.translations?.az?.value,
                  en: item.translations?.en?.value,
                  ru: item.translations?.ru?.value,
                });
                const spec = [title, value].filter(Boolean).join(": ");
                if (!spec) return null;
                return (
                  <span
                    key={item.id}
                    className="rounded-md bg-slate-800 px-3 py-1 text-sm text-slate-200"
                  >
                    {spec}
                  </span>
                );
              })}
            </div>
          ) : null}

          <h3 className="mt-8 text-2xl font-semibold text-white">{copy.recommendationForUse}</h3>
          {recommendationChips.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {recommendationChips.map((item, index) => (
                <span
                  key={`rec-${index}-${item.slice(0, 40)}`}
                  className="rounded-md bg-slate-800 px-3 py-1 text-sm text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <ul className="space-y-2 text-sm leading-relaxed text-slate-200 md:text-base">
          {shortDescriptionItems.length > 0 ? (
            shortDescriptionItems.map((item, index) => (
              <li key={`desc-${index}-${item.slice(0, 32)}`} className="flex gap-2">
                <span className="pt-0.5 text-[#f97316]">•</span>
                <span>{item}</span>
              </li>
            ))
          ) : (
            <li className="flex gap-2">
              <span className="pt-0.5 text-[#f97316]">•</span>
              <span>{shortDescriptionPlain || copy.noShortDescription}</span>
            </li>
          )}
        </ul>
      </div>

      <div className="border-t border-[#f97316] px-6 pb-8 pt-6 md:px-10">
        <p className="text-base leading-relaxed text-slate-200 md:text-[1.05rem]">{fullDescription}</p>
        {technicalPdfUrl ? (
          <div className="mt-8">
            <button
              type="button"
              disabled={pdfBusy}
              onClick={runPdfDownload}
              aria-label={`${mainTitle}. ${copy.technicalPdfAriaSuffix}`}
              aria-busy={pdfBusy}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#f97316] px-5 py-2.5 text-sm font-medium text-[#f97316] transition hover:bg-[#f97316]/10 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {copy.downloadPdf}
            </button>
            {pdfError ? (
              <p className="mt-2 text-sm text-red-400" role="alert">
                {copy.pdfDownloadFailed}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
