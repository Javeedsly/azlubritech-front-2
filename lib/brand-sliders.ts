export const BRAND_SLIDERS_API_BASE_URL =
  process.env.NEXT_PUBLIC_BRAND_SLIDERS_API_BASE_URL ??
  "https://azlubritech-project.runasp.net/api/sliders/brand";

export type BrandImageItem = {
  imageUrl?: string | null;
  order?: number | null;
  isActive?: boolean | null;
};

export type BrandSliderApiItem = {
  id?: string;
  imageUrl?: string | null;
  order?: number | null;
  isActive?: boolean | null;
  brandImages?: BrandImageItem[] | null;
};

/** Sliders API → tək slide URL siyahısı: əsas imageUrl + brandImages (sıra ilə), təkrarsız */
export function parseBrandSliderImageUrls(payload: unknown): string[] {
  if (!Array.isArray(payload)) return [];

  const seen = new Set<string>();
  const out: string[] = [];

  const push = (raw: string | null | undefined) => {
    const u = typeof raw === "string" ? raw.trim() : "";
    if (!u || seen.has(u)) return;
    seen.add(u);
    out.push(u);
  };

  const sliders = (payload as BrandSliderApiItem[])
    .filter((item) => item && typeof item === "object")
    .filter((item) => item.isActive !== false)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  for (const slider of sliders) {
    push(slider.imageUrl);

    const extras = [...(slider.brandImages ?? [])]
      .filter((b) => b && typeof b === "object")
      .filter((b) => b.isActive !== false)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

    for (const img of extras) {
      push(img.imageUrl);
    }
  }

  return out;
}
