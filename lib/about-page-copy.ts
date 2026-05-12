export type AboutPageLang = "az" | "en" | "ru";

export const ABOUT_PAGE_COPY: Record<
  AboutPageLang,
  {
    heroEyebrow: string;
    heroTitle: string;
    introHeading: string;
    introTagline: string;
    infoLoading: string;
    infoEmpty: string;
    infoError: string;
    timelineLoading: string;
    timelineEmpty: string;
    timelinePrev: string;
    timelineNext: string;
    innovationSectionTitle: string;
  }
> = {
  az: {
    heroEyebrow: "Şirkət haqqında",
    heroTitle: "Haqqımızda",
    introHeading: "Haqqımızda",
    introTagline: "Sənaye inkişafında tərəfdaşınız",
    infoLoading: "Mətn yüklənir…",
    infoEmpty: "Bu bölmə üçün məzmun hələ əlavə edilməyib.",
    infoError: "Məzmun yüklənmədi. Bir az sonra yenidən cəhd edin.",
    timelineLoading: "Tarixçə yüklənir…",
    timelineEmpty: "Tarixçə üçün mərhələlər hələ əlavə edilməyib.",
    timelinePrev: "Əvvəlki mərhələlər",
    timelineNext: "Növbəti mərhələlər",
    innovationSectionTitle:
      "Sənayeni gücləndiririk — sabahı birlikdə qururuq",
  },
  en: {
    heroEyebrow: "Our company",
    heroTitle: "About us",
    introHeading: "About us",
    introTagline: "Your partner in industrial advancement",
    infoLoading: "Loading content…",
    infoEmpty: "No content has been added for this section yet.",
    infoError: "Could not load content. Please try again later.",
    timelineLoading: "Loading timeline…",
    timelineEmpty: "No timeline milestones have been added yet.",
    timelinePrev: "Previous milestones",
    timelineNext: "Next milestones",
    innovationSectionTitle:
      "We power industry forward — building tomorrow, together",
  },
  ru: {
    heroEyebrow: "О компании",
    heroTitle: "О нас",
    introHeading: "О нас",
    introTagline: "Ваш партнёр в промышленном развитии",
    infoLoading: "Загрузка текста…",
    infoEmpty: "Для этого раздела контент ещё не добавлен.",
    infoError: "Не удалось загрузить контент. Попробуйте позже.",
    timelineLoading: "Загрузка истории…",
    timelineEmpty: "Этапы истории ещё не добавлены.",
    timelinePrev: "Предыдущие этапы",
    timelineNext: "Следующие этапы",
    innovationSectionTitle:
      "Двигаем промышленность вперёд — вместе создаём завтра",
  },
};
