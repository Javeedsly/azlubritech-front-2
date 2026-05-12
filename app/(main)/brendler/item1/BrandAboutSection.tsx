import Link from "next/link";
import type { IconType } from "react-icons";
import {
  HiArrowRight,
  HiArrowTopRightOnSquare,
  HiBuildingOffice2,
  HiClock,
  HiGlobeAlt,
  HiShieldCheck,
} from "react-icons/hi2";
import AboutImageSlider from "@/app/components/AboutImageSlider";
import {
  BRAND_DETAIL_COPY,
  type BrandDetailPageCopy,
} from "@/lib/brand-detail-copy";

import BrandCertificateStatCard from "./BrandCertificateStatCard";

/**
 * ISO 9001 / DIN EN sertifikatı PDF endpoint-i.
 * Hazır olanda `.env.local`-də təyin edin: NEXT_PUBLIC_PROFICAR_ISO_PDF_URL=https://...
 * və ya birbaşa aşağıdakı sabiti doldurun.
 */
const ISO_9001_CERTIFICATE_PDF_URL =
  process.env.NEXT_PUBLIC_PROFICAR_ISO_PDF_URL?.trim() ?? "";

type StatItem = {
  keyId: string;
  icon: IconType;
  value: string;
  label: string;
  /** Dolu olduqda bütün kart kliklənəndə PDF yeni tabda açılır */
  certificatePdfUrl?: string;
};

type BrandStatisticItem = {
  id: string;
  title: string;
  value: string;
  order: number;
};

const BRAND_ABOUT_IMAGES = [
  "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200&q=80",
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80",
  "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200&q=80",
  "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=1200&q=80",
  "https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=1200&q=80",
];

type BrandAboutSectionProps = {
  brandName?: string;
  brandTitle?: string;
  brandShortDescription?: string;
  brandDescription?: string;
  externalUrl?: string;
  certificateFileUrl?: string;
  statistics?: BrandStatisticItem[];
  brandSliderImages?: string[];
  /** Statik UI tərcümələri; verilməsə AZ */
  pageCopy?: BrandDetailPageCopy;
};

