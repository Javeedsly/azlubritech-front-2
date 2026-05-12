import Image from "next/image";

import {
  BRAND_DETAIL_COPY,
  type BrandDetailPageCopy,
} from "@/lib/brand-detail-copy";

import type { BrandGalleryItem } from "./brand-gallery-data";

type Props = {
  items: BrandGalleryItem[];
  title?: string;
  subtitle?: string;
  pageCopy?: BrandDetailPageCopy;
};

export default function BrandGallerySection({
  items,
  title,
  subtitle,
  pageCopy = BRAND_DETAIL_COPY.az,
}: Props) {
  const ui = pageCopy;
  const resolvedTitle = title ?? ui.galleryTitle;
  const resolvedSubtitle = subtitle ?? ui.gallerySubtitle;
  if (items.length === 0) return null;

  return (
    <section className="border-t border-slate-200 bg-slate-50 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-10 max-w-2xl md:mb-12">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            {resolvedTitle}
          </h2>
          {resolvedSubtitle ? (
            <p className="mt-2 text-sm text-slate-600 md:text-base">{resolvedSubtitle}</p>
          ) : null}
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6 lg:gap-8">
          {items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-slate-200 ring-1 ring-slate-200/80 transition group-hover:ring-orange-400/60 group-hover:shadow-md">
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <p className="mt-3 text-sm font-bold text-slate-900 md:mt-4 md:text-base">
                {item.label}
              </p>
              <span className="sr-only">{ui.gallerySrOpen(item.label)}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
