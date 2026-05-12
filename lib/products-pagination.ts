/**
 * GET /api/products/getallpagination — axtarış və səhifələmə
 */
export const PRODUCTS_PAGINATION_API_BASE =
  process.env.NEXT_PUBLIC_PRODUCTS_PAGINATION_API_URL ??
  "https://azlubritech-project.runasp.net/api/products/getallpagination";

/** Backend gözləyən sıralama (məs. axtarış siyahısı) */
export const PRODUCTS_PAGINATION_DEFAULT_ORDER = "date_asc";

export type ProductsPaginationParams = {
  search?: string;
  order?: string;
  take?: number;
  page?: number;
  isDeleted?: boolean;
  activeOnly?: boolean;
  brandId?: string;
  categoryId?: string;
};

function stripBaseQuery(url: string): string {
  const u = url.trim();
  const q = u.indexOf("?");
  return (q >= 0 ? u.slice(0, q) : u).replace(/\/+$/, "");
}

export function buildProductsPaginationUrl(params: ProductsPaginationParams): string {
  const base = stripBaseQuery(PRODUCTS_PAGINATION_API_BASE);
  const sp = new URLSearchParams();

  const search = params.search?.trim();
  if (search) sp.set("search", search);

  const order = params.order?.trim() || PRODUCTS_PAGINATION_DEFAULT_ORDER;
  sp.set("order", order);

  sp.set("take", String(params.take ?? 10));
  sp.set("page", String(params.page ?? 1));

  if (params.isDeleted !== undefined) {
    sp.set("isDeleted", String(params.isDeleted));
  } else {
    sp.set("isDeleted", "false");
  }

  if (params.activeOnly !== undefined) {
    sp.set("activeOnly", String(params.activeOnly));
  } else {
    sp.set("activeOnly", "false");
  }

  const brandId = params.brandId?.trim();
  if (brandId) sp.set("brandId", brandId);

  const categoryId = params.categoryId?.trim();
  if (categoryId) sp.set("categoryId", categoryId);

  return `${base}?${sp.toString()}`;
}

function asArray(v: unknown): unknown[] | null {
  return Array.isArray(v) ? v : null;
}

/**
 * Cavab: birbaşa massiv və ya { items | Items } / { data | Data } / iç-içə.
 * ASP.NET bəzən PascalCase qaytarır.
 */
export function parseProductsPaginationPayload(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (!payload || typeof payload !== "object") return [];

  const o = payload as Record<string, unknown>;

  const fromRoot =
    asArray(o.items) ??
    asArray(o.Items) ??
    asArray(o.data) ??
    asArray(o.Data) ??
    asArray(o.result) ??
    asArray(o.Result);
  if (fromRoot) return fromRoot;

  const data = o.data ?? o.Data;
  if (data && typeof data === "object") {
    const inner = data as Record<string, unknown>;
    const nested =
      asArray(inner.items) ??
      asArray(inner.Items) ??
      asArray(inner.data) ??
      asArray(inner.Data);
    if (nested) return nested;
  }

  return [];
}

export type ProductsPaginationMeta = {
  currentPage: number;
  totalPage: number;
  hasNext: boolean;
  hasPrevious: boolean;
  totalCount: number;
  take: number;
};

function pickField(o: Record<string, unknown>, camel: string, pascal: string): unknown {
  return o[camel] ?? o[pascal];
}

function parseNum(v: unknown, fallback: number): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function parseBool(v: unknown, fallback = false): boolean {
  return typeof v === "boolean" ? v : fallback;
}

/**
 * Səhifələmə meta + `items` (getallpagination cavabı).
 */
export function parseProductsPaginationResponse(payload: unknown): {
  items: unknown[];
  meta: ProductsPaginationMeta;
} {
  const items = parseProductsPaginationPayload(payload);
  const emptyMeta: ProductsPaginationMeta = {
    currentPage: 1,
    totalPage: 1,
    hasNext: false,
    hasPrevious: false,
    totalCount: items.length,
    take: 10,
  };

  if (!payload || typeof payload !== "object") {
    return { items, meta: emptyMeta };
  }

  const o = payload as Record<string, unknown>;
  const currentPage = Math.max(1, Math.floor(parseNum(pickField(o, "currentPage", "CurrentPage"), 1)));
  const totalPage = Math.max(1, Math.floor(parseNum(pickField(o, "totalPage", "TotalPage"), 1)));
  const hasNext = parseBool(pickField(o, "hasNext", "HasNext"));
  const hasPrevious = parseBool(pickField(o, "hasPrevious", "HasPrevious"));
  const totalCount = Math.max(0, Math.floor(parseNum(pickField(o, "totalCount", "TotalCount"), items.length)));
  const take = Math.max(1, Math.floor(parseNum(pickField(o, "take", "Take"), items.length || 10)));

  return {
    items,
    meta: {
      currentPage,
      totalPage,
      hasNext,
      hasPrevious,
      totalCount,
      take,
    },
  };
}
