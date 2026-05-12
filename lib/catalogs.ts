export type CatalogLanguageCode = "az" | "en" | "ru";

export const CATALOGS_API_URL =
  process.env.NEXT_PUBLIC_CATALOGS_API_URL ??
  "https://azlubritech-project.runasp.net/api/catalogs/getall?isDeleted=false";

/** Kataloq PDF üçün server tərəfdən yükləmə/baxış endpoint-i; `url` — orijinal fayl ünvanı. */
export const ISO_CERTIFICATE_DOWNLOAD_URL =
  process.env.NEXT_PUBLIC_ISO_CERTIFICATE_DOWNLOAD_URL ??
  "https://azlubritech-project.runasp.net/api/isocertificate/download";

export function catalogFileDownloadHref(fileUrl: string): string {
  const base = ISO_CERTIFICATE_DOWNLOAD_URL.replace(/\/$/, "");
  return `${base}?url=${encodeURIComponent(fileUrl.trim())}`;
}

/**
 * Download API-yə GET sorğusu, cavabı blob kimi saxlayır — yeni tab/səhifə yox.
 * CORS icazə vermirsə uğursuz ola bilər.
 */
export async function fetchCatalogPdfBlob(downloadApiUrl: string): Promise<Blob | null> {
  try {
    const res = await fetch(downloadApiUrl, { method: "GET", mode: "cors", cache: "no-store" });
    if (!res.ok) return null;
    return await res.blob();
  } catch {
    return null;
  }
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/** Fayl adı üçün təhlükəsiz qısa sətir */
export function catalogDownloadFilename(title: string): string {
  const t = title.trim().replace(/[/\\?%*:|"<>]/g, "_").slice(0, 120);
  const base = t || "catalog";
  return base.toLowerCase().endsWith(".pdf") ? base : `${base}.pdf`;
}

export type CatalogTranslation = {
  title?: string;
  description?: string;
};

export type CatalogApiItem = {
  id: string;
  brandId?: string | null;
  imageUrl?: string | null;
  fileUrl?: string | null;
  publishedDate?: string | null;
  isActive?: boolean | null;
  isDeleted?: boolean | null;
  translations?: Partial<Record<CatalogLanguageCode, CatalogTranslation>>;
};

export type CatalogDisplayItem = {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  pdfUrl: string;
  dateIso: string;
};

export const CATALOG_IMAGE_PLACEHOLDER =
  "https://images.unsplash.com/photo-1487754180451-c456f7a85b94?w=1200&q=80";

function pickTranslatedString(
  translations: Partial<Record<CatalogLanguageCode, CatalogTranslation>> | undefined,
  lang: CatalogLanguageCode,
  key: keyof CatalogTranslation
): string {
  const order: CatalogLanguageCode[] = [lang, "az", "en", "ru"];
  const seen = new Set<CatalogLanguageCode>();
  for (const code of order) {
    if (seen.has(code)) continue;
    seen.add(code);
    const v = translations?.[code]?.[key]?.trim() ?? "";
    if (v) return v;
  }
  return "";
}

function parsePublishedMs(iso: string): number {
  const t = Date.parse(iso.includes("T") ? iso : `${iso}T00:00:00`);
  return Number.isNaN(t) ? 0 : t;
}

export function normalizeCatalogItems(
  payload: unknown,
  lang: CatalogLanguageCode
): CatalogDisplayItem[] {
  const list = Array.isArray(payload)
    ? payload
    : payload &&
        typeof payload === "object" &&
        Array.isArray((payload as { items?: unknown }).items)
      ? ((payload as { items: CatalogApiItem[] }).items ?? [])
      : [];
  return list
    .filter((raw): raw is CatalogApiItem => {
      if (!raw || typeof raw !== "object" || !("id" in raw)) return false;
      const c = raw as CatalogApiItem;
      if (c.isDeleted === true) return false;
      if (c.isActive === false) return false;
      if (!c.fileUrl?.trim()) return false;
      return true;
    })
    .map((c) => {
      const title =
        pickTranslatedString(c.translations, lang, "title") || `Kataloq ${c.id.slice(0, 8)}`;
      const description = pickTranslatedString(c.translations, lang, "description");
      const imageSrc = c.imageUrl?.trim() || CATALOG_IMAGE_PLACEHOLDER;
      const pdfUrl = c.fileUrl!.trim();
      const dateIso = c.publishedDate?.trim() || "";
      return {
        id: c.id,
        title,
        description,
        imageSrc,
        imageAlt: title,
        pdfUrl,
        dateIso,
      };
    })
    .sort((a, b) => parsePublishedMs(b.dateIso) - parsePublishedMs(a.dateIso));
}
