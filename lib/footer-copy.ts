import { BRENDLER_ITEMS, NAV_ITEMS } from "@/lib/site-nav";

export type FooterLang = "az" | "en" | "ru";

export const FOOTER_COPY: Record<
  FooterLang,
  {
    tagline: string;
    pagesTitle: string;
    productsColumnTitle: string;
    logoAria: string;
    nav: Record<string, string>;
    copyright: string;
  }
> = {
  az: {
    tagline:
      "Sürtkü yağları, motor və sənaye mayeləri — eksklüziv brendlərin distribyutoru.",
    pagesTitle: "Səhifələr",
    productsColumnTitle: "Brendlər",
    logoAria: "AzLubriTech əsas səhifə",
    nav: {
      "/": "Əsas səhifə",
      "/haqqimizda": "Şirkət haqqımızda",
      "/mehsullar": "Məhsullar",
      __brendler_first__: "Brendlər",
      "/kataloqlar": "Kataloqlar",
      "/qalereya": "Qalereya",
      "/xeberler": "Xəbərlər",
      "/elaqe": "Əlaqə",
    },
    copyright: "AzLubriTech MMC. Bütün hüquqlar qorunur.",
  },
  en: {
    tagline:
      "Lubricants, engine and industrial fluids — exclusive distributor of leading brands.",
    pagesTitle: "Pages",
    productsColumnTitle: "Brands",
    logoAria: "AzLubriTech home",
    nav: {
      "/": "Home",
      "/haqqimizda": "About us",
      "/mehsullar": "Products",
      __brendler_first__: "Brands",
      "/kataloqlar": "Catalogs",
      "/qalereya": "Gallery",
      "/xeberler": "News",
      "/elaqe": "Contact",
    },
    copyright: "AzLubriTech LLC. All rights reserved.",
  },
  ru: {
    tagline:
      "Смазочные материалы, моторные и промышленные жидкости — эксклюзивный дистрибьютор брендов.",
    pagesTitle: "Страницы",
    productsColumnTitle: "Бренды",
    logoAria: "AzLubriTech — главная",
    nav: {
      "/": "Главная",
      "/haqqimizda": "О компании",
      "/mehsullar": "Продукция",
      __brendler_first__: "Бренды",
      "/kataloqlar": "Каталоги",
      "/qalereya": "Галерея",
      "/xeberler": "Новости",
      "/elaqe": "Контакты",
    },
    copyright: "AzLubriTech. Все права защищены.",
  },
};

export function getFooterPageLinks(lang: FooterLang): { href: string; label: string }[] {
  const nav = FOOTER_COPY[lang]?.nav ?? FOOTER_COPY.az.nav;
  const out: { href: string; label: string }[] = [];
  for (const e of NAV_ITEMS) {
    if (e.kind === "link") {
      out.push({ href: e.href, label: nav[e.href] ?? e.label });
    } else {
      const first = BRENDLER_ITEMS[0];
      out.push({
        href: first?.href ?? "/brendler/item1",
        label: nav.__brendler_first__ ?? "Brendlər",
      });
    }
  }
  return out;
}
