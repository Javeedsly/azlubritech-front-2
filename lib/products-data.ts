/** Məhsullar kateqoriyaları və demo məhsul siyahısı */

export type Product = {
  slug: string;
  title: string;
  subCategory: string;
  shortDescription: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

export type ProductCategory = {
  slug: string;
  label: string;
  products: Product[];
};

export type ProductBrandCatalog = {
  slug: string;
  label: string;
  imageSrc: string;
  imageAlt: string;
  categorySlugs: string[];
};

const OIL =
  "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&q=80&auto=format&fit=crop";

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: "minik-muherrik-yaglari",
    label: "Minik avtomobili mühərrik yağları",
    products: [
      {
        slug: "hybrid-0w-16",
        title: "HYBRID 0W-16",
        subCategory: "0W Viskozite",
        shortDescription: "Yüksək performanslı hibrid mühərrik yağı.",
        description:
          "Müasir hibrid və yüksək effektivlikli benzin mühərrikləri üçün sintetik əsaslı motor yağı. Aşağı viskozitet ilə yanacaq qənaəti və soyutma qorunması təmin edir.",
        imageSrc: OIL,
        imageAlt: " HYBRID 0W-16",
      },
      {
        slug: "hybrid-0w-20",
        title: " HYBRID 0W-20",
        subCategory: "0W Viskozite",
        shortDescription: "Hibrid və turbo mühərriklər üçün.",
        description:
          "OEM tələblərinə uyğun, uzun müddətli mühərrik qorunması. Aşağı SAPS texnologiyası ilə katalizator dostu formul.",
        imageSrc: OIL,
        imageAlt: " HYBRID 0W-20",
      },
      {
        slug: "hybrid-5w-30",
        title: " HYBRID 5W-30",
        subCategory: "5W Viskozite",
        shortDescription: "Geniş temperatur diapazonu.",
        description:
          "İsti və soyuq iqlim üçün universal 5W-30 viskozitet. Start zamanı aşınma əleyhinə qoruma və stabil viskozitet.",
        imageSrc: OIL,
        imageAlt: " HYBRID 5W-30",
      },
      {
        slug: "sp-5w-40",
        title: " SP 5W-40",
        subCategory: "5W Viskozite",
        shortDescription: "İdman və yüksək yüklü miniklər üçün.",
        description:
          "API SP / ILSAC standartlarına uyğun, yüksək mühərrik təmizliyi və uzun dəyişmə intervalı.",
        imageSrc: OIL,
        imageAlt: " SP 5W-40",
      },
    ],
  },
  {
    slug: "agir-yuk-muherrik-yaglari",
    label: "Ağır yük avtomobili mühərrik yağları",
    products: [
      {
        slug: "truck-15w-40",
        title: "EURO TRUCK 15W-40",
        subCategory: "15W/20W Viskozite",
        shortDescription: "Yük maşınları və avtobus mühərrikləri.",
        description:
          "Ağır yüklü dizel mühərriklər üçün. TURBO və EGR sistemləri ilə uyğunluq, uzun yol ömrü.",
        imageSrc: OIL,
        imageAlt: "Ağır yük motor yağı",
      },
      {
        slug: "truck-10w-40",
        title: "EURO TRUCK 10W-40",
        subCategory: "10W Viskozite",
        shortDescription: "Universal yük dizel yağı.",
        description:
          "Çox mövsümlü istifadə üçün 10W-40. Şaxta və yüksək temperaturda stabil iş.",
        imageSrc: OIL,
        imageAlt: "10W-40 yük yağı",
      },
    ],
  },
  {
    slug: "transmissiya-disli-carx",
    label: "Transmissiya və Dişli çarx yağları",
    products: [
      {
        slug: "atf-6",
        title: "ATF DEXRON VI",
        subCategory: "ATF",
        shortDescription: "Avtomat transmissiya mayesi.",
        description:
          "Müasir 6 sürətli və daha çox ötürmə qutuları üçün. Sürüşmə və istilik stabilizasiyası.",
        imageSrc: OIL,
        imageAlt: "ATF",
      },
      {
        slug: "gl-5-80w90",
        title: "GEAR GL-5 80W-90",
        subCategory: "Gear Oils",
        shortDescription: "Dişli çarx yağı.",
        description:
          "API GL-5, yüksək təzyiqli dişli ötürmələr üçün. Metal üzvlərin qorunması.",
        imageSrc: OIL,
        imageAlt: "Dişli çarx yağı",
      },
    ],
  },
  {
    slug: "texniki-mayeler",
    label: "Texniki mayelər",
    products: [
      {
        slug: "antifriz-g12",
        title: "ANTIFRIZ G12++",
        subCategory: "Antifrizlər",
        shortDescription: "Soyuducu sistem mayesi.",
        description:
          "Alüminium və mühərrik bloku üçün uzunömürlü antifriz. Donma və qaynama qorunması.",
        imageSrc: OIL,
        imageAlt: "Antifriz",
      },
    ],
  },
  {
    slug: "senaye-yaglari",
    label: "Sənaye yağları",
    products: [
      {
        slug: "hydraulic-hv-46",
        title: "HYDRAULIC HV 46",
        subCategory: "Hidravlik yağlar",
        shortDescription: "Hidravlik sistemlər.",
        description:
          "Yüksək viskozitet indeksi, hidravlik nasoslar və silindrlər üçün.",
        imageSrc: OIL,
        imageAlt: "Sənaye hidravlik yağı",
      },
    ],
  },
  {
    slug: "surtku-yaglari",
    label: "Sürtkü yağları",
    products: [
      {
        slug: "grease-ep-2",
        title: "GREASE EP-2",
        subCategory: "Grease",
        shortDescription: "Yüksək yüklü sürtkü pastası.",
        description:
          "Yastıq və məftillər üçün, suya davamlı, geniş temperatur diapazonu.",
        imageSrc: OIL,
        imageAlt: "Sürtkü yağı",
      },
    ],
  },
  {
    slug: "marin-yaglari",
    label: "Marin yağları",
    products: [
      {
        slug: "marine-4t-10w-40",
        title: "MARINE 4T 10W-40",
        subCategory: "4 Stroke Oils",
        shortDescription: "Dəniz mühərrikləri üçün.",
        description:
          "Şirin və duzlu su şəraitində korroziya əleyhinə əlavələr, 4 taktlı marin motorlar.",
        imageSrc: OIL,
        imageAlt: "Marin yağı",
      },
    ],
  },
];

