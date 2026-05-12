/** Navbar və Footer üçün vahid naviqasiya — dəyişiklikləri buradan edin */

import { PRODUCT_CATEGORIES } from "./products-data";

export type NavChild = {
  readonly href: string;
  readonly label: string;
  readonly items?: readonly NavChild[];
};

/** Məhsul kateqoriyaları Footer üçün */
export const MEHSULLAR_ITEMS: readonly NavChild[] = PRODUCT_CATEGORIES.map((c) => ({
  href: `/mehsullar/${c.slug}`,
  label: c.label,
}));

export const BRENDLER_ITEMS: readonly NavChild[] = [
  { href: "/brendler/item1", label: "Item 1" },
  { href: "/brendler/item2", label: "Item 2" },
];

export type NavEntry =
  | { kind: "link"; href: string; label: string }
  | { kind: "submenu"; label: string; items: readonly NavChild[] };

export const NAV_ITEMS: readonly NavEntry[] = [
  { kind: "link", href: "/", label: "Əsas səhifə" },
  { kind: "link", href: "/haqqimizda", label: "Şirkət haqqımızda" },
  { kind: "link", href: "/mehsullar", label: "Məhsullar" },
  { kind: "submenu", label: "Brendlər", items: BRENDLER_ITEMS },
  { kind: "link", href: "/kataloqlar", label: "Kataloqlar" },
  { kind: "link", href: "/qalereya", label: "Qalereya" },
  { kind: "link", href: "/xeberler", label: "Xəbərlər" },
  { kind: "link", href: "/elaqe", label: "Əlaqə" },
] as const;
