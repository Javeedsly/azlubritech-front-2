"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { HiChevronDown } from "react-icons/hi2";

/** Aktiv tab və düymələr üçün narıncı — dizayna uyğun */
const ORANGE = "#f97316";

const easeExpand = [0.25, 0.46, 0.45, 0.94] as const;

/** Demo PDF — real fayl əlavə edəndə hər məhsul üçün dəyişin */
const DEMO_PDF =
  "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";

const PRODUCT_DETAIL_BY_ROW_KEY: Record<string, string> = {
  "muherrik-m1": "/mehsullar/minik-muherrik-yaglari/hybrid-5w-30",
  "muherrik-m2": "/mehsullar/minik-muherrik-yaglari/hybrid-0w-20",
  "transmisyon-t1": "/mehsullar/transmissiya-disli-carx/atf-6",
  "transmisyon-t2": "/mehsullar/transmissiya-disli-carx/gl-5-80w90",
  "senaye-s1": "/mehsullar/senaye-yaglari/hydraulic-hv-46",
  "senaye-s2": "/mehsullar/senaye-yaglari/hydraulic-hv-46",
  "qatqi-q1": "/mehsullar/texniki-mayeler/antifriz-g12",
  "qatqi-q2": "/mehsullar/texniki-mayeler/antifriz-g12",
  "surtku-u1": "/mehsullar/surtku-yaglari/grease-ep-2",
  "surtku-u2": "/mehsullar/surtku-yaglari/grease-ep-2",
  "texniki-x1": "/mehsullar/texniki-mayeler/antifriz-g12",
  "texniki-x2": "/mehsullar/texniki-mayeler/antifriz-g12",
};

export type BrandProduct = {
  id: string;
  title: string;
  description: string;
  /** «Daha çox» açılanda göstərilən mətnin davamı */
  descriptionMore: string;
  /** Məhsul üzrə unikal identifikator */
  uniqueNumber: string;
  image: string;
  pdfUrl: string;
};

export type BrandTab = {
  id: string;
  label: string;
  products: BrandProduct[];
};

