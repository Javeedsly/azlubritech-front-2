/** Tərəfdaş brendlər — Navbar, Footer, BrandsSection, PartnersStrip üçün vahid siyahı */

export type PartnerBrandEntry = { name: string; logo?: string };

/**
 * `logo` — internetdən birbaşa URL (`next/image` üçün `next.config`də domen icazəsi lazımdır).
 * Həqiqi loqo faylı olmasa da, mövzu uyğun şəkil qoya bilərsiniz.
 */
export const PARTNER_BRANDS: readonly PartnerBrandEntry[] = [
  {
    name: "Profi-Car",
    logo: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&q=80",
  },
  {
    name: "Kluber Lubrication",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Kl%C3%BCber_Lubrication_2011_logo.svg/330px-Kl%C3%BCber_Lubrication_2011_logo.svg.png",
  },
  {
    name: "Prista Oil",
    logo: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&q=80",
  },
  {
    name: "EuroLub",
    logo: "https://images.unsplash.com/photo-1504222490345-c075b6008014?w=400&q=80",
  },
  {
    name: "Eurochem S.A",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/EuroChem_logo_eng.png/330px-EuroChem_logo_eng.png",
  },
  {
    name: "GAT",
    logo: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=400&q=80",
  },
  {
    name: "Monbat",
    logo: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&q=80",
  },
];