export const PRODUCT_BRAND_CATALOGS: ProductBrandCatalog[] = [
  {
    slug: "proficar",
    label: "PROFI-CAR",
    imageSrc: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=900&q=80",
    imageAlt: "PROFI-CAR yağ məhsulları",
    categorySlugs: [
      "minik-muherrik-yaglari",
      "agir-yuk-muherrik-yaglari",
      "transmissiya-disli-carx",
      "texniki-mayeler",
      "surtku-yaglari",
    ],
  },
  {
    slug: "prista-oil",
    label: "PRISTA OIL",
    imageSrc: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=900&q=80",
    imageAlt: "PRISTA OIL sənaye məhsulları",
    categorySlugs: ["senaye-yaglari", "texniki-mayeler", "surtku-yaglari"],
  },
  {
    slug: "eurolub",
    label: "EUROLUB",
    imageSrc: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900&q=80",
    imageAlt: "EUROLUB məhsulları",
    categorySlugs: ["minik-muherrik-yaglari", "transmissiya-disli-carx", "texniki-mayeler"],
  },
 
];

export function getAllCategories(): ProductCategory[] {
  return PRODUCT_CATEGORIES;
}

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return PRODUCT_CATEGORIES.find((c) => c.slug === slug);
}

export function getAllProductBrandCatalogs(): ProductBrandCatalog[] {
  return PRODUCT_BRAND_CATALOGS;
}

export function getProductBrandCatalogBySlug(slug: string): ProductBrandCatalog | undefined {
  return PRODUCT_BRAND_CATALOGS.find((b) => b.slug === slug);
}

export function getProductBySlugs(
  categorySlug: string,
  productSlug: string
): { category: ProductCategory; product: Product } | undefined {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return undefined;
  const product = category.products.find((p) => p.slug === productSlug);
  if (!product) return undefined;
  return { category, product };
}

