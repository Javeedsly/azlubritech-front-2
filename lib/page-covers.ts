export const PAGE_COVER_CONTACT_API_URL =
  process.env.NEXT_PUBLIC_PAGE_COVER_CONTACT_API_URL ??
  "https://azlubritech-project.runasp.net/api/pagecovers/getbypagekey/contact";

export const PAGE_COVER_GALLERY_API_URL =
  process.env.NEXT_PUBLIC_PAGE_COVER_GALLERY_API_URL ??
  "https://azlubritech-project.runasp.net/api/pagecovers/getbypagekey/gallery";

export const PAGE_COVER_CATALOGS_API_URL =
  process.env.NEXT_PUBLIC_PAGE_COVER_CATALOGS_API_URL ??
  "https://azlubritech-project.runasp.net/api/pagecovers/getbypagekey/catalogs";

export const PAGE_COVER_ABOUT_API_URL =
  process.env.NEXT_PUBLIC_PAGE_COVER_ABOUT_API_URL ??
  "https://azlubritech-project.runasp.net/api/pagecovers/getbypagekey/about";

/** Məhsullar (`/mehsullar`) — backend-də page key: `products` */
export const PAGE_COVER_PRODUCTS_API_URL =
  process.env.NEXT_PUBLIC_PAGE_COVER_PRODUCTS_API_URL ??
  "https://azlubritech-project.runasp.net/api/pagecovers/getbypagekey/products";

/** Xəbərlər siyahısı (`/xeberler`) — backend-də page key: `news` */
export const PAGE_COVER_NEWS_API_URL =
  process.env.NEXT_PUBLIC_PAGE_COVER_NEWS_API_URL ??
  "https://azlubritech-project.runasp.net/api/pagecovers/getbypagekey/news";

/**
 * Ana səhifə tam ekran hero-dan başqa bütün səhifə cover/banner üçün vahid hündürlük.
 */
export const PAGE_COVER_SECTION_CLASS =
  "relative h-[42vh] min-h-[280px] w-full overflow-hidden pt-24 md:h-[48vh] md:min-h-[340px] md:pt-28";

export type PageCoverResponse = {
  pageKey?: string;
  imageUrl?: string | null;
  isActive?: boolean | null;
};

export function parsePageCover(data: unknown): {
  imageUrl: string | null;
  /** `isActive: false` olduqda hero şəkli göstərilmir; sahə gəlməyibsə aktiv hesab olunur */
  coverEnabled: boolean;
} {
  if (!data || typeof data !== "object") return { imageUrl: null, coverEnabled: false };
  const o = data as PageCoverResponse;
  const imageUrl =
    typeof o.imageUrl === "string" && o.imageUrl.trim() ? o.imageUrl.trim() : null;
  const coverEnabled = o.isActive !== false;
  return { imageUrl, coverEnabled };
}

export function shouldShowPageCover(
  imageUrl: string | null,
  coverEnabled: boolean
): imageUrl is string {
  return Boolean(imageUrl && coverEnabled);
}
