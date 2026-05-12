const MONTHS_AZ = [
  "yanvar",
  "fevral",
  "mart",
  "aprel",
  "may",
  "iyun",
  "iyul",
  "avqust",
  "sentyabr",
  "oktyabr",
  "noyabr",
  "dekabr",
] as const;

const MONTHS_EN = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

/** Tarixdə ay adı cinsdə (məs. «15 мая») */
const MONTHS_RU_GEN = [
  "января",
  "февраля",
  "марта",
  "апреля",
  "мая",
  "июня",
  "июля",
  "августа",
  "сентября",
  "октября",
  "ноября",
  "декабря",
] as const;

export type PublishedDateLang = "az" | "en" | "ru";

function parseYmd(isoDate: string): { y: number; m: number; d: number } | null {
  const dayPart = isoDate.includes("T") ? isoDate.split("T")[0] : isoDate;
  const seg = dayPart.split("-").map((p) => Number.parseInt(p, 10));
  if (seg.length !== 3 || seg.some((n) => Number.isNaN(n))) return null;
  const [y, m, d] = seg;
  if (m < 1 || m > 12 || d < 1 || d > 31) return null;
  return { y, m, d };
}

function parseYmdFromAny(isoDate: string): { y: number; m: number; d: number } | null {
  const fromPrefix = parseYmd(isoDate);
  if (fromPrefix) return fromPrefix;
  const t = Date.parse(isoDate);
  if (Number.isNaN(t)) return null;
  const d = new Date(t);
  return {
    y: d.getUTCFullYear(),
    m: d.getUTCMonth() + 1,
    d: d.getUTCDate(),
  };
}

/**
 * `publishedAt` üçün: `YYYY-MM-DD` və ya `YYYY-MM-DDTHH:mm:ss` başlanğıcı.
 * - az: "15 may 2026"
 * - en: "15 May 2026"
 * - ru: "15 мая 2026 г."
 */
export function formatPublishedDate(isoDate: string, lang: PublishedDateLang): string {
  const parsed = parseYmdFromAny(isoDate);
  if (!parsed) return isoDate;
  const { y, m, d } = parsed;
  const idx = m - 1;
  if (lang === "en") {
    return `${d} ${MONTHS_EN[idx]} ${y}`;
  }
  if (lang === "ru") {
    return `${d} ${MONTHS_RU_GEN[idx]} ${y} г.`;
  }
  return `${d} ${MONTHS_AZ[idx]} ${y}`;
}

/**
 * `publishedAt` üçün: `YYYY-MM-DD` (və ya `YYYY-MM-DDTHH:mm:ss` başlanğıcı).
 * Yerli təqvim günü; Azərbaycan dilində: "15 oktyabr 2025".
 */
export function formatPublishedDateAz(isoDate: string): string {
  return formatPublishedDate(isoDate, "az");
}
