/**
 * Brend səhifəsi — sektor/use-case qalereyası (4 sütun, kvadrat şəkillər).
 * Admin/API hazır olanda `href`, `imageSrc`, `label` dəyərlərini oradan doldurun.
 */
export type BrandGalleryItem = {
  id: string;
  imageSrc: string;
  imageAlt: string;
  label: string;
  /** Yeni tabda açılacaq tam URL (PDF, məqalə, kateqoriya səhifəsi və s.) */
  href: string;
};

export const BRAND_ITEM1_GALLERY: BrandGalleryItem[] = [
  {
    id: "auto",
    imageSrc:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80",
    imageAlt: "Avtomobil və mühərrik",
    label: "Avtomobil",
    href: "https://example.com/auto",
  },
  {
    id: "shipbuilding",
    imageSrc:
      "https://images.unsplash.com/photo-1566438480290-7a39b1f8c7f4?w=800&q=80",
    imageAlt: "Gəmiqayırma",
    label: "Gəmiqayırma",
    href: "https://example.com/shipbuilding",
  },
  {
    id: "mining",
    imageSrc:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
    imageAlt: "Mədənçıxarma",
    label: "Mədənçıxarma",
    href: "https://example.com/mining",
  },
  {
    id: "cement",
    imageSrc:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80",
    imageAlt: "Sement sənayesi",
    label: "Sement",
    href: "https://example.com/cement",
  },
  {
    id: "food",
    imageSrc:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
    imageAlt: "Qida istehsalı",
    label: "Qida",
    href: "https://example.com/food",
  },
  {
    id: "rail",
    imageSrc:
      "https://images.unsplash.com/photo-1474487548417-781cb714cbcc?w=800&q=80",
    imageAlt: "Dəmir yolu",
    label: "Dəmir yolu",
    href: "https://example.com/rail",
  },
  {
    id: "metal",
    imageSrc:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
    imageAlt: "Metal emalı",
    label: "Metal emalı",
    href: "https://example.com/metal",
  },
  {
    id: "paper",
    imageSrc:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80",
    imageAlt: "Kağız və tekstil",
    label: "Kağız / tekstil",
    href: "https://example.com/paper",
  },
];
