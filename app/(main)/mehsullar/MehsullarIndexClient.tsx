"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import {
  PAGE_COVER_PRODUCTS_API_URL,
  PAGE_COVER_SECTION_CLASS,
  parsePageCover,
  shouldShowPageCover,
} from "@/lib/page-covers";
import {
  buildProductsPaginationUrl,
  parseProductsPaginationResponse,
  type ProductsPaginationMeta,
} from "@/lib/products-pagination";
import { PRODUCTS_PAGE_COPY } from "@/lib/products-page-copy";

type LanguageCode = "az" | "en" | "ru";

type BrandCategory = {
  id: string;
  slug?: string | null;
  translations?: Partial<
    Record<
      LanguageCode,
      {
        name?: string | null;
      }
    >
  >;
};

type BrandItem = {
  id: string;
  translations?: Partial<
    Record<
      LanguageCode,
      {
        name?: string | null;
      }
    >
  >;
  categories?: BrandCategory[];
};

type ProductItem = {
  id: string;
  slug?: string | null;
  imageUrl?: string | null;
  translations?: Partial<
    Record<
      LanguageCode,
      {
        name?: string | null;
        title?: string | null;
        shortDescription?: string | null;
        fullDescription?: string | null;
      }
    >
  >;
};

const APP_LANG_KEY = "app-language";
const SEARCH_ROUTE_SEGMENT = "axtaris";

const BRANDS_API_URL =
  process.env.NEXT_PUBLIC_BRANDS_API_URL ??
  "https://azlubritech-project.runasp.net/api/brands/getall?isDeleted=false&activeOnly=false";
const PRODUCTS_API_BASE_URL =
  process.env.NEXT_PUBLIC_PRODUCTS_API_BASE_URL ??
  "https://azlubritech-project.runasp.net/api/products/getall?isDeleted=false&activeOnly=false";
const PRODUCT_IMAGE_FALLBACK =
  "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&q=80&auto=format&fit=crop";

const MEHSULLAR_HERO_FALLBACK_SRC =
  "https://images.unsplash.com/photo-1487754180451-c456f7a85b94?w=1920&q=80";

function buildMehsullarBrowseUrl(brandId: string, categoryId: string) {
  const qs = new URLSearchParams();
  if (brandId) qs.set("brandId", brandId);
  if (categoryId) qs.set("categoryId", categoryId);
  const suffix = qs.toString();
  return suffix ? `/mehsullar?${suffix}` : "/mehsullar";
}

function buildMehsullarSearchUrl(
  search: string,
  page: number,
  opts?: { brandId?: string; categoryId?: string }
) {
  const qs = new URLSearchParams();
  qs.set("search", search.trim());
  if (page > 1) qs.set("page", String(page));
  const b = opts?.brandId?.trim();
  const c = opts?.categoryId?.trim();
  if (b) qs.set("brandId", b);
  if (c) qs.set("categoryId", c);
  return `/mehsullar?${qs.toString()}`;
}

