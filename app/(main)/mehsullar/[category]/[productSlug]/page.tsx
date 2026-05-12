import { ProductsPageShell } from "@/app/components/products/ProductsPageShell";
import type { ProductsPageLang } from "@/lib/products-page-copy";

import { ProductDetailView } from "./ProductDetailView";

const LANGS: ProductsPageLang[] = ["az", "en", "ru"];

const PRODUCT_BY_ID_API_BASE_URL =
  process.env.NEXT_PUBLIC_PRODUCT_BY_ID_API_BASE_URL ??
  "https://azlubritech-project.runasp.net/api/products/getbyid";
const PRODUCT_SPECIFICATIONS_API_BASE_URL =
  process.env.NEXT_PUBLIC_PRODUCT_SPECIFICATIONS_API_BASE_URL ??
  "https://azlubritech-project.runasp.net/api/productspecifications/getallbyproductid";
const PRODUCT_RECOMMENDATIONS_API_BASE_URL =
  process.env.NEXT_PUBLIC_PRODUCT_RECOMMENDATIONS_API_BASE_URL ??
  "https://azlubritech-project.runasp.net/api/productrecommendations/getallbyproductid";
const BRANDS_API_URL =
  process.env.NEXT_PUBLIC_BRANDS_API_URL ??
  "https://azlubritech-project.runasp.net/api/brands/getall?isDeleted=false&activeOnly=false";

type ProductTranslationBlock = {
  name?: string | null;
  title?: string | null;
  shortDescription?: string | null;
  fullDescription?: string | null;
};

type ProductDetailApiResponse = {
  translations?: Partial<Record<ProductsPageLang, ProductTranslationBlock>>;
  slug?: string | null;
  brandId?: string | null;
  categoryId?: string | null;
  imageUrl?: string | null;
  technicalPdfUrl?: string | null;
};

type BrandCategoryItem = {
  id: string;
  slug?: string | null;
  translations?: Partial<Record<ProductsPageLang, { name?: string | null }>>;
};

type BrandWithCategories = {
  id: string;
  translations?: Partial<Record<ProductsPageLang, { name?: string | null }>>;
  categories?: BrandCategoryItem[];
};

type ProductSpecificationItem = {
  id: string;
  order?: number | null;
  translations?: Partial<
    Record<ProductsPageLang, { title?: string | null; value?: string | null }>
  >;
};

type ProductRecommendationItem = {
  value?: string | null;
  order?: number | null;
};

function buildLocalizedNameMap(
  translations: Partial<Record<ProductsPageLang, { name?: string | null }>> | undefined
): Partial<Record<ProductsPageLang, string>> {
  const out: Partial<Record<ProductsPageLang, string>> = {};
  if (!translations) return out;
  for (const code of LANGS) {
    const n = translations[code]?.name?.trim();
    if (n) out[code] = n;
  }
  return out;
}

type PageProps = {
  params: Promise<{ category: string; productSlug: string }>;
};

export default async function MehsullarProductPage({ params }: PageProps) {
  const { category: categorySlug, productSlug } = await params;
  let categories: { slug: string; label: string }[] = [];
  let activeCategory = { slug: categorySlug, label: categorySlug };
  let brandNames: Partial<Record<ProductsPageLang, string>> = {};
  let categoryLabels: Partial<Record<ProductsPageLang, string>> = {};
  let activeBrandId = "";
  let detailData: ProductDetailApiResponse | null = null;
  let specificationItems: Array<{
    id: string;
    order?: number | null;
    translations?: ProductSpecificationItem["translations"];
  }> = [];
  let recommendations: string[] = [];

  try {
    const response = await fetch(`${PRODUCT_BY_ID_API_BASE_URL}/${productSlug}`, {
      cache: "no-store",
    });
    if (response.ok) {
      detailData = (await response.json()) as ProductDetailApiResponse;
    }
  } catch {
    // If API fails, render fallback text in existing design.
  }

  try {
    const response = await fetch(BRANDS_API_URL, {
      cache: "no-store",
    });
    if (response.ok) {
      const payload = (await response.json()) as BrandWithCategories[];
      const brand = (Array.isArray(payload) ? payload : []).find((item) => item.id === detailData?.brandId);
      activeBrandId = brand?.id ?? "";
      brandNames = buildLocalizedNameMap(brand?.translations);

      const mappedCategories =
        brand?.categories
          ?.map((cat) => ({
            slug: cat.slug?.trim() || cat.id,
            label: cat.translations?.az?.name?.trim() || cat.translations?.en?.name?.trim() || cat.slug?.trim() || cat.id,
          }))
          .filter((cat) => cat.slug.length > 0) ?? [];

      categories = mappedCategories;

      const activeFromBrand =
        brand?.categories?.find((cat) => cat.id === detailData?.categoryId) ||
        brand?.categories?.find((cat) => cat.slug?.trim() === categorySlug);

      if (activeFromBrand) {
        categoryLabels = buildLocalizedNameMap(activeFromBrand.translations);
        activeCategory = {
          slug: activeFromBrand.slug?.trim() || activeFromBrand.id,
          label:
            activeFromBrand.translations?.az?.name?.trim() ||
            activeFromBrand.translations?.en?.name?.trim() ||
            categorySlug,
        };
      } else if (mappedCategories.length > 0) {
        activeCategory = mappedCategories[0];
      }
    }
  } catch {
    categories = [{ slug: categorySlug, label: categorySlug }];
  }

  if (categories.length === 0) {
    categories = [{ slug: categorySlug, label: categorySlug }];
  }

  try {
    const response = await fetch(
      `${PRODUCT_SPECIFICATIONS_API_BASE_URL}?productId=${productSlug}`,
      { cache: "no-store" }
    );
    if (response.ok) {
      const payload = (await response.json()) as ProductSpecificationItem[];
      specificationItems = (Array.isArray(payload) ? payload : [])
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((item) => ({
          id: item.id,
          order: item.order ?? 0,
          translations: item.translations,
        }));
    }
  } catch {
    // Keep static fallback chips when spec API fails.
  }

  try {
    const response = await fetch(
      `${PRODUCT_RECOMMENDATIONS_API_BASE_URL}?productId=${productSlug}`,
      { cache: "no-store" }
    );
    if (response.ok) {
      const payload = (await response.json()) as ProductRecommendationItem[];
      recommendations = (Array.isArray(payload) ? payload : [])
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((item) => item.value?.trim() || "")
        .filter(Boolean);
    }
  } catch {
    // Keep fallback recommendation chips when API fails.
  }

  const detailImageUrl =
    detailData?.imageUrl?.trim() ||
    "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800&q=80&auto=format&fit=crop";
  const technicalPdfUrl = detailData?.technicalPdfUrl?.trim() || "";

  return (
    <ProductsPageShell
      categories={categories}
      activeCategorySlug={activeCategory.slug}
      searchDefault=""
    >
      <ProductDetailView
        productSlug={productSlug}
        detailImageUrl={detailImageUrl}
        productTranslations={detailData?.translations ?? {}}
        brandNames={brandNames}
        categoryLabels={categoryLabels}
        categorySlugFallback={categorySlug}
        activeBrandId={activeBrandId}
        categoryIdForQuery={detailData?.categoryId ?? ""}
        technicalPdfUrl={technicalPdfUrl}
        specificationItems={specificationItems}
        recommendationChips={recommendations}
      />
    </ProductsPageShell>
  );
}
