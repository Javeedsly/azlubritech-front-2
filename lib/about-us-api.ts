import type { AboutPageLang } from "@/lib/about-page-copy";

export const ABOUT_US_GET_API_URL =
  process.env.NEXT_PUBLIC_ABOUT_US_GET_API_URL ??
  "https://azlubritech-project.runasp.net/api/about-us/get";

export type AboutUsTranslationBlock = {
  title?: string;
  description?: string;
  history?: string;
  mission?: string;
  vision?: string;
};

export type AboutTimelineTranslation = {
  title?: string;
  subtitle?: string;
  description?: string;
};

export type AboutTimelineApiItem = {
  id?: string;
  year?: number;
  order?: number;
  translations?: Partial<Record<AboutPageLang, AboutTimelineTranslation>>;
};

export type AboutUsApiResponse = {
  id?: string;
  translations?: Partial<Record<AboutPageLang, AboutUsTranslationBlock>>;
  imageUrl?: string | null;
  sliders?: unknown;
  timelines?: AboutTimelineApiItem[];
};

export type NormalizedTimelineItem = {
  id: string;
  step: number;
  pinColor: string;
  year: string;
  shortTitle: string;
  title: string;
  descriptionHtml: string;
};

const LANG_FALLBACK: AboutPageLang[] = ["az", "en", "ru"];

export function pickAboutHtmlField(
  data: AboutUsApiResponse | null,
  lang: AboutPageLang,
  key: keyof AboutUsTranslationBlock
): string {
  const t = data?.translations;
  const order = [lang, ...LANG_FALLBACK.filter((l) => l !== lang)];
  const seen = new Set<AboutPageLang>();
  for (const code of order) {
    if (seen.has(code)) continue;
    seen.add(code);
    const raw = t?.[code]?.[key];
    const s = typeof raw === "string" ? raw.trim() : "";
    if (s) return s;
  }
  return "";
}

export function pickAboutDescriptionHtml(
  data: AboutUsApiResponse | null,
  lang: AboutPageLang
): string {
  return pickAboutHtmlField(data, lang, "description");
}

const TIMELINE_PIN_PALETTE = [
  "bg-pink-500",
  "bg-teal-500",
  "bg-violet-500",
  "bg-amber-500",
  "bg-sky-500",
  "bg-emerald-500",
  "bg-rose-500",
  "bg-indigo-500",
] as const;

function isTimelineApiItem(v: unknown): v is AboutTimelineApiItem {
  if (v === null || typeof v !== "object") return false;
  const o = v as Record<string, unknown>;
  return "translations" in o || "year" in o || "order" in o;
}

function pickTimelineString(
  item: AboutTimelineApiItem,
  lang: AboutPageLang,
  key: keyof AboutTimelineTranslation
): string {
  const order = [lang, ...LANG_FALLBACK.filter((l) => l !== lang)];
  const seen = new Set<AboutPageLang>();
  for (const code of order) {
    if (seen.has(code)) continue;
    seen.add(code);
    const raw = item.translations?.[code]?.[key];
    const s = typeof raw === "string" ? raw.trim() : "";
    if (s) return s;
  }
  return "";
}

/** Sort by `order`, then by array index. Map API timelines to slider cards for the active language. */
export function normalizeAboutTimelines(
  data: AboutUsApiResponse | null,
  lang: AboutPageLang
): NormalizedTimelineItem[] {
  const raw = data?.timelines;
  if (!Array.isArray(raw)) return [];

  const entries = raw
    .map((v, idx) => ({ item: v, idx }))
    .filter((x): x is { item: AboutTimelineApiItem; idx: number } => isTimelineApiItem(x.item));

  entries.sort((a, b) => {
    const oa = typeof a.item.order === "number" ? a.item.order : a.idx;
    const ob = typeof b.item.order === "number" ? b.item.order : b.idx;
    if (oa !== ob) return oa - ob;
    return a.idx - b.idx;
  });

  return entries.map(({ item }, displayIdx) => {
    const subtitle = pickTimelineString(item, lang, "subtitle");
    const title = pickTimelineString(item, lang, "title");
    const descriptionHtml = pickTimelineString(item, lang, "description");
    const yearRaw = item.year;
    const year =
      typeof yearRaw === "number" && Number.isFinite(yearRaw) ? String(yearRaw) : "—";

    const id = typeof item.id === "string" && item.id ? item.id : `timeline-${displayIdx}`;

    return {
      id,
      step: displayIdx + 1,
      pinColor: TIMELINE_PIN_PALETTE[displayIdx % TIMELINE_PIN_PALETTE.length],
      year,
      shortTitle: subtitle || title || year,
      title: title || subtitle || "",
      descriptionHtml,
    };
  });
}