export default function MehsullarIndexClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlSearch = searchParams.get("search")?.trim() ?? "";
  const requestedBrandId = searchParams.get("brandId") ?? "";
  const requestedCategoryId = searchParams.get("categoryId") ?? "";
  const searchPage = useMemo(() => {
    const raw = searchParams.get("page");
    const n = parseInt(raw ?? "1", 10);
    return Number.isFinite(n) && n >= 1 ? n : 1;
  }, [searchParams]);

  const [language, setLanguage] = useState<LanguageCode>("az");
  const [brands, setBrands] = useState<BrandItem[]>([]);
  const [activeBrandId, setActiveBrandId] = useState("");
  const [activeCategoryId, setActiveCategoryId] = useState("");
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [searchPaginationMeta, setSearchPaginationMeta] = useState<ProductsPaginationMeta>({
    currentPage: 1,
    totalPage: 1,
    hasNext: false,
    hasPrevious: false,
    totalCount: 0,
    take: 10,
  });
  const [loading, setLoading] = useState(true);
  const [productsLoading, setProductsLoading] = useState(false);
  const [heroImageUrl, setHeroImageUrl] = useState<string | null>(null);
  const [heroCoverEnabled, setHeroCoverEnabled] = useState(true);
  const [heroCoverReady, setHeroCoverReady] = useState(false);

  const activeBrand = useMemo(
    () => brands.find((brand) => brand.id === activeBrandId) ?? brands[0],
    [activeBrandId, brands]
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const savedLang = window.localStorage.getItem(APP_LANG_KEY) as LanguageCode | null;
    if (savedLang === "az" || savedLang === "en" || savedLang === "ru") {
      setLanguage(savedLang);
    }

    const onLanguageChange = (event: Event) => {
      const nextLang = (event as CustomEvent<LanguageCode>).detail;
      if (nextLang === "az" || nextLang === "en" || nextLang === "ru") {
        setLanguage(nextLang);
      }
    };

    window.addEventListener("app-language-change", onLanguageChange);
    return () => window.removeEventListener("app-language-change", onLanguageChange);
  }, []);

  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();

    (async () => {
      try {
        const response = await fetch(PAGE_COVER_PRODUCTS_API_URL, {
          headers: {
            "Accept-Language": language,
          },
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) {
          if (mounted) {
            setHeroImageUrl(null);
            setHeroCoverEnabled(false);
            setHeroCoverReady(true);
          }
          return;
        }
        const json = (await response.json()) as unknown;
        const parsed = parsePageCover(json);
        if (mounted) {
          setHeroImageUrl(parsed.imageUrl);
          setHeroCoverEnabled(parsed.coverEnabled);
          setHeroCoverReady(true);
        }
      } catch {
        if (mounted) {
          setHeroImageUrl(null);
          setHeroCoverEnabled(false);
          setHeroCoverReady(true);
        }
      }
    })();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [language]);

  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();

    const fetchBrands = async () => {
      try {
        setLoading(true);
        const response = await fetch(BRANDS_API_URL, {
          headers: {
            "Accept-Language": language,
          },
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) return;

        const payload = (await response.json()) as BrandItem[];
        if (!mounted) return;

        const normalized = Array.isArray(payload) ? payload : [];
        setBrands(normalized);

        const firstBrand = normalized[0];
        const initialBrand =
          normalized.find((brand) => brand.id === requestedBrandId) ?? firstBrand;
        const initialCategory =
          initialBrand?.categories?.find((cat) => cat.id === requestedCategoryId) ??
          initialBrand?.categories?.[0];

        setActiveBrandId(initialBrand?.id ?? "");
        setActiveCategoryId(initialCategory?.id ?? "");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchBrands();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [language, requestedBrandId, requestedCategoryId]);

  const brandCategories = activeBrand?.categories ?? [];

  const activeCategory = useMemo(
    () => brandCategories.find((category) => category.id === activeCategoryId) ?? brandCategories[0],
    [activeCategoryId, brandCategories]
  );

  const copy = PRODUCTS_PAGE_COPY[language] ?? PRODUCTS_PAGE_COPY.az;

  const getBrandName = (brand?: BrandItem) =>
    brand?.translations?.[language]?.name?.trim() ||
    brand?.translations?.az?.name?.trim() ||
    brand?.translations?.en?.name?.trim() ||
    brand?.translations?.ru?.name?.trim() ||
    copy.fallbackBrand;

  const getCategoryName = (category?: BrandCategory) =>
    category?.translations?.[language]?.name?.trim() ||
    category?.translations?.az?.name?.trim() ||
    category?.translations?.en?.name?.trim() ||
    category?.translations?.ru?.name?.trim() ||
    copy.fallbackCategory;

  const getProductTitle = (product: ProductItem) =>
    product.translations?.[language]?.name?.trim() ||
    product.translations?.[language]?.title?.trim() ||
    product.translations?.az?.name?.trim() ||
    product.translations?.az?.title?.trim() ||
    product.translations?.en?.name?.trim() ||
    product.translations?.en?.title?.trim() ||
    product.translations?.ru?.name?.trim() ||
    product.translations?.ru?.title?.trim() ||
    copy.fallbackProduct;

  const getProductName = (product: ProductItem) =>
    product.translations?.[language]?.name?.trim() ||
    product.translations?.az?.name?.trim() ||
    product.translations?.en?.name?.trim() ||
    product.translations?.ru?.name?.trim() ||
    product.translations?.[language]?.title?.trim() ||
    product.translations?.az?.title?.trim() ||
    product.translations?.en?.title?.trim() ||
    product.translations?.ru?.title?.trim() ||
    copy.fallbackProduct;

  const getProductDescription = (product: ProductItem) =>
    product.translations?.[language]?.fullDescription?.trim() ||
    product.translations?.az?.fullDescription?.trim() ||
    product.translations?.[language]?.shortDescription?.trim() ||
    product.translations?.az?.shortDescription?.trim() ||
    "";

  const handleBrandClick = (brandId: string) => {
    const nextBrand = brands.find((brand) => brand.id === brandId);
    const nextCategories = nextBrand?.categories ?? [];
    const nextCategoryId = nextCategories[0]?.id ?? "";
    setActiveBrandId(brandId);
    setActiveCategoryId(nextCategoryId);
    /** Drop `search` from URL so breadcrumb and listing match brend/kateqoriya rejimi */
    router.replace(buildMehsullarBrowseUrl(brandId, nextCategoryId));
  };

  const handleCategoryClick = (categoryId: string) => {
    if (!activeBrand?.id) return;
    setActiveCategoryId(categoryId);
    router.replace(buildMehsullarBrowseUrl(activeBrand.id, categoryId));
  };

  /** Axtarış: yalnız URL + dil — brendlər yüklənəndə `activeBrand` dəyişməsi sorğunu abort etməsin */
  useEffect(() => {
    const q = urlSearch.trim();
    if (!q) return;

    let mounted = true;
    const controller = new AbortController();

    (async () => {
      try {
        setProductsLoading(true);
        const url = buildProductsPaginationUrl({
          search: q,
          take: 10,
          page: searchPage,
          isDeleted: false,
          activeOnly: false,
          brandId: requestedBrandId.trim() || undefined,
          categoryId: requestedCategoryId.trim() || undefined,
        });
        const response = await fetch(url, {
          headers: {
            "Accept-Language": language,
          },
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) {
          if (mounted) {
            setProducts([]);
            setSearchPaginationMeta({
              currentPage: 1,
              totalPage: 1,
              hasNext: false,
              hasPrevious: false,
              totalCount: 0,
              take: 10,
            });
          }
          return;
        }
        const raw = await response.json();
        const { items: list, meta } = parseProductsPaginationResponse(raw);
        if (!mounted) return;
        setProducts(Array.isArray(list) ? (list as ProductItem[]) : []);
        setSearchPaginationMeta(meta);
      } catch {
        if (mounted) {
          setProducts([]);
          setSearchPaginationMeta({
            currentPage: 1,
            totalPage: 1,
            hasNext: false,
            hasPrevious: false,
            totalCount: 0,
            take: 10,
          });
        }
      } finally {
        if (mounted) setProductsLoading(false);
      }
    })();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [urlSearch, searchPage, language, requestedBrandId, requestedCategoryId]);

  /** Kateqoriya üzrə siyahı — axtarış parametri olanda işləmir */
  useEffect(() => {
    if (urlSearch.trim()) return;

    let mounted = true;
    const controller = new AbortController();

    (async () => {
      if (!activeBrand?.id || !activeCategory?.id) {
        if (mounted) {
          setProducts([]);
          setProductsLoading(false);
        }
        return;
      }

      try {
        setProductsLoading(true);
        const url = `${PRODUCTS_API_BASE_URL}&brandId=${activeBrand.id}&categoryId=${activeCategory.id}`;
        const response = await fetch(url, {
          headers: {
            "Accept-Language": language,
          },
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok || !mounted) return;
        const payload = (await response.json()) as ProductItem[];
        if (!mounted) return;
        setProducts(Array.isArray(payload) ? payload : []);
      } catch {
        /* abort / şəbəkə */
      } finally {
        if (mounted) setProductsLoading(false);
      }
    })();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [urlSearch, activeBrand?.id, activeCategory?.id, language]);

  const productDetailHref = (product: ProductItem) =>
    urlSearch
      ? `/mehsullar/${SEARCH_ROUTE_SEGMENT}/${product.id}`
      : `/mehsullar/${activeCategory?.slug?.trim() || "category"}/${product.id}`;

  const productGrid = (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <Link
          key={product.id}
          href={productDetailHref(product)}
          className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md"
        >
          <div className="relative aspect-4/3 overflow-hidden bg-slate-50 p-3">
            <Image
              src={
                product.imageUrl?.startsWith("http") ? product.imageUrl : PRODUCT_IMAGE_FALLBACK
              }
              alt={getProductTitle(product)}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
          <div className="space-y-2 p-4">
            <h3 className="text-base font-semibold leading-snug text-slate-900">
              {getProductName(product)}
            </h3>
            <p className="line-clamp-2 text-sm text-slate-600">{getProductDescription(product)}</p>
          </div>
        </Link>
      ))}
    </div>
  );

  const searchPaginationSummaryText = copy.searchPaginationSummary
    .replace("{current}", String(searchPaginationMeta.currentPage))
    .replace("{total}", String(searchPaginationMeta.totalPage))
    .replace("{count}", String(searchPaginationMeta.totalCount));

  const canGoSearchPrev =
    searchPaginationMeta.hasPrevious || searchPaginationMeta.currentPage > 1;
  const canGoSearchNext =
    searchPaginationMeta.hasNext || searchPaginationMeta.currentPage < searchPaginationMeta.totalPage;

  const showSearchPagination =
    Boolean(urlSearch.trim()) &&
    !productsLoading &&
    (searchPaginationMeta.totalPage > 1 ||
      searchPaginationMeta.hasNext ||
      searchPaginationMeta.hasPrevious);

  const goSearchPage = (page: number) => {
    const q = urlSearch.trim();
    if (!q || page < 1) return;
    router.replace(
      buildMehsullarSearchUrl(q, page, {
        brandId: requestedBrandId.trim() || undefined,
        categoryId: requestedCategoryId.trim() || undefined,
      })
    );
  };

  const showApiHeroCover =
    heroCoverReady && shouldShowPageCover(heroImageUrl, heroCoverEnabled);
  const heroSrc = showApiHeroCover ? heroImageUrl! : MEHSULLAR_HERO_FALLBACK_SRC;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className={PAGE_COVER_SECTION_CLASS}>
        <Image
          src={heroSrc}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/80">
            {copy.heroEyebrow}
          </p>
          <h1 className="mt-2 text-center text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
            {copy.heroTitle}
          </h1>
        </div>
      </section>

      <section className="relative mx-auto -mt-10 max-w-8xl px-4 pb-12 md:px-6 md:pb-16">
        <div className="rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-900/5">
          <div className="grid gap-0 lg:grid-cols-[260px_300px_1fr]">
            <aside className="border-b border-slate-200 bg-slate-100/70 p-4 lg:border-b-0 lg:border-r">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                {copy.sidebarBrands}
              </p>
              <div className="space-y-2">
                {brands.map((brand) => {
                  const active = brand.id === activeBrand?.id;
                  return (
                    <button
                      key={brand.id}
                      type="button"
                      onClick={() => handleBrandClick(brand.id)}
                      className={`w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                        active
                          ? "bg-slate-900 text-white"
                          : "bg-white text-slate-700 hover:bg-slate-50 hover:text-orange-700"
                      }`}
                    >
                      {getBrandName(brand)}
                    </button>
                  );
                })}
              </div>
            </aside>

            <aside className="border-b border-slate-200 p-4 lg:border-b-0 lg:border-r">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                {copy.sidebarCategories}
              </p>
              <div className="space-y-2">
                {brandCategories.map((category) => {
                  const active = category.id === activeCategory?.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => handleCategoryClick(category.id)}
                      className={`w-full rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                        active
                          ? "bg-orange-50 text-orange-700"
                          : "text-slate-700 hover:bg-slate-50 hover:text-orange-700"
                      }`}
                    >
                      {getCategoryName(category)}
                    </button>
                  );
                })}
              </div>
            </aside>

            <div className="p-4 md:p-6">
              <nav aria-label={copy.breadcrumbNavAria} className="mb-4">
                <ol className="flex flex-wrap items-center gap-2 text-xs font-medium md:text-sm">
                  <li className="text-slate-500">{copy.breadcrumbRoot}</li>
                  {urlSearch ? (
                    <>
                      <li className="text-slate-300" aria-hidden>
                        /
                      </li>
                      <li className="text-slate-700">{copy.searchBreadcrumb}</li>
                      <li className="text-slate-300" aria-hidden>
                        /
                      </li>
                      <li className="text-orange-700 break-all">&quot;{urlSearch}&quot;</li>
                    </>
                  ) : (
                    <>
                      <li className="text-slate-300" aria-hidden>
                        /
                      </li>
                      <li className="text-slate-700">{getBrandName(activeBrand)}</li>
                      <li className="text-slate-300" aria-hidden>
                        /
                      </li>
                      <li className="text-orange-700">{getCategoryName(activeCategory)}</li>
                    </>
                  )}
                </ol>
              </nav>

              {loading ? (
                <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-10 text-center text-sm text-slate-500">
                  {copy.loadingBrands}
                </p>
              ) : urlSearch ? (
                productsLoading ? (
                  <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-10 text-center text-sm text-slate-500">
                    {copy.loadingProducts}
                  </p>
                ) : products.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-10 text-center text-sm text-slate-500">
                    {copy.noSearchResults}
                  </p>
                ) : (
                  <>
                    {productGrid}
                    {showSearchPagination ? (
                      <nav
                        aria-label={copy.searchPaginationNavAria}
                        className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row"
                      >
                        <p className="text-sm text-slate-600">{searchPaginationSummaryText}</p>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={!canGoSearchPrev}
                            onClick={() =>
                              goSearchPage(Math.max(1, searchPaginationMeta.currentPage - 1))
                            }
                            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition hover:border-orange-300 hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            {copy.searchPaginationPrev}
                          </button>
                          <button
                            type="button"
                            disabled={!canGoSearchNext}
                            onClick={() =>
                              goSearchPage(
                                Math.min(
                                  searchPaginationMeta.totalPage,
                                  searchPaginationMeta.currentPage + 1
                                )
                              )
                            }
                            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition hover:border-orange-300 hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            {copy.searchPaginationNext}
                          </button>
                        </div>
                      </nav>
                    ) : null}
                  </>
                )
              ) : !activeBrand ? (
                <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-10 text-center text-sm text-slate-500">
                  {copy.brandNotFound}
                </p>
              ) : !activeCategory ? (
                <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-10 text-center text-sm text-slate-500">
                  {copy.noCategoriesForBrand}
                </p>
              ) : productsLoading ? (
                <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-10 text-center text-sm text-slate-500">
                  {copy.loadingProducts}
                </p>
              ) : products.length === 0 ? (
                <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-10 text-center text-sm text-slate-500">
                  {copy.noProductsInCategory}
                </p>
              ) : (
                productGrid
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