function stripHtml(value: string): string {
  return value
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function extractInlineListItems(shortDescription?: string): string[] {
  if (!shortDescription?.trim()) return [];

  const liMatches = Array.from(shortDescription.matchAll(/<li[^>]*>(.*?)<\/li>/gi));
  if (liMatches.length > 0) {
    return liMatches
      .map((match) => stripHtml(match[1] ?? ""))
      .filter((item) => item.length > 0);
  }

  const plainText = stripHtml(shortDescription);
  return plainText ? [plainText] : [];
}

export default function BrandAboutSection({
  brandName = "PROFI-CAR",
  brandTitle,
  brandShortDescription,
  brandDescription = "",
  externalUrl,
  certificateFileUrl,
  statistics = [],
  brandSliderImages = [],
  pageCopy = BRAND_DETAIL_COPY.az,
}: BrandAboutSectionProps) {
  const ui = pageCopy;
  const resolvedBrandTitle = brandTitle?.trim() || ui.defaultBrandTitle;

  const shortDescriptionItems = extractInlineListItems(brandShortDescription);
  const productLinkHref = externalUrl?.trim() || "/kataloqlar";
  const certificateHref =
    certificateFileUrl?.trim() || ISO_9001_CERTIFICATE_PDF_URL?.trim() || "";
  const statIcons: IconType[] = [HiGlobeAlt, HiClock, HiBuildingOffice2];
  const dynamicStats: StatItem[] = [...statistics]
    .sort((a, b) => a.order - b.order)
    .map((item, index) => ({
      keyId: item.id,
      icon: statIcons[index % statIcons.length],
      value: item.value,
      label: item.title,
    }));
  const stats: StatItem[] = [
    ...dynamicStats,
    {
      keyId: "iso-9001",
      icon: HiShieldCheck,
      value: "ISO 9001",
      label: ui.isoStatLabel,
      certificatePdfUrl: certificateHref,
    },
  ];

  const sliderImages = brandSliderImages.length > 0 ? brandSliderImages : BRAND_ABOUT_IMAGES;

  return (
    <section className="relative overflow-hidden bg-[#f3f5f7] py-16 md:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-slate-300/80 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#f97316]/15 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#f97316] shadow-sm backdrop-blur-sm">
          <span className="size-1.5 rounded-full bg-[#f97316]" aria-hidden />
          {brandName}
        </div>

        <h2 className="max-w-4xl text-2xl font-semibold leading-tight tracking-tight text-slate-900 md:text-3xl lg:text-4xl">
          {resolvedBrandTitle}
        </h2>
        {shortDescriptionItems.length > 0 && (
          <ul className="mt-3 flex max-w-3xl flex-wrap items-center gap-2 text-sm font-medium uppercase tracking-[0.08em] text-[#f97316]/90 md:text-base">
            {shortDescriptionItems.map((item) => (
              <li
                key={item}
                className="rounded-full border border-[#f97316]/20 bg-[#f97316]/5 px-3 py-1"
              >
                {item}
              </li>
            ))}
          </ul>
        ) }

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ keyId, icon: Icon, value, label, certificatePdfUrl }) => {
            const pdfHref = certificatePdfUrl?.trim();
            const isPdfCard = Boolean(pdfHref);
            const shellClass =
              "group flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#f97316]/20 hover:shadow-md focus-within:border-[#f97316]/30 focus-within:shadow-md";
            const inner = (
              <>
                <span
                  className="mb-4 inline-flex size-12 items-center justify-center rounded-xl text-white shadow-inner transition-transform duration-300 group-hover:scale-105"
                  style={{ backgroundColor: "#f97316" }}
                >
                  <Icon className="size-6" aria-hidden />
                </span>
                <span className="flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                  {value}
                  {isPdfCard && (
                    <HiArrowTopRightOnSquare
                      className="size-5 shrink-0 text-[#f97316] opacity-80 transition group-hover:opacity-100"
                      aria-hidden
                    />
                  )}
                </span>
                <span className="mt-1 text-sm leading-snug text-slate-600">{label}</span>
                {isPdfCard && (
                  <span className="mt-2 text-xs font-medium text-[#f97316]/90">
                    {ui.openCertificateHint}
                  </span>
                )}
              </>
            );
            if (isPdfCard && pdfHref) {
              return (
                <BrandCertificateStatCard
                  key={keyId}
                  icon={Icon}
                  value={value}
                  label={label}
                  pdfSourceUrl={pdfHref}
                  openCertificateHint={ui.openCertificateHint}
                  ariaLabel={ui.openCertificateAria(value, label)}
                  downloadFailed={ui.certificateDownloadFailed}
                />
              );
            }
            return (
              <div key={keyId} className={shellClass}>
                {inner}
              </div>
            );
          })}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
          {brandDescription.trim() && (
            <div
              className="space-y-6 text-base leading-[1.75] text-slate-700 md:text-lg"
              dangerouslySetInnerHTML={{ __html: brandDescription }}
            />
          )}

          <div className="relative min-h-0 lg:sticky lg:top-28">
            <AboutImageSlider
              className="relative aspect-4/3 rounded-2xl"
              images={sliderImages}
              imageAlt={ui.sliderImageAlt}
              maxSlides={Math.min(sliderImages.length, 12)}
            />
            <p className="mt-3 text-center text-xs text-slate-500">{ui.sliderCaption}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start gap-4 rounded-2xl border border-dashed border-[#1f3763]/25 bg-white/60 p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <p className="max-w-xl text-base font-medium text-slate-800 md:text-lg">{ui.ctaText}</p>
          <Link
            href={productLinkHref}
            target={productLinkHref.startsWith("http") ? "_blank" : undefined}
            rel={productLinkHref.startsWith("http") ? "noopener noreferrer" : undefined}
            className="inline-flex items-center gap-2 rounded-xl bg-[#f97316] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#1f3763]/25 transition hover:bg-[#162d52] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3763]"
          >
            {ui.ctaButton}
            <HiArrowRight className="size-5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
