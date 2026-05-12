"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay, EffectFade } from "swiper/modules";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import "swiper/css";
import "swiper/css/effect-fade";
import { FaArrowDownLong, FaWhatsapp, FaInstagram } from "react-icons/fa6";
import Link from "next/link";

export type HeroSlide = {
  image: string;
  imageAlt?: string;
  title: string;
  description: string;
};

type LanguageCode = "az" | "en" | "ru";

type BannerApiItem = {
  url?: string;
  translations?: Partial<
    Record<
      LanguageCode,
      {
        title?: string;
        description?: string;
      }
    >
  >;
};

type BannerApiResponse = {
  items?: BannerApiItem[];
};

const APP_LANG_KEY = "app-language";
const API_URL = process.env.NEXT_PUBLIC_BANNERS_API_URL;

const HERO_I18N = {
  az: {
    productsCta: "Məhsullar",
    prevSlide: "Əvvəlki slayd",
    nextSlide: "Növbəti slayd",
    slideLabel: (i: number) => `Slayd ${i}`,
    scrollDown: "AŞAĞI SÜRÜŞDÜR",
    scrollDownAria: "Aşağı sürüşdürün — Bizim haqqımızda",
    whatsappAria: "WhatsApp",
    instagramAria: "Instagram",
    defaultSlides: [
      {
        image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=1920&q=80",
        imageAlt: "Sənaye və sürtkü yağları",
        title: "2000-ci ildən sürtkü yağları tədarükü",
        description:
          "Biz 2000-ci ildən sürtkü yağları tədarük edirik. 2018-ci ildə AZLUBRITECH MMC şirkətinin yaradılması qərara alındı — bu gün biz ölkənin sənaye və layihə ehtiyacları üçün orijinal yağlar və texniki həllər təqdim edirik.",
      },
      {
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1920&q=80",
        imageAlt: "Mühərrik və sənaye yağları",
        title: "Azərbaycanda aparıcı təchizatçı",
        description:
          "Müxtəlif sənaye sahələri və layihələr üçün orijinal motor yağları, sürtkü yağları, soyuducu yağlar və sənaye yağlarının ən böyük təchizatçılarından biriyik.",
      },
      {
        image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1920&q=80",
        imageAlt: "Distribyutor və logistika",
        title: "Eksklüziv Avropa brendləri",
        description:
          "Profi-Car, Kluber Lubrication, Prista Oil, EuroLub, Eurochem S.A, GAT, Monbat kimi brendləri eksklüziv distribyutor kimi təmsil edirik; 400-dən çox müştərilərimiz və ölkə üzrə vaxtında çatdırılma.",
      },
    ] satisfies HeroSlide[],
  },
  ru: {
    productsCta: "Продукты",
    prevSlide: "Предыдущий слайд",
    nextSlide: "Следующий слайд",
    slideLabel: (i: number) => `Слайд ${i}`,
    scrollDown: "ПРОКРУТИТЬ ВНИЗ",
    scrollDownAria: "Прокрутить вниз — О нас",
    whatsappAria: "WhatsApp",
    instagramAria: "Instagram",
    defaultSlides: [
      {
        image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=1920&q=80",
        imageAlt: "Промышленность и смазочные материалы",
        title: "Поставки смазочных материалов с 2000 года",
        description:
          "Мы поставляем смазочные материалы с 2000 года. В 2018 году было принято решение о создании AZLUBRITECH MMC — сегодня мы предлагаем оригинальные масла и технические решения для промышленности и проектов по всей стране.",
      },
      {
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1920&q=80",
        imageAlt: "Моторные и индустриальные масла",
        title: "Ведущий поставщик в Азербайджане",
        description:
          "Мы являемся одним из крупнейших поставщиков оригинальных моторных масел, смазок, охлаждающих жидкостей и индустриальных масел для различных отраслей и проектов.",
      },
      {
        image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1920&q=80",
        imageAlt: "Дистрибуция и логистика",
        title: "Эксклюзивные европейские бренды",
        description:
          "Мы эксклюзивно представляем Profi-Car, Kluber Lubrication, Prista Oil, EuroLub, Eurochem S.A, GAT, Monbat и другие; более 400 клиентов и своевременная доставка по всей стране.",
      },
    ] satisfies HeroSlide[],
  },
  en: {
    productsCta: "Products",
    prevSlide: "Previous slide",
    nextSlide: "Next slide",
    slideLabel: (i: number) => `Slide ${i}`,
    scrollDown: "SCROLL DOWN",
    scrollDownAria: "Scroll down — About us",
    whatsappAria: "WhatsApp",
    instagramAria: "Instagram",
    defaultSlides: [
      {
        image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=1920&q=80",
        imageAlt: "Industry and lubricants",
        title: "Lubricant supply since 2000",
        description:
          "We have been supplying lubricants since 2000. In 2018, AZLUBRITECH MMC was established — today we provide original oils and technical solutions for industrial and project needs across the country.",
      },
      {
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1920&q=80",
        imageAlt: "Engine and industrial oils",
        title: "A leading supplier in Azerbaijan",
        description:
          "We are among the largest suppliers of original motor oils, lubricants, coolants, and industrial oils for various industries and projects.",
      },
      {
        image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1920&q=80",
        imageAlt: "Distribution and logistics",
        title: "Exclusive European brands",
        description:
          "We represent Profi-Car, Kluber Lubrication, Prista Oil, EuroLub, Eurochem S.A, GAT, Monbat and more as exclusive distributors; 400+ customers and on-time nationwide delivery.",
      },
    ] satisfies HeroSlide[],
  },
} as const;

