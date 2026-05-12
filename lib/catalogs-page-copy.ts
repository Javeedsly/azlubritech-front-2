import type { CatalogLanguageCode } from "@/lib/catalogs";

export const CATALOGS_PAGE_COPY: Record<
  CatalogLanguageCode,
  {
    heroEyebrow: string;
    heroTitle: string;
    empty: string;
    error: string;
    hoverHint: string;
    ariaSuffix: string;
    downloadFailed: string;
  }
> = {
  az: {
    heroEyebrow: "Brend sənədləri",
    heroTitle: "Kataloqlar",
    empty: "Hələlik kataloq yoxdur.",
    error: "Kataloqlar yüklənmədi. Bir az sonra yenidən cəhd edin.",
    hoverHint: "Kataloqa baxmaq üçün klikləyin",
    ariaSuffix: "Kataloqa baxmaq üçün klikləyin",
    downloadFailed: "Fayl yüklənmədi. Bir az sonra yenidən cəhd edin.",
  },
  en: {
    heroEyebrow: "Brand documents",
    heroTitle: "Catalogs",
    empty: "No catalogs yet.",
    error: "Could not load catalogs. Please try again later.",
    hoverHint: "Click to view the catalog",
    ariaSuffix: "Click to view the catalog",
    downloadFailed: "Could not download the file. Please try again later.",
  },
  ru: {
    heroEyebrow: "Документы брендов",
    heroTitle: "Каталоги",
    empty: "Каталогов пока нет.",
    error: "Не удалось загрузить каталоги. Попробуйте позже.",
    hoverHint: "Нажмите, чтобы открыть каталог",
    ariaSuffix: "Нажмите, чтобы открыть каталог",
    downloadFailed: "Не удалось скачать файл. Попробуйте позже.",
  },
};
