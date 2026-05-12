import type { ProductsPageLang } from "@/lib/products-page-copy";

const ALL_LANGS: ProductsPageLang[] = ["az", "en", "ru"];

export function pickLocalizedString(
  lang: ProductsPageLang,
  values: Partial<Record<ProductsPageLang, string | undefined | null>>
): string {
  const order = [lang, ...ALL_LANGS.filter((l) => l !== lang)];
  const seen = new Set<ProductsPageLang>();
  for (const l of order) {
    if (seen.has(l)) continue;
    seen.add(l);
    const v = values[l]?.trim();
    if (v) return v;
  }
  return "";
}

type ProductTranslationBlock = {
  name?: string | null;
  title?: string | null;
  shortDescription?: string | null;
  fullDescription?: string | null;
};

export function pickProductMainTitle(
  lang: ProductsPageLang,
  translations: Partial<Record<ProductsPageLang, ProductTranslationBlock>> | undefined
): string {
  const order = [lang, ...ALL_LANGS.filter((l) => l !== lang)];
  const seen = new Set<ProductsPageLang>();
  for (const l of order) {
    if (seen.has(l)) continue;
    seen.add(l);
    const b = translations?.[l];
    const name = b?.name?.trim();
    if (name) return name;
    const title = b?.title?.trim();
    if (title) return title;
  }
  return "";
}

export function pickProductSubtitle(
  lang: ProductsPageLang,
  translations: Partial<Record<ProductsPageLang, ProductTranslationBlock>> | undefined,
  mainTitle: string
): string {
  const order = [lang, ...ALL_LANGS.filter((l) => l !== lang)];
  const seen = new Set<ProductsPageLang>();
  for (const l of order) {
    if (seen.has(l)) continue;
    seen.add(l);
    const t = translations?.[l]?.title?.trim();
    if (t) return t;
  }
  return mainTitle;
}

export function pickProductShortDescriptionHtml(
  lang: ProductsPageLang,
  translations: Partial<Record<ProductsPageLang, ProductTranslationBlock>> | undefined
): string {
  const order = [lang, ...ALL_LANGS.filter((l) => l !== lang)];
  const seen = new Set<ProductsPageLang>();
  for (const l of order) {
    if (seen.has(l)) continue;
    seen.add(l);
    const v = translations?.[l]?.shortDescription?.trim();
    if (v) return v;
  }
  return "";
}

export function pickProductFullDescription(
  lang: ProductsPageLang,
  translations: Partial<Record<ProductsPageLang, ProductTranslationBlock>> | undefined,
  shortHtml: string
): string {
  const order = [lang, ...ALL_LANGS.filter((l) => l !== lang)];
  const seen = new Set<ProductsPageLang>();
  for (const l of order) {
    if (seen.has(l)) continue;
    seen.add(l);
    const v = translations?.[l]?.fullDescription?.trim();
    if (v) return v;
  }
  return shortHtml;
}
