export type ProductsPageLang = "az" | "en" | "ru";

export type ProductsPageCopy = {
  heroEyebrow: string;
  heroTitle: string;
  sidebarBrands: string;
  sidebarCategories: string;
  breadcrumbRoot: string;
  breadcrumbNavAria: string;
  loadingBrands: string;
  brandNotFound: string;
  noCategoriesForBrand: string;
  loadingProducts: string;
  noProductsInCategory: string;
  fallbackBrand: string;
  fallbackCategory: string;
  fallbackProduct: string;
  categoryEmptySearch: string;
  brandCategoriesHeading: string;
  specifications: string;
  recommendationForUse: string;
  downloadPdf: string;
  noShortDescription: string;
  pdfDownloadFailed: string;
  technicalPdfAriaSuffix: string;
  searchBreadcrumb: string;
  noSearchResults: string;
  searchPaginationNavAria: string;
  searchPaginationPrev: string;
  searchPaginationNext: string;
  searchPaginationSummary: string;
};

export const PRODUCTS_PAGE_COPY: Record<ProductsPageLang, ProductsPageCopy> = {
  az: {
    heroEyebrow: "Məhsul kataloqu",
    heroTitle: "Məhsullar",
    sidebarBrands: "Brendlər",
    sidebarCategories: "Kateqoriyalar",
    breadcrumbRoot: "Məhsullar",
    breadcrumbNavAria: "Məhsul naviqasiyası",
    loadingBrands: "Brendlər yüklənir…",
    brandNotFound: "Brend tapılmadı.",
    noCategoriesForBrand: "Bu brend üçün kateqoriya yoxdur.",
    loadingProducts: "Məhsullar yüklənir…",
    noProductsInCategory: "Seçilmiş kateqoriyada məhsul tapılmadı.",
    fallbackBrand: "Brend",
    fallbackCategory: "Kateqoriya",
    fallbackProduct: "Məhsul",
    categoryEmptySearch: "Bu kateqoriyada axtarış üzrə məhsul tapılmadı.",
    brandCategoriesHeading: "Kateqoriyalar",
    specifications: "Texniki spesifikasiyalar",
    recommendationForUse: "İstifadə tövsiyəsi",
    downloadPdf: "PDF endir",
    noShortDescription: "Məhsul haqqında qısa məlumat yoxdur.",
    pdfDownloadFailed: "Fayl yüklənmədi. Bir az sonra yenidən cəhd edin.",
    technicalPdfAriaSuffix: "Texniki PDF endirmək üçün klikləyin",
    searchBreadcrumb: "Axtarış",
    noSearchResults: "Axtarış üzrə məhsul tapılmadı.",
    searchPaginationNavAria: "Axtarış nəticələri səhifələri",
    searchPaginationPrev: "Əvvəlki",
    searchPaginationNext: "Növbəti",
    searchPaginationSummary: "Səhifə {current} / {total} · {count} məhsul",
  },
  en: {
    heroEyebrow: "Product catalog",
    heroTitle: "Products",
    sidebarBrands: "Brands",
    sidebarCategories: "Categories",
    breadcrumbRoot: "Products",
    breadcrumbNavAria: "Product navigation",
    loadingBrands: "Loading brands…",
    brandNotFound: "Brand not found.",
    noCategoriesForBrand: "No categories for this brand.",
    loadingProducts: "Loading products…",
    noProductsInCategory: "No products in the selected category.",
    fallbackBrand: "Brand",
    fallbackCategory: "Category",
    fallbackProduct: "Product",
    categoryEmptySearch: "No products match your search in this category.",
    brandCategoriesHeading: "Categories",
    specifications: "Specifications",
    recommendationForUse: "Recommendation for use",
    downloadPdf: "Download PDF",
    noShortDescription: "No short description available for this product.",
    pdfDownloadFailed: "Could not download the file. Please try again later.",
    technicalPdfAriaSuffix: "Click to download the technical PDF",
    searchBreadcrumb: "Search",
    noSearchResults: "No products match your search.",
    searchPaginationNavAria: "Search results pages",
    searchPaginationPrev: "Previous",
    searchPaginationNext: "Next",
    searchPaginationSummary: "Page {current} of {total} · {count} products",
  },
  ru: {
    heroEyebrow: "Каталог продукции",
    heroTitle: "Продукция",
    sidebarBrands: "Бренды",
    sidebarCategories: "Категории",
    breadcrumbRoot: "Продукция",
    breadcrumbNavAria: "Навигация по продукции",
    loadingBrands: "Загрузка брендов…",
    brandNotFound: "Бренд не найден.",
    noCategoriesForBrand: "Для этого бренда нет категорий.",
    loadingProducts: "Загрузка продукции…",
    noProductsInCategory: "В выбранной категории нет товаров.",
    fallbackBrand: "Бренд",
    fallbackCategory: "Категория",
    fallbackProduct: "Товар",
    categoryEmptySearch: "По запросу в этой категории ничего не найдено.",
    brandCategoriesHeading: "Категории",
    specifications: "Технические характеристики",
    recommendationForUse: "Рекомендации по применению",
    downloadPdf: "Скачать PDF",
    noShortDescription: "Краткое описание товара отсутствует.",
    pdfDownloadFailed: "Не удалось скачать файл. Попробуйте позже.",
    technicalPdfAriaSuffix: "Нажмите, чтобы скачать технический PDF",
    searchBreadcrumb: "Поиск",
    noSearchResults: "По запросу ничего не найдено.",
    searchPaginationNavAria: "Страницы результатов поиска",
    searchPaginationPrev: "Назад",
    searchPaginationNext: "Вперёд",
    searchPaginationSummary: "Стр. {current} из {total} · {count} товаров",
  },
};
