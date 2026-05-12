export type BrandsSectionLang = "az" | "en" | "ru";

export const BRANDS_SECTION_COPY: Record<
  BrandsSectionLang,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    body: string;
  }
> = {
  az: {
    eyebrow: "Sənaye",
    title: "Tərəfdaşlarımız",
    subtitle: "Eksklüziv təmsil etdiyimiz Avropa brendləri",
    body: "Bu brendləri eksklüziv distribyutor kimi təqdim edirik; məhsullarımız avtomobil, enerji, metallurgiya, neft-qaz və digər sənaye sahələri üçün tətbiq olunur.",
  },
  en: {
    eyebrow: "Industry",
    title: "Our partners",
    subtitle: "European brands we represent exclusively",
    body: "We present these brands as exclusive distributors; our products are used in automotive, energy, metallurgy, oil & gas, and other industrial sectors.",
  },
  ru: {
    eyebrow: "Промышленность",
    title: "Наши партнёры",
    subtitle: "Европейские бренды, которых мы представляем на эксклюзивной основе",
    body: "Мы представляем эти бренды как эксклюзивный дистрибьютор; наша продукция применяется в автомобилестроении, энергетике, металлургии, нефтегазовом секторе и других отраслях промышленности.",
  },
};