type HeroSectionProps = {
  slides?: HeroSlide[];
  className?: string;
  /** Klikdə smooth scroll üçün növbəti bölmənin id-si */
  scrollTargetId?: string;
};

export default function HeroSection({
  slides,
  className = "",
  scrollTargetId = "about",
}: HeroSectionProps) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [language, setLanguage] = useState<LanguageCode>(() => {
    if (typeof window === "undefined") return "az";
    const saved = window.localStorage.getItem(APP_LANG_KEY) as LanguageCode | null;
    return saved === "az" || saved === "en" || saved === "ru" ? saved : "az";
  });
  const [apiSlides, setApiSlides] = useState<HeroSlide[] | null>(API_URL ? [] : null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onLanguageChange = (event: Event) => {
      const nextLang = (event as CustomEvent<LanguageCode>).detail;
      if (nextLang === "az" || nextLang === "en" || nextLang === "ru") {
        setLanguage(nextLang);
      }
    };

    window.addEventListener("app-language-change", onLanguageChange);
    return () => window.removeEventListener("app-language-change", onLanguageChange);
  }, []);

  useEffect(() => {
    if (!API_URL) return;

    let mounted = true;
    const controller = new AbortController();

    const fetchSlides = async () => {
      try {
        const response = await fetch(API_URL, {
          headers: {
            "Accept-Language": language,
          },
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) return;

        const data = (await response.json()) as BannerApiResponse;
        const normalizedSlides: HeroSlide[] =
          data.items
            ?.filter((item) => Boolean(item.url))
            .map((item, index) => {
              const tr = item.translations?.[language];
              return {
                image: item.url ?? "",
                imageAlt: tr?.title?.trim() || `Banner ${index + 1}`,
                title: tr?.title?.trim() || "AZLUBRITECH",
                description: tr?.description?.trim() || "",
              };
            }) ?? [];

        if (!mounted) return;
        setApiSlides(normalizedSlides.length ? normalizedSlides : null);
        setActiveIndex(0);
        swiperRef.current?.slideToLoop(0);
      } catch {
        if (mounted) {
          setApiSlides(null);
        }
      }
    };

    fetchSlides();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [language]);

  const i18n = HERO_I18N[language] ?? HERO_I18N.az;
  const defaultSlides = i18n.defaultSlides;

  const renderedSlides = useMemo(() => {
    if (!API_URL) return slides && slides.length ? slides : defaultSlides;
    return apiSlides ?? [];
  }, [apiSlides, slides, defaultSlides]);

  function scrollToNextSection() {
    document.getElementById(scrollTargetId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <section
      id="home-hero"
      className={`relative min-h-[min(100dvh,900px)] h-[85vh] w-full overflow-hidden pt-20 -mt-20 sm:pt-24 sm:-mt-24 md:h-screen md:min-h-0 md:pt-28 md:-mt-28 ${className}`}
    >
      {renderedSlides.length > 0 ? (
        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          modules={[EffectFade, Autoplay]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={600}
          loop
          autoplay={{
            delay: 6500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={false}
          navigation={false}
          className="h-full w-full"
        >
          {renderedSlides.map((slide, index) => (
            <SwiperSlide key={index} className="h-full!">
              <div className="relative h-full min-h-[min(85vh,100dvh)] w-full overflow-hidden md:min-h-[90vh]">
                <div
                  className="absolute inset-0 size-full"
                  style={{
                    animation: "hero-zoom 20s ease-in-out infinite alternate",
                    willChange: "transform",
                  }}
                >
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt ?? slide.title}
                    fill
                    priority={index === 0}
                    sizes="100vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-x-4 bottom-30 top-22 flex flex-col justify-end text-white sm:inset-x-6 sm:bottom-28 sm:top-24 md:inset-x-auto md:left-10 md:right-12 md:top-1/2 md:bottom-auto md:w-[min(92%,42rem)] md:-translate-y-1/2 md:justify-center lg:left-16 xl:left-24">
                  <h1 className="max-w-4xl text-2xl font-bold leading-snug drop-shadow-lg sm:text-3xl md:text-4xl lg:text-5xl">
                    {slide.title}
                  </h1>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/90 drop-shadow sm:mt-4 md:text-base">
                    {slide.description}
                  </p>
                  <Link
                    href="/mehsullar"
                    type="button"
                    className="mt-6 max-w-[220px] cursor-pointer rounded-full bg-white px-6 py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-slate-900 shadow-lg shadow-black/30 transition duration-300 hover:-translate-y-0.5 hover:bg-slate-100 sm:mt-8 sm:px-8 sm:text-sm md:max-w-[200px]"
                  >
                  {i18n.productsCta}
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <div className="relative h-full w-full">
          <div className="absolute inset-0 " />
        </div>
      )}

      {/* Custom pagination – sol alt */}
      {renderedSlides.length > 0 && (
        <div className="absolute bottom-6 left-4 z-10 flex items-center gap-2 sm:bottom-8 sm:left-6 md:left-10">
          {renderedSlides.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => swiperRef.current?.slideTo(index)}
              aria-label={i18n.slideLabel(index + 1)}
              className={`size-2.5 cursor-pointer rounded-full transition-all duration-300 md:size-3 ${
                activeIndex === index
                  ? "scale-100 border-2 border-white bg-transparent"
                  : "scale-100 border-0 bg-white"
              }`}
            />
          ))}
        </div>
      )}

      {/* Custom navigation – sağ alt */}
      <div className="absolute bottom-6 right-4 z-10 flex items-center gap-2 sm:bottom-8 sm:right-6 md:right-10">
        <button
          type="button"
          onClick={() => swiperRef.current?.slidePrev()}
          aria-label={i18n.prevSlide}
          disabled={renderedSlides.length === 0}
          className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-[#f97316] text-white shadow-md shadow-black/20 backdrop-blur-sm transition-all hover:scale-105 hover:bg-[#ea580c] md:size-12"
        >
          <HiChevronLeft className="size-5 md:size-6" />
        </button>
        <button
          type="button"
          onClick={() => swiperRef.current?.slideNext()}
          aria-label={i18n.nextSlide}
          disabled={renderedSlides.length === 0}
          className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-[#f97316] text-white shadow-md shadow-orange-900/30 transition-all hover:scale-105 hover:bg-[#ea580c] md:size-12"
        >
          <HiChevronRight className="size-5 md:size-6" />
        </button>
      </div>

      {/* Scroll down + sosial – tablet/desktop sağda; mobildə tapşırıq hero mətnini sıxmasın deyə gizli */}
      <div className="absolute right-4 top-1/2 z-10 mt-[40px] hidden -translate-y-1/2 flex-col items-center gap-12 text-white/80 md:flex md:gap-16 lg:gap-20">
      <div className="flex items-center gap-2 text-base md:flex flex-col">
            <a
              href="https://api.whatsapp.com/send?phone=994509994700"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={i18n.whatsappAria}
              className="cursor-pointer transition-opacity hover:opacity-80"
            >
              <FaWhatsapp className="h-5 w-5 text-white" />
            </a>
            <a
              href="https://instagram.com/azlubritech?igshid=OHpxMDVvZWRxeHBo"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={i18n.instagramAria}
              className="cursor-pointer transition-opacity hover:opacity-80"
            >
              <FaInstagram className="h-5 w-5 text-white" />
            </a>
            
          </div>
          <button
            type="button"
            onClick={scrollToNextSection}
            aria-label={i18n.scrollDownAria}
            className="flex cursor-pointer flex-col items-center border-0 bg-transparent p-0 text-inherit transition-opacity hover:opacity-100"
          >
            {/* Sabit hündürlük + mərkəzləşmə: dillərdə mətn uzunluğu fərqli olanda ox həmişə eyni ara ilə qalır */}
            <div className="flex h-36 max-w-[min(42vw,14rem)] items-center justify-center">
              <span className="origin-center rotate-90 whitespace-nowrap text-xs font-medium tracking-widest">
                {i18n.scrollDown}
              </span>
            </div>
            <span className="mt-12 shrink-0 text-lg" aria-hidden>
              <FaArrowDownLong className="animate-bounce" />
            </span>
          </button>
      
     
      </div>
     
    </section>
  );
}
