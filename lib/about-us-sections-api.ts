import type { AboutPageLang } from "@/lib/about-page-copy";

export const ABOUT_US_SECTIONS_GETALL_URL =
  process.env.NEXT_PUBLIC_ABOUT_US_SECTIONS_GETALL_URL ??
  "https://azlubritech-project.runasp.net/api/about-us-sections/getall?isDeleted=false";

export type AboutUsSectionTranslationRow = {
  language?: string | null;
  title?: string | null;
  description?: string | null;
};

export type AboutUsSectionApiItem = {
  id?: string;
  imageUrl?: string | null;
  order?: number | null;
  translations?: AboutUsSectionTranslationRow[] | null;
  items?: unknown[] | null;
};

const LANG_FALLBACK: AboutPageLang[] = ["az", "en", "ru"];

function normalizeLang(code: string | null | undefined): string {
  return (code ?? "").trim().toLowerCase();
}

function pickFromRows(
  rows: AboutUsSectionTranslationRow[] | null | undefined,
  lang: AboutPageLang,
  field: "title" | "description"
): string {
  const list = Array.isArray(rows) ? rows : [];
  const order = [lang, ...LANG_FALLBACK.filter((l) => l !== lang)];
  const seen = new Set<AboutPageLang>();
  for (const code of order) {
    if (seen.has(code)) continue;
    seen.add(code);
    const row = list.find((r) => normalizeLang(r.language) === code);
    const raw = row?.[field];
    const s = typeof raw === "string" ? raw.trim() : "";
    if (s) return s;
  }
  return "";
}

export function pickAboutUsSectionContent(
  section: AboutUsSectionApiItem,
  lang: AboutPageLang
): { title: string; descriptionHtml: string } {
  return {
    title: pickFromRows(section.translations ?? undefined, lang, "title"),
    descriptionHtml: pickFromRows(section.translations ?? undefined, lang, "description"),
  };
}

export type AboutUsSectionViewModel = {
  id: string;
  imageUrl: string | null;
  order: number;
  title: string;
  descriptionHtml: string;
};

/** API cavabından sıralanmış bölmələr (şəkil + tərcümə məzmunu) */
export function parseAboutUsSectionsForUi(
  payload: unknown,
  lang: AboutPageLang
): AboutUsSectionViewModel[] {
  if (!Array.isArray(payload)) return [];

  const raw = payload as AboutUsSectionApiItem[];

  return raw
    .filter((item) => item && typeof item === "object")
    .map((item, idx) => {
      const id = typeof item.id === "string" && item.id ? item.id : `about-section-${idx}`;
      const imageUrl =
        typeof item.imageUrl === "string" && item.imageUrl.trim() ? item.imageUrl.trim() : null;
      const order = typeof item.order === "number" ? item.order : idx;
      const content = pickAboutUsSectionContent(item, lang);
      return {
        id,
        imageUrl,
        order,
        title: content.title,
        descriptionHtml: content.descriptionHtml,
      };
    })
    .sort((a, b) => a.order - b.order);
}

