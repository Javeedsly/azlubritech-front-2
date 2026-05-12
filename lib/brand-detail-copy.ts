export type BrandDetailLang = "az" | "en" | "ru";

export type BrandDetailPageCopy = {
  loading: string;
  errorPrefix: string;
  galleryTitle: string;
  gallerySubtitle: string;
  /** API-də `title` boş olanda */
  defaultBrandTitle: string;
  isoStatLabel: string;
  openCertificateHint: string;
  openCertificateAria: (value: string, label: string) => string;
  sliderCaption: string;
  sliderImageAlt: string;
  ctaText: string;
  ctaButton: string;
  gallerySrOpen: (label: string) => string;
  /** ISO sertifikatı yükləmə uğursuz olanda */
  certificateDownloadFailed: string;
};

export const BRAND_DETAIL_COPY: Record<BrandDetailLang, BrandDetailPageCopy> = {
  az: {
    loading: "Yüklənir…",
    errorPrefix: "Xəta:",
    galleryTitle: "Sənaye istiqamətləri",
    gallerySubtitle: "Brendin sənaye istiqamətləri",
    defaultBrandTitle:
      "Keyfiyyətli mühərrik yağları, əlavələr və avtomobil qulluğu məhsulları üçün mənbəniz",
    isoStatLabel: "DIN EN standartları",
    openCertificateHint: "Sertifikatı PDF aç",
    openCertificateAria: (value, label) => `${value} — ${label}: sertifikatı PDF olaraq aç`,
    sliderCaption: "Keyfiyyət, təhlükəsizlik və davamlılıq — bir brend altında",
    sliderImageAlt: "Mühərrik yağları və avtomobil qulluğu",
    ctaText: "Məhsullarla tanış olmaq üçün aşağıdakı düyməyə keçid edin.",
    ctaButton: "Məhsullara bax",
    gallerySrOpen: (label) => `Yeni pəncərədə aç: ${label}`,
    certificateDownloadFailed: "Sertifikat yüklənmədi. Bir az sonra yenidən cəhd edin.",
  },
  en: {
    loading: "Loading…",
    errorPrefix: "Error:",
    galleryTitle: "Industrial segments",
    gallerySubtitle: "The brand’s industrial focus areas",
    defaultBrandTitle:
      "Your source for high-quality motor oils, additives, and car care products",
    isoStatLabel: "DIN EN standards",
    openCertificateHint: "Open certificate (PDF)",
    openCertificateAria: (value, label) => `${value} — ${label}: open certificate as PDF`,
    sliderCaption: "Quality, safety, and durability — under one brand",
    sliderImageAlt: "Engine oils and car care",
    ctaText: "Use the button below to explore the product range.",
    ctaButton: "View products",
    gallerySrOpen: (label) => `Open in new window: ${label}`,
    certificateDownloadFailed: "Could not download the certificate. Please try again later.",
  },
  ru: {
    loading: "Загрузка…",
    errorPrefix: "Ошибка:",
    galleryTitle: "Отраслевые направления",
    gallerySubtitle: "Отраслевые направления бренда",
    defaultBrandTitle:
      "Ваш поставщик качественных моторных масел, присадок и автохимии",
    isoStatLabel: "Стандарты DIN EN",
    openCertificateHint: "Открыть сертификат (PDF)",
    openCertificateAria: (value, label) => `${value} — ${label}: открыть сертификат в PDF`,
    sliderCaption: "Качество, безопасность и долговечность — под одним брендом",
    sliderImageAlt: "Моторные масла и автокосметика",
    ctaText: "Нажмите кнопку ниже, чтобы ознакомиться с продукцией.",
    ctaButton: "К продукции",
    gallerySrOpen: (label) => `Открыть в новом окне: ${label}`,
    certificateDownloadFailed: "Не удалось скачать сертификат. Попробуйте позже.",
  },
};
