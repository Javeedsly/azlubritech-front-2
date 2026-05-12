export type LanguageCode = "az" | "en" | "ru";

export const BLOG_POSTS_API_URL =
  process.env.NEXT_PUBLIC_BLOG_POSTS_API_URL ??
  "https://azlubritech-project.runasp.net/api/blogposts/getallpagination?order=date_desc&take=10&page=1&isDeleted=false";

export const BLOG_POST_BY_ID_API_BASE_URL =
  process.env.NEXT_PUBLIC_BLOG_POST_BY_ID_API_BASE_URL ??
  "https://azlubritech-project.runasp.net/api/blogposts/getbyid";

function normalizedGetByIdBase(): string {
  return BLOG_POST_BY_ID_API_BASE_URL.trim().replace(/\/+$/, "");
}

/** App route `app/.../xeberler/[slug]` — seqment həm UUID, həm də mətn slug ola bilər. */
const UUID_SEGMENT =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isBlogPostUuidSegment(segment: string): boolean {
  return UUID_SEGMENT.test(segment.trim());
}

export const BLOG_POST_BY_SLUG_API_BASE_URL =
  process.env.NEXT_PUBLIC_BLOG_POST_BY_SLUG_API_BASE_URL ??
  "https://azlubritech-project.runasp.net/api/blogposts/getbyslug";

function normalizedGetBySlugBase(): string {
  return BLOG_POST_BY_SLUG_API_BASE_URL.trim().replace(/\/+$/, "");
}

export type BlogTranslation = {
  title?: string;
  content?: string;
  metaTitle?: string;
  metaDescription?: string;
};

/** `/api/blogposts/getbyid/{id}` — düz JSON obyekt (ümumi camelCase). */
export type BlogPostApiItem = {
  id: string;
  slug?: string;
  coverImageUrl?: string | null;
  videoUrl?: string | null;
  publishedDate?: string | null;
  isPublished?: boolean | null;
  isDeleted?: boolean | null;
  translations?: Partial<Record<LanguageCode, BlogTranslation>>;
  createAt?: string | null;
  updateAt?: string | null;
  createdById?: string | null;
  updatedById?: string | null;
};

export type BlogPaginationResponse = {
  items?: BlogPostApiItem[] | null;
};

export type CardNews = {
  id: string;
  slug?: string;
  title: string;
  excerpt: string;
  posterUrl: string;
  videoUrl: string;
  publishedAt: string;
};

/** Detal linki: varsa slug (`/api/blogposts/getbyslug/{slug}` ilə uyğun), yoxsa id. */
export function hrefXeberDetail(item: Pick<CardNews, "id" | "slug">): string {
  const s = item.slug?.trim();
  if (s) return `/xeberler/${encodeURIComponent(s)}`;
  return `/xeberler/${encodeURIComponent(item.id.trim())}`;
}

export const PLACEHOLDER_POSTER =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80";

export function stripHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function pickTranslatedString(
  translations: Partial<Record<LanguageCode, BlogTranslation>> | undefined,
  lang: LanguageCode,
  key: keyof BlogTranslation
): string {
  const order: LanguageCode[] = [lang, "az", "en", "ru"];
  const seen = new Set<LanguageCode>();
  for (const code of order) {
    if (seen.has(code)) continue;
    seen.add(code);
    const raw = translations?.[code]?.[key];
    const v = typeof raw === "string" ? raw.trim() : "";
    if (v) return v;
  }
  return "";
}

export function pickHtmlContent(item: BlogPostApiItem, lang: LanguageCode): string {
  const order: LanguageCode[] = [lang, "az", "en", "ru"];
  const seen = new Set<LanguageCode>();
  for (const code of order) {
    if (seen.has(code)) continue;
    seen.add(code);
    const c = item.translations?.[code]?.content?.trim();
    if (c) return c;
  }
  return "";
}

function excerptForCard(item: BlogPostApiItem, lang: LanguageCode): string {
  const meta = pickTranslatedString(item.translations, lang, "metaDescription");
  if (meta) return meta;
  const plain = stripHtml(pickHtmlContent(item, lang));
  if (!plain) return "";
  return plain.length > 160 ? `${plain.slice(0, 157)}…` : plain;
}

export function toCardNews(item: BlogPostApiItem, lang: LanguageCode): CardNews | null {
  if (item.isDeleted === true) return null;
  if (item.isPublished === false) return null;
  const id = item.id?.trim();
  if (!id) return null;

  const slug = item.slug?.trim();
  const title =
    pickTranslatedString(item.translations, lang, "title") || slug || id;
  const posterUrl = item.coverImageUrl?.trim() || PLACEHOLDER_POSTER;
  const publishedAt = item.publishedDate?.trim() || "";
  if (!publishedAt) return null;

  return {
    id,
    slug: slug || undefined,
    title,
    excerpt: excerptForCard(item, lang),
    posterUrl,
    videoUrl: item.videoUrl?.trim() || "",
    publishedAt,
  };
}

export function normalizeBlogItems(payload: unknown, lang: LanguageCode): CardNews[] {
  const data = payload as BlogPaginationResponse;
  const items = Array.isArray(data?.items) ? data.items : [];
  return items
    .map((row) => toCardNews(row, lang))
    .filter((x): x is CardNews => x !== null);
}

