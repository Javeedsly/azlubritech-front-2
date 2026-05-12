"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const easeSoft = [0.25, 0.46, 0.45, 0.94] as const;
const AUTO_ADVANCE_MS = 5000;

/** Fallback şəkillər; `maxSlides` prop ilə neçəsinin slaydda istifadə olunacağı məhdudlaşır */
const ABOUT_IMAGES = [
  "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&q=80",
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
  "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80",
  "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
  "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=80",
];

/** Default: ana səhifə və s. üçün 3; haqqımızda səhifəsində `maxSlides={5}` ötürün */
const DEFAULT_MAX_SLIDES = 3;

type SliderApiItem = {
  imageUrl?: string;
  order?: number;
  isActive?: boolean;
};

const SLIDERS_API_URL = process.env.NEXT_PUBLIC_SLIDERS_API_URL;

/** Arxa offset (md:-bottom-9, -bottom-6) + kölgə üçün layout boşluğu — overflow-hidden olmadan scroll olmasın */
const SLIDER_STACK_LAYOUT_PAD = "pr-5 pb-5 md:pr-12 md:pb-12";

const slideVariants = {
  enter: (dir: number) => ({
    x: dir >= 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({
    x: dir >= 0 ? "-100%" : "100%",
    opacity: 0,
  }),
};

type AboutImageSliderProps = {
  className?: string;
  /**
   * Ötürülmədikdə: əvvəl ümumi SLIDERS_API (NEXT_PUBLIC_SLIDERS_API_URL), yoxdursa ABOUT_IMAGES.
   * Brend səhifəsi kimi valideyn konkret URL verəndə həmişə bu siyahı istifadə olunur (ümumi API ilə üst-üstə düşmür).
   */
  images?: string[];
  imageAlt?: string;
  /** Slidelər ardıcıllığında istifadə olunacaq maksimum şəkil (API çox qaytaranda kəsilir) */
  maxSlides?: number;
};

export default function AboutImageSlider({
  className = "",
  images: imagesProp,
  imageAlt = "About slide image",
  maxSlides = DEFAULT_MAX_SLIDES,
}: AboutImageSliderProps) {
  const [apiImages, setApiImages] = useState<string[] | null>(SLIDERS_API_URL ? [] : null);
  const [imageIndex, setImageIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const reduceMotion = useReducedMotion();

  const parentSuppliesImages = imagesProp !== undefined;
  const rawImages = parentSuppliesImages
    ? imagesProp.length > 0
      ? imagesProp
      : []
    : SLIDERS_API_URL
      ? apiImages && apiImages.length > 0
        ? apiImages
        : []
      : ABOUT_IMAGES;
  const safeImages = rawImages.slice(0, maxSlides);
  const totalImages = safeImages.length;

  useEffect(() => {
    if (!SLIDERS_API_URL) return;
    /** Valideyn şəkil siyahısı veribsə ümumi sliders API çağırışı lazım deyil */
    if (imagesProp !== undefined) return;

    let mounted = true;
    const controller = new AbortController();

    const fetchSliders = async () => {
      try {
        const response = await fetch(SLIDERS_API_URL, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) return;

        const data = (await response.json()) as SliderApiItem[];
        const normalized = (Array.isArray(data) ? data : [])
          .filter((item) => item.isActive !== false && Boolean(item.imageUrl))
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
          .map((item) => item.imageUrl as string)
          .slice(0, maxSlides);

        if (!mounted) return;
        setApiImages(normalized);
        setImageIndex(0);
      } catch {
        if (mounted) setApiImages([]);
      }
    };

    fetchSliders();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [maxSlides, imagesProp]);

  useEffect(() => {
    if (totalImages <= 1) return;
    const id = window.setInterval(() => {
      setDirection(1);
      setImageIndex((prev) => (prev === totalImages - 1 ? 0 : prev + 1));
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [totalImages]);

  return (
    <div
      className={`relative w-full max-w-full overflow-visible ${SLIDER_STACK_LAYOUT_PAD}`}
    >
      <div className={`relative ${className}`}>
        <div className="relative z-10 aspect-4/3 h-full w-full overflow-hidden rounded-lg bg-slate-100 shadow-lg max-md:-bottom-4 max-md:-right-4 md:-bottom-9 md:-right-9">
        {totalImages === 0 ? (
          <div className="h-full w-full bg-slate-200" />
        ) : reduceMotion ? (
          <Image
            src={safeImages[imageIndex]}
            alt={imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        ) : (
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={imageIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.48, ease: easeSoft }}
              className="absolute inset-0"
            >
              <Image
                src={safeImages[imageIndex]}
                alt={imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority={imageIndex === 0}
              />
            </motion.div>
          </AnimatePresence>
        )}
        <div className="pointer-events-none absolute inset-0 bg-slate-900/20" />
        </div>

        <div className="absolute -bottom-3 -right-3 z-0 hidden h-full w-full overflow-hidden rounded-lg lg:block">
        {totalImages === 0 ? (
          <div className="h-full w-full bg-slate-200/50" />
        ) : reduceMotion ? (
          <Image
            src={safeImages[(imageIndex + 1) % totalImages]}
            alt={imageAlt}
            fill
            sizes="(max-width: 1024px) 0, 50vw"
            className="object-cover"
          />
        ) : (
          <motion.div
            key={`stack1-${imageIndex}`}
            initial={{ opacity: 0.65, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.42, ease: easeSoft }}
            className="absolute inset-0"
          >
            <Image
              src={safeImages[(imageIndex + 1) % totalImages]}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 0, 50vw"
              className="object-cover"
            />
          </motion.div>
        )}
        <div className="absolute inset-0 bg-slate-200/60" />
        </div>

        <div className="absolute -bottom-6 -right-6 z-0 hidden h-full w-full overflow-hidden rounded-lg lg:block">
        {totalImages === 0 ? (
          <div className="h-full w-full bg-slate-100/60" />
        ) : reduceMotion ? (
          <Image
            src={safeImages[(imageIndex + 2) % totalImages]}
            alt={imageAlt}
            fill
            sizes="(max-width: 1024px) 0, 50vw"
            className="object-cover"
          />
        ) : (
          <motion.div
            key={`stack2-${imageIndex}`}
            initial={{ opacity: 0.55, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.42, ease: easeSoft, delay: 0.04 }}
            className="absolute inset-0"
          >
            <Image
              src={safeImages[(imageIndex + 2) % totalImages]}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 0, 50vw"
              className="object-cover"
            />
          </motion.div>
        )}
        <div className="absolute inset-0 bg-slate-100/70" />
        </div>
      </div>
    </div>
  );
}