export const BRAND_PRODUCT_TABS: BrandTab[] = [
  {
    id: "muherrik",
    label: "Mühərrik yağları",
    products: [
      {
        id: "m1",
        title: "PROFI-CAR SYNTHETIC 5W-30",
        description:
          "Tam sintetik yüksək performanslı mühərrik yağı. Aşağı viskozitet, yanacaq qənaəti və uzun dəyişmə intervalı. API SN/CF, ACEA A3/B4 uyğunluğu.",
        descriptionMore:
          "Turbo və atmosfer mühərriklərdə aşınma əleyhinə qoruma, aşağı SAPS tərkibi ilə müasir partikul filtrləri ilə uyğunluq. İstehsalçının tövsiyə etdiyi viskozitet və spesifikasiyaya riayət edin.",
        uniqueNumber: "PRF-MUH-SN5W30-2024-01842",
        image:
          "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&q=80",
        pdfUrl: DEMO_PDF,
      },
      {
        id: "m2",
        title: "PROFI-CAR HIGH MILEAGE 10W-40",
        description:
          "Yüksək kilometrə malik mühərriklər üçün. Əlavə təmizləyici əlavələr və yırtılmaya qarşı qoruma. Şəhər və magistral istismar üçün uyğundur.",
        descriptionMore:
          "Seal kondisionerlər köhnəlmiş sızdırmazlıqları yumşadır; yüksək temperaturda köpüklənməyə qarşı stabil tərkib. Dəyişmə intervalı avtomobil və yüklənmə rejiminə görə tənzimlənməlidir.",
        uniqueNumber: "PRF-MUH-HM10W40-2024-01903",
        image:
          "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&q=80",
        pdfUrl: DEMO_PDF,
      },
    ],
  },
  {
    id: "transmisyon",
    label: "Transmisyon yağları",
    products: [
      {
        id: "t1",
        title: "PROFI-CAR DEX-TECH ATF DEXRON II-D",
        description:
          "Avtomatik transmissiya üçün yüksək indeksli maye. Sürüşməyə qarşı stabil örtük, yüksək temperaturda davamlılıq və OEM tövsiyələrinə uyğunluq.",
        descriptionMore:
          "Köhnə və müasir 4/5/6 sürətli avtomatik qutular üçün tövsiyə olunan səviyyələrlə uyğunlaşdırılmış sürtünmə əmsalı. Soyutma konturu ilə uyğunluq üçün OEM sənədinə baxın.",
        uniqueNumber: "PRF-TRN-DEX2D-2024-03116",
        image:
          "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80",
        pdfUrl: DEMO_PDF,
      },
      {
        id: "t2",
        title: "PROFI-CAR CVT FLUID",
        description:
          "Davamlı dəyişən ötürmə (CVT) sistemləri üçün sintetik maye. Metal təmas səthlərinin qorunması və vibrasiyanın azaldılması.",
        descriptionMore:
          "Metal belt və pulley cütü üçün optimal sürtünmə xarakteristikası; yüksək cismanı təzyiq altında köpüklənməyə qarşı müqavimət. Yalnız CVT üçün təsdiqlənmiş sistemlərdə istifadə edin.",
        uniqueNumber: "PRF-TRN-CVT-2024-03188",
        image:
          "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&q=80",
        pdfUrl: DEMO_PDF,
      },
    ],
  },
  {
    id: "senaye",
    label: "Sənaye yağları",
    products: [
      {
        id: "s1",
        title: "PROFI-CAR INDUSTRIAL ISO VG 68",
        description:
          "Hidravlik və sənaye reduktorları üçün. Oksidasiyaya qarşı dayanıqlı, uzun xidmət müddəti və filtrasiya sistemləri ilə uyğunluq.",
        descriptionMore:
          "Zəncirvari hidravlik dövrlərdə çökəntinin minimuma endirilməsi, elastomer möhürlərlə uyğunluq. Saxlama temperaturu və çən təlimatına əməl edin.",
        uniqueNumber: "PRF-SNY-VG68-2024-04071",
        image:
          "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&q=80",
        pdfUrl: DEMO_PDF,
      },
      {
        id: "s2",
        title: "PROFI-CAR GEAR INDUSTRIAL 220",
        description:
          "Ağır yüklü dişli ötürmələr üçün. Yüksək təzyiq altında layner qorunması və pas əmələgəlməsinin qarşısının alınması.",
        descriptionMore:
          "EP paketi ağır şok yüklərdə diş səthlərinin qorunmasına kömək edir; su təmaslı mühitlərdə əlavə monitorinq tövsiyə olunur.",
        uniqueNumber: "PRF-SNY-GR220-2024-04122",
        image:
          "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80",
        pdfUrl: DEMO_PDF,
      },
    ],
  },
  {
    id: "qatqi",
    label: "Qatqılar",
    products: [
      {
        id: "q1",
        title: "PROFI-CAR FUEL SYSTEM CLEANER",
        description:
          "Yanacaq sisteminin təmizlənməsi və çərçivə yığılmasının azaldılması. Müntəzəm istifadə ilə mühərrik işinin sabitləşməsi.",
        descriptionMore:
          "Injector və inlet klapanlarında yığılmanın yumşaldılması üçün təsirlənmə müddəti yanacaq keyfiyyətindən asılıdır. Doseraj tövsiyəsi istehsalçının etiketində göstərilir.",
        uniqueNumber: "PRF-QTQ-FSC-2024-05290",
        image:
          "https://images.unsplash.com/photo-1487754180451-c456f7a85b94?w=600&q=80",
        pdfUrl: DEMO_PDF,
      },
      {
        id: "q2",
        title: "PROFI-CAR OIL TREATMENT",
        description:
          "Yağlanma sistemində əlavə qoruma. Köhnə mühərriklərdə sızıntıların yumşaldılması və sürtünmənin azaldılması (istehsalçı təlimatına uyğun).",
        descriptionMore:
          "Katalitik çevirici və DPF olan avtomobillərdə istehsalçının məhdudiyyətinə riayət edin. Həddindən artıq dozada istifadə viskozitetin dəyişməsinə səbəb ola bilər.",
        uniqueNumber: "PRF-QTQ-OTR-2024-05341",
        image:
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
        pdfUrl: DEMO_PDF,
      },
    ],
  },
  {
    id: "surtku",
    label: "Sürtkü yağları",
    products: [
      {
        id: "u1",
        title: "PROFI-CAR MULTI-PURPOSE GREASE EP2",
        description:
          "Geniş temperatur diapazonu olan litium kompleks sürtkü pastası. Yüksək yüklü yataqlarda istifadə üçün EP əlavələri.",
        descriptionMore:
          "NLGI 2 konsistensiya; su yuyulmasına və təkrarlanan yüklənməyə qarşı dayanıqlıq. Açıq və yarıaçıq yataqlarda yenidən yağlama intervalını texniki şərtə uyğun saxlayın.",
        uniqueNumber: "PRF-SRT-EP2-2024-06407",
        image:
          "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&q=80",
        pdfUrl: DEMO_PDF,
      },
      {
        id: "u2",
        title: "PROFI-CAR HIGH TEMP GREASE",
        description:
          "Yüksək temperatur mühitləri üçün xüsusi tərkib. İsti zonalar üçün uzunömürlü sürtünmə və suya davamlılıq.",
        descriptionMore:
          "Sobalar, konveyer yataqları və yüksək radiasiya zonaları üçün uyğunlaşdırılmış damlama və yağma müqaviməti. Təmizləmədən əvvəl sistem soyumalıdır.",
        uniqueNumber: "PRF-SRT-HTG-2024-06458",
        image:
          "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&q=80",
        pdfUrl: DEMO_PDF,
      },
    ],
  },
  {
    id: "texniki",
    label: "Texniki mayelər",
    products: [
      {
        id: "x1",
        title: "PROFI-CAR COOLANT G12+",
        description:
          "Uzunömürlü soyutma mayesi. Alüminium və müasir plastik komponentlərlə uyğunluq, donma və qaynama mühafizəsi.",
        descriptionMore:
          "Konsentratı təmiz su ilə seyreltdikdə donma nöqtəsi iqlimə uyğun tənzimlənməlidir. Müxtəlif nəsillər (G11/G12) qarışdırılmamalıdır.",
        uniqueNumber: "PRF-TXN-G12P-2024-07019",
        image:
          "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&q=80",
        pdfUrl: DEMO_PDF,
      },
      {
        id: "x2",
        title: "PROFI-CAR BRAKE FLUID DOT 4",
        description:
          "Yüksək qaynama nöqtəsi ilə əyləc mayesi. ABS sistemləri üçün uyğun, rütubətə qarşı dayanıqlı tərkib.",
        descriptionMore:
          "Açıldıqdan sonra konteynerdə rütubət toplanması qaynama nöqtəsini aşağı sala bilər; bağlı sistemdə hava buraxılmamasına diqqət yetirin. DOT 5.1 ilə qarışdırılmır.",
        uniqueNumber: "PRF-TXN-DOT4-2024-07064",
        image:
          "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=80",
        pdfUrl: DEMO_PDF,
      },
    ],
  },
];