function parseBlogPostResponse(json: unknown, routeId: string): BlogPostApiItem | null {
  if (!json || typeof json !== "object") return null;

  const unwrap = (o: object): BlogPostApiItem | null => {
    const rec = o as Record<string, unknown>;
    const nestedItem = rec.item ?? rec.Item ?? rec.data ?? rec.Data;
    if (
      nestedItem &&
      typeof nestedItem === "object" &&
      !Array.isArray(nestedItem)
    ) {
      return unwrap(nestedItem as object);
    }

    const rawId = rec.id ?? rec.Id;
    const idStr =
      typeof rawId === "string"
        ? rawId.trim()
        : typeof rawId === "number"
          ? String(rawId)
          : routeId.trim();

    if (!idStr) return null;

    const isDeleted =
      rec.isDeleted === true || rec.IsDeleted === true;
    const isPublishedRaw = rec.isPublished ?? rec.IsPublished;
    const isPublishedResolved =
      isPublishedRaw === false || isPublishedRaw === "false" ? false : true;

    const base = { ...(o as BlogPostApiItem) };
    const merged: BlogPostApiItem = {
      ...base,
      id:
        typeof rawId === "string" || typeof rawId === "number"
          ? idStr
          : routeId.trim(),
      slug:
        typeof rec.slug === "string"
          ? rec.slug
          : typeof rec.Slug === "string"
            ? rec.Slug
            : base.slug,
      coverImageUrl: (rec.coverImageUrl ?? rec.CoverImageUrl ?? base.coverImageUrl) as
        | string
        | null
        | undefined,
      videoUrl: (rec.videoUrl ?? rec.VideoUrl ?? base.videoUrl) as string | null | undefined,
      publishedDate: (rec.publishedDate ??
        rec.PublishedDate ??
        base.publishedDate) as string | null | undefined,
      translations: (rec.translations ??
        rec.Translations ??
        base.translations) as BlogPostApiItem["translations"],
      isDeleted,
      isPublished: isPublishedResolved,
    };
    return merged;
  };

  return unwrap(json as object);
}

async function fetchBlogPostByIdOnce(
  url: string,
  acceptLanguage: string
): Promise<Response | null> {
  try {
    return await fetch(url, {
      headers: { "Accept-Language": acceptLanguage },
      cache: "no-store",
    });
  } catch (err) {
    if (process.env.NODE_ENV === "development") {
      console.error("[fetchBlogPostById] şəbəkə/xəta:", url, err);
    }
    return null;
  }
}

/**
 * URL seqmenti: **post id (UUID)** və ya **slug** (mətn).
 * - UUID: `GET /api/blogposts/getbyid/{id}` (və `?id=` ehtiyat).
 * - Slug: `GET /api/blogposts/getbyslug/{slug}` (və `?slug=` ehtiyat), sonra bəzi `getbyid` cəhdləri.
 */
export async function fetchBlogPostById(
  segment: string,
  acceptLanguage = "az"
): Promise<BlogPostApiItem | null> {
  const trimmed = segment?.trim();
  if (!trimmed) return null;

  const idBase = normalizedGetByIdBase();
  const slugBase = normalizedGetBySlugBase();
  const enc = encodeURIComponent(trimmed);
  const isUuid = isBlogPostUuidSegment(trimmed);

  const tryUrls: string[] = isUuid
    ? [`${idBase}/${enc}`, `${idBase}?id=${enc}`]
    : [
        `${slugBase}/${enc}`,
        `${slugBase}?slug=${enc}`,
        `${idBase}/${enc}`,
        `${idBase}?slug=${enc}`,
        `${idBase}?id=${enc}`,
      ];

  let res: Response | null = null;
  for (const url of tryUrls) {
    res = await fetchBlogPostByIdOnce(url, acceptLanguage);
    if (res?.ok) break;
  }

  if (!res?.ok) {
    if (process.env.NODE_ENV === "development") {
      console.error(
        "[fetchBlogPost] bütün cəhdlər uğursuz",
        res?.status ?? "şəbəkə yoxdur",
        "seqment:",
        trimmed,
        "UUID?",
        isUuid,
        "URL-lər:",
        tryUrls
      );
    }
    return null;
  }

  let json: unknown;
  try {
    json = await res.json();
  } catch (err) {
    if (process.env.NODE_ENV === "development") {
      console.error("[fetchBlogPostById] JSON parse:", err);
    }
    return null;
  }

  const post = parseBlogPostResponse(json, trimmed);
  if (!post?.id) {
    if (process.env.NODE_ENV === "development") {
      console.error("[fetchBlogPostById] cavab oxunmadı:", json);
    }
    return null;
  }
  if (post.isDeleted === true) return null;
  if (post.isPublished === false) return null;
  return post;
}

export async function fetchBlogPostsPage(acceptLanguage = "az"): Promise<unknown> {
  try {
    const res = await fetch(BLOG_POSTS_API_URL, {
      headers: { "Accept-Language": acceptLanguage },
      next: { revalidate: 120 },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}
