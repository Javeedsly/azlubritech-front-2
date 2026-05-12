export type NewsItem = {
  slug: string;
  title: string;
  excerpt: string;
  /** MP4 — hover zamanı oynadılır */
  videoUrl: string;
  posterUrl: string;
  /** Detal hero cover — verilməzsə posterUrl */
  coverUrl?: string;
  /** Detal səhifəsi üçün tam mətn */
  body: string;
  publishedAt: string;
};

export const NEWS_ITEMS: NewsItem[] = [
  {
    slug: "monbat-yeni-il-tebriki",
    title: "May the New Year bring you health, peace and prosperity! MONBAT…",
    excerpt:
      "May the New Year bring you health, peace and prosperity! MONBAT BATTERIES komandası olaraq sizə xoş arzularımızı çatdırırıq.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    posterUrl: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1200&q=80",
    coverUrl: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1920&q=80",
    body: `MONBAT BATTERIES olaraq yeni ildə sizə sağlıq, əmin-amanlıq və rifah arzulayırıq. Komandamız müştərilərimizə yüksək keyfiyyətli enerji həlləri təqdim etməyə davam edəcək.

Ətraflı məhsul və tərəfdaşlıq üçün bizimlə əlaqə saxlaya bilərsiniz.`,
    publishedAt: "2025-12-20",
  },
  {
    slug: "proficar-yeni-seriya",
    title: "PROFI-CAR: Yeni sintetik seriya ilə tanış olun",
    excerpt:
      "Yüksək performanslı mühərrik yağları üçün genişləndirilmiş çeşid — OEM tövsiyələrinə uyğun.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    posterUrl: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=1200&q=80",
    coverUrl: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=1920&q=80",
    body: `PROFI-CAR brendi yeni sintetik seriyasını təqdim edir. Uzun dəyişmə intervalı və yanacaq səmərəliliyi üçün optimallaşdırılmış tərkib.

Texniki vərəqlər və uyğunluq cədvəlləri üçün kataloqlar bölməsinə baxın.`,
    publishedAt: "2025-11-08",
  },
  {
    slug: "azlubritech-tehsil-seminari",
    title: "Texniki seminar: düzgün yağ seçimi",
    excerpt:
      "Servis mütəxəssisləri üçün praktiki sessiya — viskozitet, API və istismar şərtləri.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    posterUrl: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200&q=80",
    coverUrl: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1920&q=80",
    body: `AzLubriTech tərəfindən təşkil olunan seminarda düzgün mühərrik yağı seçimi, diagnostika və səhv istifadənin qarşısının alınması müzakirə olundu.

Tədbirdə iştirak edən bütün tərəfdaşlara təşəkkür edirik.`,
    publishedAt: "2025-10-15",
  },
  {
    slug: "technol-api-sertifikat-yenilenmesi",
    title: "TECHNOL mühərrik yağlarında API sertifikat yenilənməsi",
    excerpt:
      "Yeni laboratoriya test mərhələsi tamamlandı və API uyğunluğu üzrə növbəti təsdiq mərhələsi uğurla keçildi.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    posterUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80",
    coverUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1920&q=80",
    body: `TECHNOL istehsal xəttində aparılan keyfiyyət auditləri sonrası API uyğunluğu üzrə sertifikat sənədləri yenilənib.

Yenilənmiş sənədlər yaxın günlərdə kataloq bölməsində dərc ediləcək.`,
    publishedAt: "2026-03-22",
  },
  {
    slug: "prista-logistika-merkezi-genislenmesi",
    title: "PRISTA OIL üçün regional logistika mərkəzi genişləndirildi",
    excerpt:
      "Tədarük müddətini azaltmaq üçün yeni anbar bölməsi və yükləmə zonası istismara verildi.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    posterUrl: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=1200&q=80",
    coverUrl: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=1920&q=80",
    body: `Yeni logistika zonası ilə PRISTA məhsullarının paylanması daha sürətli və stabildir.

Bu yenilik servis mərkəzləri və sənaye partnyorlarının sifariş dövriyyəsinə müsbət təsir göstərib.`,
    publishedAt: "2026-03-02",
  },
  {
    slug: "eurolub-servis-partnyor-proqrami",
    title: "EUROLUB servis partnyor proqramına yeni mərkəzlər qoşuldu",
    excerpt:
      "Azərbaycanda bir neçə yeni servis şəbəkəsi EUROLUB texniki proqramında iştirak etməyə başladı.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    posterUrl: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200&q=80",
    coverUrl: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1920&q=80",
    body: `Proqram çərçivəsində personal üçün məhsul seçimi, düzgün yağlama və texniki diaqnostika təlimləri keçirilir.

İştirakçı mərkəzlərə marketinq və texniki sənəd dəstəyi də təqdim olunur.`,
    publishedAt: "2026-02-18",
  },
  {
    slug: "monbat-enerji-helleri-seminar",
    title: "MONBAT enerji həlləri üzrə korporativ seminar keçirildi",
    excerpt:
      "Sənaye və logistika parkları üçün akkumulyator seçimi və istismar dövrü üzrə praktik təqdimat baş tutdu.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    posterUrl: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1200&q=80",
    coverUrl: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1920&q=80",
    body: `Seminarda MONBAT sənaye seriyalarının yüklənmə dövrü, ehtiyat planlaması və texniki xidmət cədvəli izah edildi.

Tədbirdə iştirak edən tərəfdaşlara xüsusi texniki paketlər təqdim olundu.`,
    publishedAt: "2026-01-30",
  },
  {
    slug: "qis-sezonu-ucun-texniki-mayeler",
    title: "Qış mövsümü üçün texniki mayelər üzrə tövsiyələr açıqlandı",
    excerpt:
      "Soyuducu maye, DOT 4 və aşağı viskozitetli yağlar üçün mövsümi istifadə təlimatları yeniləndi.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    posterUrl: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80",
    coverUrl: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80",
    body: `Mütəxəssislərimiz qışda mühərrik qorunması üçün uyğun viskozitet və servis intervalı tövsiyələrini yeniləyib.

Materiallar yaxın zamanda xidmət mərkəzlərinə paylanacaq.`,
    publishedAt: "2026-01-12",
  },
  {
    slug: "azlubritech-2026-planlari",
    title: "AzLubriTech 2026 üçün distribusiya və təlim planını təqdim etdi",
    excerpt:
      "Yeni regionlara çıxış, texniki komanda genişlənməsi və rəqəmsal kataloq sisteminə keçid prioritet elan edildi.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    posterUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80",
    coverUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80",
    body: `Şirkət 2026-ci ildə həm avtomobil, həm sənaye seqmentində məhsul əlçatanlığını artırmağı hədəfləyir.

Plan çərçivəsində partnyor servis şəbəkələri üçün davamlı təlim proqramları tətbiq ediləcək.`,
    publishedAt: "2025-12-28",
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return NEWS_ITEMS.find((n) => n.slug === slug);
}

export function getAllNews(): NewsItem[] {
  return [...NEWS_ITEMS].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}