export default function BrandProductsTabs() {
  const router = useRouter();
  const [active, setActive] = useState(0);
  /** Hər məhsul üçün ayrıca açıq/bağlı — birinin «Daha çox»u digərinə təsir etmir */
  const [openDetails, setOpenDetails] = useState<Record<string, boolean>>({});
  const tab = BRAND_PRODUCT_TABS[active];

  useEffect(() => {
    setOpenDetails({});
  }, [active]);

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="relative mt-8 md:mt-10">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-linear-to-r from-white to-transparent md:hidden"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-linear-to-l from-white to-transparent md:hidden"
            aria-hidden
          />

          <div
            className="rounded-2xl border border-slate-200/80 bg-linear-to-b from-slate-50 to-slate-100/90 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]"
            role="presentation"
          >
            <div
              role="tablist"
              aria-label="Məhsul kateqoriyaları"
              className="scrollbar-hide flex snap-x snap-mandatory gap-1 overflow-x-auto scroll-smooth [-webkit-overflow-scrolling:touch] md:flex-wrap md:justify-center md:overflow-visible md:snap-none"
            >
              {BRAND_PRODUCT_TABS.map((item, index) => {
                const selected = index === active;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`tab-${item.id}`}
                    aria-controls={`panel-${item.id}`}
                    onClick={() => setActive(index)}
                    className={`relative min-h-[48px] shrink-0 snap-center rounded-xl px-4 py-2.5 text-center text-sm font-semibold tracking-tight transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/90 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-100 md:min-w-0 md:px-5 ${
                      selected
                        ? "bg-linear-to-br from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30 ring-1 ring-white/30"
                        : "text-slate-600 hover:bg-white/90 hover:text-slate-900 hover:shadow-sm"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div
          role="tabpanel"
          id={`panel-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          className="mt-10"
        >
          <div key={tab.id} className="brand-tab-panel grid items-start gap-6 md:grid-cols-2">
            {tab.products.map((product) => {
              const rowKey = `${tab.id}-${product.id}`;
              const isOpen = Boolean(openDetails[rowKey]);
              const detailHref = PRODUCT_DETAIL_BY_ROW_KEY[rowKey];
              return (
                <article
                  key={product.id}
                  className="flex cursor-pointer flex-col gap-5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm transition-shadow duration-300 hover:shadow-md md:flex-row md:items-start md:gap-6 md:p-5"
                  onClick={() => {
                    if (!detailHref) return;
                    router.push(detailHref);
                  }}
                  onKeyDown={(e) => {
                    if (!detailHref) return;
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      router.push(detailHref);
                    }
                  }}
                  tabIndex={0}
                  role="link"
                  aria-label={`${product.title} məhsul detail səhifəsi`}
                >
                  <div className="relative mx-auto aspect-3/4 h-auto w-full max-w-[200px] shrink-0 overflow-hidden rounded-lg bg-slate-100 md:mx-0 md:w-44 md:shrink-0 md:self-start">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      sizes="(max-width: 768px) 200px, 176px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col md:min-h-0">
                    <h3
                      className="text-sm font-bold uppercase leading-snug tracking-wide md:text-base"
                      style={{ color: ORANGE }}
                    >
                      {product.title}
                    </h3>
                    <div className="mt-3 flex min-w-0 flex-col">
                      <div className="text-sm leading-relaxed text-neutral-800 md:text-[15px]">
                        <p>{product.description}</p>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={`product-more-${rowKey}`}
                              role="region"
                              aria-labelledby={`product-more-trigger-${rowKey}`}
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.32, ease: easeExpand }}
                              className="overflow-hidden"
                            >
                              <p className="mt-3 text-sm leading-relaxed text-neutral-800 md:text-[15px]">
                                {product.descriptionMore}
                              </p>
                              <div className="mt-4 rounded-xl border border-orange-100 bg-orange-50/60 px-4 py-3">
                                <p className="text-xs font-semibold uppercase tracking-wide text-orange-800/80">
                                  Unikal nömrə
                                </p>
                                <p className="mt-1.5 break-all font-mono text-sm font-semibold text-slate-900">
                                  {product.uniqueNumber}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`product-more-${rowKey}`}
                        id={`product-more-trigger-${rowKey}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenDetails((prev) => ({
                            ...prev,
                            [rowKey]: !prev[rowKey],
                          }));
                        }}
                        className="mt-4 inline-flex w-fit items-center gap-2 rounded-lg bg-[#f97316] px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#ea580c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f97316]"
                      >
                        {isOpen ? "Daha az" : "Daha çox"}
                        <HiChevronDown
                          className={`size-5 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                          aria-hidden
                        />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
