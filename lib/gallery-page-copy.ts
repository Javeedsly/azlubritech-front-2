export type GalleryPageLang = "az" | "en" | "ru";

export const GALLERY_PAGE_COPY: Record<
  GalleryPageLang,
  {
    heroEyebrow: string;
    heroTitle: string;
    loading: string;
    emptyCategory: string;
    emptyGallery: string;
    loadError: string;
    imageAlt: string;
    navAria: string;
    lightboxAria: string;
    closeLabel: string;
    prevImageLabel: string;
    nextImageLabel: string;
    openImageSr: string;
    untitledCategory: string;
  }
> = {
  az: {
    heroEyebrow: "Foto qalereya",
    heroTitle: "Qalereya",
    loading: "Yüklənir…",
    emptyCategory: "Bu kateqoriyada şəkil yoxdur.",
    emptyGallery: "Hələlik qalereya boşdur.",
    loadError: "Məlumat yüklənmədi. Bir az sonra yenidən cəhd edin.",
    imageAlt: "Qalereya şəkli",
    navAria: "Qalereya kateqoriyaları",
    lightboxAria: "Şəkil böyüdülmüş baxış",
    closeLabel: "Bağla",
    prevImageLabel: "Əvvəlki şəkil",
    nextImageLabel: "Növbəti şəkil",
    openImageSr: "Böyüt",
    untitledCategory: "—",
  },
  en: {
    heroEyebrow: "Photo gallery",
    heroTitle: "Gallery",
    loading: "Loading…",
    emptyCategory: "No images in this category.",
    emptyGallery: "The gallery is empty for now.",
    loadError: "Could not load gallery. Please try again later.",
    imageAlt: "Gallery image",
    navAria: "Gallery categories",
    lightboxAria: "Enlarged image view",
    closeLabel: "Close",
    prevImageLabel: "Previous image",
    nextImageLabel: "Next image",
    openImageSr: "View larger",
    untitledCategory: "—",
  },
  ru: {
    heroEyebrow: "Фотогалерея",
    heroTitle: "Галерея",
    loading: "Загрузка…",
    emptyCategory: "В этой категории нет изображений.",
    emptyGallery: "Галерея пока пуста.",
    loadError: "Не удалось загрузить галерею. Попробуйте позже.",
    imageAlt: "Изображение галереи",
    navAria: "Категории галереи",
    lightboxAria: "Просмотр увеличенного изображения",
    closeLabel: "Закрыть",
    prevImageLabel: "Предыдущее изображение",
    nextImageLabel: "Следующее изображение",
    openImageSr: "Увеличить",
    untitledCategory: "—",
  },
};
