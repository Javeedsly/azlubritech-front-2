import type { LanguageCode } from "@/lib/blog-posts";

export type NewsPageLang = LanguageCode;

export const NEWS_PAGE_COPY: Record<
  NewsPageLang,
  {
    listHeroEyebrow: string;
    listHeroTitle: string;
    loading: string;
    listEmpty: string;
    listError: string;
    readMore: string;
    articleBack: string;
    notFoundTitle: string;
    notFoundBody1: string;
    notFoundBody2: string;
    notFoundBack: string;
  }
> = {
  az: {
    listHeroEyebrow: "Media",
    listHeroTitle: "Xəbərlər",
    loading: "Yüklənir…",
    listEmpty: "Hələlik xəbər yoxdur.",
    listError: "Xəbərlər yüklənmədi. Bir az sonra yenidən cəhd edin.",
    readMore: "Ətraflı oxu →",
    articleBack: "← Bütün xəbərlər",
    notFoundTitle: "Xəbər tapılmadı",
    notFoundBody1:
      "Bu ünvanda xəbər yoxdur, silinib və ya backend cavab vermədi. Ünvan post id (UUID) və ya slug ola bilər, məsələn",
    notFoundBody2:
      "İnkişaf rejimində npm run dev terminalında [fetchBlogPost] ilə sorğu URL-lərinə baxın.",
    notFoundBack: "Bütün xəbərlər",
  },
  en: {
    listHeroEyebrow: "Media",
    listHeroTitle: "News",
    loading: "Loading…",
    listEmpty: "No news yet.",
    listError: "Could not load news. Please try again later.",
    readMore: "Read more →",
    articleBack: "← All news",
    notFoundTitle: "Article not found",
    notFoundBody1:
      "There is no article at this address; it may have been removed or the server did not respond. The URL may be a post id (UUID) or a slug, e.g.",
    notFoundBody2:
      "In development, check request URLs in the terminal under [fetchBlogPost].",
    notFoundBack: "All news",
  },
  ru: {
    listHeroEyebrow: "Медиа",
    listHeroTitle: "Новости",
    loading: "Загрузка…",
    listEmpty: "Новостей пока нет.",
    listError: "Не удалось загрузить новости. Попробуйте позже.",
    readMore: "Читать далее →",
    articleBack: "← Все новости",
    notFoundTitle: "Новость не найдена",
    notFoundBody1:
      "По этому адресу материала нет: он удалён или сервер не ответил. В URL может быть id поста (UUID) или slug, например",
    notFoundBody2:
      "В режиме разработки смотрите URL запросов в терминале с меткой [fetchBlogPost].",
    notFoundBack: "Все новости",
  },
};
