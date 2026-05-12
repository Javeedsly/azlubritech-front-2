import type { BrandGalleryItem } from "@/app/(main)/brendler/item1/brand-gallery-data";


export type BrandGalleryLang = "az" | "en" | "ru";

export const BRAND_IMAGES_BY_BRAND_API_URL =
  process.env.NEXT_PUBLIC_BRAND_IMAGES_BY_BRAND_API_URL ??
  "https://azlubritech-project.runasp.net/api/brandimages/getallbybrandid";

type TranslationBlock = {
  title?: string | null;
  altText?: string | null;
};

type BrandImageApiItem = {
  id?: string;
  imageUrl?: string | null;
  thumbnailUrl?: string | null;
  order?: number | null;
  isActive?: boolean | null;
  isDeleted?: boolean | null;
  translations?: Partial<Record<BrandGalleryLang, TranslationBlock>>;
};

const LANG_FALLBACK: BrandGalleryLang[] = ["az", "en", "ru"];

function pickString(
  translations: BrandImageApiItem["translations"],
  lang: BrandGalleryLang,
  key: keyof TranslationBlock
): string {
  const order = [lang, ...LANG_FALLBACK.filter((l) => l !== lang)];
  const seen = new Set<BrandGalleryLang>();
  for (const code of order) {
    if (seen.has(code)) continue;
    seen.add(code);
    const raw = translations?.[code]?.[key];
    const s = typeof raw === "string" ? raw.trim() : "";
    if (s) return s;
  }
  return "";
}

/** GET …/getallbybrandid?brandId=&isDeleted=false cavabından qalereya kartları */
export function parseBrandGalleryItemsFromApi(
  payload: unknown,
  lang: BrandGalleryLang
): BrandGalleryItem[] {
  if (!Array.isArray(payload)) return [];

  const rows = (payload as BrandImageApiItem[])
    .filter((item) => item && typeof item === "object")
    .filter((item) => item.isDeleted !== true)
    .filter((item) => item.isActive !== false);

  return rows
    .filter((item) => typeof item.imageUrl === "string" && item.imageUrl.trim().length > 0)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .map((item) => {
      const imageSrc = item.imageUrl!.trim();
      const label = pickString(item.translations, lang, "title") || "—";
      const altFromTranslation = pickString(item.translations, lang, "altText");
      const imageAlt = altFromTranslation || label;

      return {
        id: typeof item.id === "string" && item.id ? item.id : imageSrc,
        imageSrc,
        imageAlt,
        label,
        /** API ayrıca link vermirsə tam şəkil URL-i yeni tabda açılır */
        href: imageSrc,
      };
    });
}

export function buildBrandImagesByBrandUrl(brandId: string): string {
  const base = BRAND_IMAGES_BY_BRAND_API_URL.replace(/\/$/, "");
  const qs = new URLSearchParams({
    brandId,
    isDeleted: "false",
  });
  return `${base}?${qs.toString()}`;
}
